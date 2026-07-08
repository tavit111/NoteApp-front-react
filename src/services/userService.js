import http from "./httpService";

const apiEndpoint = `${import.meta.env.VITE_API_URL}/user`;

function register(name, email, password) {
  return http.post(apiEndpoint, { name, email, password });
}

export default {
  register,
};
