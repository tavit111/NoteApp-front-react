import http from "./httpService";

export interface Note {
  _id: string;
  title: string;
  body: string;
  userId: string;
  date: string;
  category: string | null;
}

const apiEndpoint = `${import.meta.env.VITE_API_URL}/notes`;

function getNotes() {
  return http.get<Note[]>(apiEndpoint);
}

function getNote(id: string) {
  return http.get<Note>(`${apiEndpoint}/${id}`);
}

function createNote(title: string, body: string, category: string) {
  return http.post<Note>(apiEndpoint, {
    title,
    body,
    category: category ? category : null,
  });
}

function updateNote(
  id: string,
  title: string,
  body: string,
  category: string | null,
) {
  return http.put(`${apiEndpoint}/${id}`, {
    title,
    body,
    category: category?.trim() || null,
  });
}

function deleteNote(id: number) {
  return http.delete<void>(`${apiEndpoint}/${id}`);
}

export default { getNotes, getNote, createNote, updateNote, deleteNote };
