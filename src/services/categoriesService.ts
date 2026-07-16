import http from "./httpService";

interface Category {
  _id: string;
  name: string;
  userId: string;
  count: number;
}

const apiEndpoint = `${import.meta.env.VITE_API_URL}/categories`;

function getCategories() {
  return http.get<Category[]>(apiEndpoint);
}

function createCategory(name: string) {
  return http.post<Category>(apiEndpoint, { name });
}

function deleteCategory(id: string) {
  return http.delete<void>(`${apiEndpoint}/${id}`);
}

export default { getCategories, createCategory, deleteCategory };
