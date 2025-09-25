"use client";

import { useState } from "react";

type Props = {
  onSubmit?: (values: {
    username: string;
    password: string;
  }) => Promise<void> | void;
};

export default function LoginForm({ onSubmit }: Props) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await onSubmit?.({ username, password });
    } catch (err: any) {
      setError(err?.message ?? "Login failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-[420px] space-y-4">
      {error && <div className="text-sm text-error">{error}</div>}

      <div className="space-y-2">
        <label className="text-[12px] font-medium text-text-secondary">
          Username
        </label>
        <input
          className="input-base h-12 rounded-md bg-white w-full"
          placeholder="Enter username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          disabled={loading}
        />
      </div>

      <div className="space-y-2">
        <label className="text-[12px] font-medium text-text-secondary">
          Password
        </label>
        <input
          type="password"
          className="input-base h-12 rounded-md bg-white w-full"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={loading}
        />
      </div>

      <button
        type="submit"
        className="btn-primary w-full h-[52px] flex items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
        disabled={loading}
        aria-busy={loading}
      >
        {loading ? (
          <span className="inline-flex items-center gap-2">
            <span className="inline-block size-4 rounded-full border-2 border-black border-t-transparent animate-spin" />
            Loading
          </span>
        ) : (
          "Login"
        )}
      </button>
    </form>
  );
}
