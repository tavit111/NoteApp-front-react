import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import auth from "./services/authService";
import Notes from "./components/notes";
import NavBar from "./components/navBar";
import NoteForm from "./components/noteForm";
import LoginForm from "./components/loginForm";
import Logout from "./components/logout";
import RegisterForm from "./components/registerForm";
import ProtectedRoute from "./components/common/protectedRoute";
import NotFound from "./components/notFound";

type AppState = {
  user: unknown;
};

class App extends React.Component<object, AppState> {
  state: AppState = {
    user: null,
  };

  componentDidMount() {
    const user = auth.getCurrentUser();
    this.setState({ user });
  }

  render() {
    const { user } = this.state;

    return (
      <>
        <NavBar user={user} />

        <Routes>
          <Route
            path="/notes/:id"
            element={
              <ProtectedRoute>
                <NoteForm />
              </ProtectedRoute>
            }
          />

          <Route
            path="/notes"
            element={
              <ProtectedRoute>
                <Notes />
              </ProtectedRoute>
            }
          />

          <Route path="/login" element={<LoginForm />} />
          <Route path="/logout" element={<Logout />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/not-found" element={<NotFound />} />

          <Route path="/" element={<Navigate to="/notes" replace />} />
          <Route path="*" element={<Navigate to="/not-found" replace />} />
        </Routes>
      </>
    );
  }
}

export default App;
