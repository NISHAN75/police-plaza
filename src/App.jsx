import { Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout.jsx";

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="*" element={<main className="min-h-[40vh]" />} />
      </Route>
    </Routes>
  );
}
