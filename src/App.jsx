import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";
import UserList from "./pages/UserList/UserList";
import UserDetail from "./pages/UserDetail/UserDetail";

function App() {
  return (
    <>
      <Routes>
        <Route path="/users" element={<UserList />} />
        <Route path="/users/:id" element={<UserDetail />} />
        <Route path="*" element={<Navigate to="/users" />} />
      </Routes>
    </>
  );
}

export default App;
