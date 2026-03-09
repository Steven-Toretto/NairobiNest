import { BrowserRouter } from "react-router-dom";
import AppRouter from "./assets/components/Router";

export default function App() {
  return (
    <BrowserRouter>
      <AppRouter />
    </BrowserRouter>
  );
}