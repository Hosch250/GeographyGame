import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import App from "./App";
import HomePage from "./HomePage/HomePage";
import GamePage from "./GamePage/GamePage";

const router = createBrowserRouter(
  createRoutesFromElements(<Route element={<App />}>
    <Route index element={<HomePage />} />
    <Route path=":gameId" element={<GamePage />} />
  </Route>)
);

export default function Router() {
  return <RouterProvider router={router} />;
}
