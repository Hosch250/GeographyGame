import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import GamePage from "./GamePage/GamePage";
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
    children: [
      { index: true, element: <HomePage /> },
      { path: ":gameId", element: <GamePage /> },
    ],
  },
]);

export default function App() {
  return (
    <UserProvider>
      <RouterProvider router={router} />
    </UserProvider>
  );
}
