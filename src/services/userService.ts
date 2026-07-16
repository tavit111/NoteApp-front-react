import http from "./httpService";

const apiEndpoint = `${import.meta.env.VITE_API_URL}/user`;

function register(name: string, email: string, password: string) {
  return http.post<string>(apiEndpoint, { name, email, password });
}

export default {
  register,
};
