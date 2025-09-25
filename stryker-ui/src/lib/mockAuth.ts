export async function mockMicrosoftLogin() {
  // Simulate network latency
  await new Promise((r) => setTimeout(r, 600));
  // Mocked response: toggle or pick a role for testing
  const roles = ["admin", "employee"];
  const role = roles[Math.floor(Math.random() * roles.length)];
  return {
    user: { id: "microsoft-123", name: "MS User", email: "ms.user@example.com", role },
    token: "mock-ms-token",
  };
}

export async function mockLdapLogin(username: string, password: string) {
  // Placeholder for LDAP / FastAPI integration
  await new Promise((r) => setTimeout(r, 600));
  // Return a mock role based on username for testing
  const role = username.includes("admin") ? "admin" : "employee";
  return { user: { id: "ldap-1", name: username, email: `${username}@example.com`, role }, token: "mock-ldap-token" };
}