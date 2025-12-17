import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from "react-router-dom";
import App from "./App";
import Home from "./Home";
import Game from "./Game";

const router = createBrowserRouter(
  createRoutesFromElements(<Route element={<App />}>
    <Route index element={<Home />} />
    <Route path=":gameId" element={<Game />} />
  </Route>)
);

export default function Router() {
  return <RouterProvider router={router} />;
}
