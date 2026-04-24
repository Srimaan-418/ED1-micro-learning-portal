const BASE_URL = "http://localhost:8080/api/auth";

export const domainLogin = async (username, password) => {
  const res = await fetch(`${BASE_URL}/domain-login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
  const data = await res.text();
  return { status: res.status, data };
};

export const changePassword = async (username, oldPassword, newPassword) => {
  const res = await fetch(`${BASE_URL}/change-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, oldPassword, newPassword }),
  });
  const data = await res.text();
  return { status: res.status, data };
};
