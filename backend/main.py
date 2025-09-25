# main.py
import os
import json
from datetime import datetime, timedelta
from typing import Optional

import httpx
import redis
from fastapi import FastAPI, Request, HTTPException, Depends, Response, Cookie
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from jose import jwt, JWTError

# CONFIG (use env vars in prod)
AZ_TENANT = os.getenv("AZ_TENANT")                     # tenant id or domain
AZ_CLIENT_ID = os.getenv("AZ_CLIENT_ID")
AZ_CLIENT_SECRET = os.getenv("AZ_CLIENT_SECRET")
REDIRECT_URI = os.getenv("AZ_REDIRECT_URI")           # e.g. https://app.example.com/auth/callback
AZ_TOKEN_URL = f"https://login.microsoftonline.com/{AZ_TENANT}/oauth2/v2.0/token"
AZ_JWKS_URL = f"https://login.microsoftonline.com/{AZ_TENANT}/discovery/v2.0/keys"
AZ_ISSUER = f"https://login.microsoftonline.com/{AZ_TENANT}/v2.0"

APP_JWT_SECRET = os.getenv("APP_JWT_SECRET", "dev-secret-change")
APP_JWT_ALG = "HS256"
ACCESS_TOKEN_EXPIRE_MINUTES = 15
REFRESH_TOKEN_EXPIRE_DAYS = 30

r = redis.Redis(host=os.getenv("REDIS_HOST","localhost"), port=int(os.getenv("REDIS_PORT","6379")), db=0, decode_responses=True)

app = FastAPI()

# --- helpers ---
def create_app_jwt(sub: str, email: Optional[str], groups: list):
    now = datetime.utcnow()
    payload = {
        "sub": sub,
        "email": email,
        "groups": groups,
        "iat": now.timestamp(),
        "exp": (now + timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES)).timestamp()
    }
    token = jwt.encode(payload, APP_JWT_SECRET, algorithm=APP_JWT_ALG)
    return token

def store_refresh_token(refresh_token: str, user: str, expires_days=REFRESH_TOKEN_EXPIRE_DAYS):
    key = f"refresh:{refresh_token}"
    payload = json.dumps({"user": user, "issued_at": datetime.utcnow().isoformat()})
    r.set(key, payload, ex=expires_days*24*3600)
    r.sadd(f"user:sessions:{user}", refresh_token)

def revoke_refresh_token(refresh_token: str):
    key = f"refresh:{refresh_token}"
    data = r.get(key)
    if data:
        user = json.loads(data)["user"]
        r.delete(key)
        r.srem(f"user:sessions:{user}", refresh_token)

def get_jwks():
    # naive cache in redis to avoid frequent fetches
    cached = r.get("azure:jwks")
    if cached:
        return json.loads(cached)
    resp = httpx.get(AZ_JWKS_URL, timeout=5.0)
    resp.raise_for_status()
    jwks = resp.json()
    r.set("azure:jwks", json.dumps(jwks), ex=3600)
    return jwks

# --- FastAPI models ---
class CodeIn(BaseModel):
    code: str
    redirect_uri: str

# --- exchange endpoint: frontend posts code here ---
@app.post("/auth/azure/exchange")
async def exchange_code(payload: CodeIn, response: Response):
    # 1) exchange code for tokens with Azure
    data = {
        "client_id": AZ_CLIENT_ID,
        "client_secret": AZ_CLIENT_SECRET,
        "grant_type": "authorization_code",
        "code": payload.code,
        "redirect_uri": payload.redirect_uri,
        "scope": "openid profile email offline_access"
    }
    token_resp = httpx.post(AZ_TOKEN_URL, data=data, timeout=10.0)
    if token_resp.status_code != 200:
        raise HTTPException(400, "Failed to exchange code with Azure")
    token_json = token_resp.json()
    id_token = token_json.get("id_token")
    if not id_token:
        raise HTTPException(400, "No id_token returned by Azure")

    # 2) validate id_token signature and claims
    jwks = get_jwks()
    try:
        claims = jwt.decode(id_token, jwks, algorithms=["RS256"], audience=AZ_CLIENT_ID, issuer=AZ_ISSUER)
    except JWTError as e:
        raise HTTPException(status_code=401, detail=f"Invalid id_token: {e}")

    # 3) derive user identity and optionally groups (either in claims or via Graph)
    upn = claims.get("preferred_username") or claims.get("upn") or claims.get("email")
    if not upn:
        raise HTTPException(400, "No username in id_token")

    # Optionally: fetch groups from MS Graph if not present in claims; cache in redis
    groups = claims.get("groups", [])  # might be present if configured
    if not groups:
        # Example: we could call MS Graph here with the access_token (token_json["access_token"])
        # but for brevity we'll leave empty; typical apps request groups via Graph.
        groups = []

    # 4) Create app JWT + refresh token, store refresh in redis
    app_token = create_app_jwt(sub=upn, email=claims.get("email"), groups=groups)
    refresh_token = jwt.encode({"sub": upn, "iat": datetime.utcnow().timestamp()}, APP_JWT_SECRET, algorithm=APP_JWT_ALG)  # generate random in prod!
    store_refresh_token(refresh_token, upn)
    # 5) return tokens. Set refresh as httpOnly secure cookie
    response.set_cookie(
        key="refresh_token",
        value=refresh_token,
        httponly=True,
        secure=True,
        samesite="lax",
        max_age=REFRESH_TOKEN_EXPIRE_DAYS*24*3600,
        path="/"
    )
    return {"access_token": app_token, "token_type": "bearer", "expires_in": ACCESS_TOKEN_EXPIRE_MINUTES*60}
