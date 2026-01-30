// src/utils/auth.js

const TOKEN_KEY = "admin_token";

/* =========================
   LOGIN
========================= */
export function loginAdmin(token) {
  localStorage.setItem(TOKEN_KEY, token);
}

/* =========================
   LOGOUT
========================= */
export function logoutAdmin() {
  localStorage.removeItem(TOKEN_KEY);
}

/* =========================
   CHECK AUTH
========================= */
export function isAdminAuthenticated() {
  return !!localStorage.getItem(TOKEN_KEY);
}

/* =========================
   GET TOKEN
========================= */
export function getAdminToken() {
  return localStorage.getItem(TOKEN_KEY);
}
