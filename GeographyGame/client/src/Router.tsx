import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import App from "./App";
import Home from "./Home";
import GamePending from "./GamePending";

const router = createBrowserRouter(
  createRoutesFromElements(<Route element={<App />}>
    <Route index element={<Home />} />
    <Route path=":gameId" element={<GamePending />} />
  </Route>)
);

export default function Router() {
  return <RouterProvider router={router} />;
}
