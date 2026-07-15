import axios, { AxiosError } from "axios";

axios.interceptors.response.use(null, (error: AxiosError) => {
  const unexpectedErrors = (error.response?.status ?? 0) >= 500;

  if (unexpectedErrors) {
    console.error(error);
    alert("unexpected error");
  }

  return Promise.reject(error);
});

function setToken(token: string | null): void {
  if (token) axios.defaults.headers.common["x-auth-token"] = token;
  else delete axios.defaults.headers.common["x-auth-token"];
}

export default {
  get: axios.get,
  post: axios.post,
  put: axios.put,
  delete: axios.delete,
  setToken,
};
