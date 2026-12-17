import { createContext, useContext, useState } from "react";

const Ctx = createContext();
export const useAuth = () => useContext(Ctx);

const sha = async (s) =>
  [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))]
    .map((b) => b.toString(16).padStart(2, "0")).join("");
const read = (k, d) => JSON.parse(localStorage.getItem(k) || d);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => read("ew_session", "null"));

  const login = async (email, pw) => {
    email = email.toLowerCase();
    const h = await sha(pw);
    const u = read("ew_users", "[]").find((x) => x.email === email && x.hash === h);
    if (!u) return "Wrong email or password.";
    const s = { name: u.name, email: u.email };
    localStorage.setItem("ew_session", JSON.stringify(s));
    setUser(s);
    return null;
  };
  const register = async (name, email, pw) => {
    email = email.toLowerCase();
    const users = read("ew_users", "[]");
    if (users.some((u) => u.email === email)) return "An account with this email already exists.";
    users.push({ name, email, hash: await sha(pw) });
    localStorage.setItem("ew_users", JSON.stringify(users));
    return login(email, pw);
  };
  const logout = () => { localStorage.removeItem("ew_session"); setUser(null); };

  return <Ctx.Provider value={{ user, login, register, logout }}>{children}</Ctx.Provider>;
}
