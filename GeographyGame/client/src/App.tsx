import { lazy, Suspense } from "react";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import GamePage from "./game/GamePage";
import HomePage from "./HomePage/HomePage";
import SiteHeader from "./SiteHeader/SiteHeader";
import UserProvider from "./user/UserProvider";

// the atlas is a big page with its own map data, so it loads on demand
const AtlasPage = lazy(() => import("./atlas/AtlasPage"));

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
  // The atlas: an explorable map of every deck, no account or game needed. A static path, so it wins over :gameId.
  {
    path: "atlas",
    element: (
      <Suspense fallback={null}>
        <AtlasPage />
      </Suspense>
    ),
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
