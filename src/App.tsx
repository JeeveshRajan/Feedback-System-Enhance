import React from "react";
import { Routes, Route } from "react-router-dom";
import FormPage from "./pages/FormPage";
import SummaryPage from "./pages/SummaryPage";

const App: React.FC = () => {
  return (
    <Routes>
      <Route path="/" element={<FormPage />} />
      <Route path="/summary" element={<SummaryPage />} />
    </Routes>
  );
};

export default App;
