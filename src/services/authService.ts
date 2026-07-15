import jwtDecode from "jwt-decode";
import http from "./httpService";

const apiEndpoint = `${import.meta.env.VITE_API_URL}/auth`;
const tokenKey = "note-app-token";

interface LoginResponse {
  data: string;
}
interface User {
  _id: string;
  name: string;
  email: string;
  iat: number;
}

function getToken(): string | null {
  try {
    return localStorage.getItem(tokenKey);
  } catch {
    return null;
  }
}

http.setToken(getToken());

async function login(email: string, password: string): Promise<void> {
  const res: LoginResponse = await http.post(apiEndpoint, { email, password });

  localStorage.setItem(tokenKey, res.data);
}

function logWithJwt(token: string): void {
  localStorage.setItem(tokenKey, token);
}

function logout(): void {
  localStorage.removeItem(tokenKey);
}

function getCurrentUser(): User | null {
  try {
    const token = getToken();

    if (!token) return null;

    return jwtDecode<User>(token);
  } catch {
    return null;
  }
}

export default { login, logout, logWithJwt, getCurrentUser, getToken };
