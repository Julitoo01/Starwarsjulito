import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Home } from "./views/Home.jsx";
import { Character } from "./views/Character.jsx";

export const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/character/:id" element={<Character />} />
      </Routes>
    </BrowserRouter>
  );
};