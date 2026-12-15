import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import GamePage from "./game/GamePage";
import HomePage from "./HomePage/HomePage";
import SiteHeader from "./SiteHeader/SiteHeader";
import UserProvider from "./user/UserProvider";

function Layout() {
  return (
    <>
      <SiteHeader />
      <Outlet />
    </>
  );
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [{ index: true, element: <HomePage /> }],
  },
  // The game screen is full-bleed with the brand on its own floating panels, so it has no site header.
  { path: ":gameId", element: <GamePage /> },
]);

export default function App() {
  return (
    <UserProvider>
      <RouterProvider router={router} />
    </UserProvider>
  );
}
