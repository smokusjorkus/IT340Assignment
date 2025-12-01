import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import Shopping from "../src/Activity/Shopping/Shopping";
import Calculator from "./Activity/Calculator/Caluclator";
import QuizApp from "./Activity/Midterms/QuizApp";
import Namecard from "./Components/Namecard";
import ActivitiesPage from "./Pages/ActivitiesPage/ActivitiesPage";
import HomePage from "./Pages/HomePage/HomePage";

export default function RoutesFile() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/ListOfActivities" element={<ActivitiesPage />} />
        <Route path="/NameCardAct" element={<Namecard />} />
        <Route path="/ShoppingActivity" element={<Shopping />} />
        <Route path="/MidtermExam" element={<QuizApp />} />
        <Route path="/CalculatorActivity" element={<Calculator />} />
        <Route path="*" element={<h1>404 Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}
