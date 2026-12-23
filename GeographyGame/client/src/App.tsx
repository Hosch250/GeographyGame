import { lazy, Suspense, type MouseEvent } from "react";
import { createBrowserRouter, Outlet, RouterProvider } from "react-router-dom";
import HomePage from "./HomePage/HomePage";
import SiteHeader from "./SiteHeader/SiteHeader";
import UserProvider from "./user/UserProvider";

// the game screen and its map code load when a game is opened, so the lobby doesn't wait on them
const GamePage = lazy(() => import("./game/GamePage"));
// the atlas is a big page with its own map data, so it loads on demand
const AtlasPage = lazy(() => import("./atlas/AtlasPage"));
// the owner reads player feedback here; nothing links to it
const FeedbackReviewPage = lazy(() => import("./feedback/FeedbackReviewPage"));
const AccountPage = lazy(() => import("./account/AccountPage"));
const GuidePage = lazy(() => import("./guide/GuidePage"));
const ReplayPage = lazy(() => import("./replay/ReplayPage"));
const DeckExplorerPage = lazy(() => import("./deck/DeckExplorerPage"));
// a friend's passport, and what a friend link opens
const FriendProfilePage = lazy(() => import("./friends/FriendProfilePage"));
const InvitePage = lazy(() => import("./friends/InvitePage"));

/** Jumps past the site header to the page's main content: a keyboard user's first Tab stop. */
function skipToMain(e: MouseEvent<HTMLAnchorElement>) {
  const main = document.querySelector("main");
  if (!main) return;
  e.preventDefault();
  main.setAttribute("tabindex", "-1");
  main.focus();
}

function Layout() {
  return (
    <>
      <a className="skip-link" href="#main" onClick={skipToMain}>
        Skip to content
      </a>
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
      // static paths, so they win over :gameId
      {
        path: "account",
        element: (
          <Suspense fallback={null}>
            <AccountPage />
          </Suspense>
        ),
      },
      {
        path: "guide",
        element: (
          <Suspense fallback={null}>
            <GuidePage />
          </Suspense>
        ),
      },
      {
        path: "feedback",
        element: (
          <Suspense fallback={null}>
            <FeedbackReviewPage />
          </Suspense>
        ),
      },
      {
        path: "friends/:friendId",
        element: (
          <Suspense fallback={null}>
            <FriendProfilePage />
          </Suspense>
        ),
      },
      {
        path: "invite/:code",
        element: (
          <Suspense fallback={null}>
            <InvitePage />
          </Suspense>
        ),
      },
    ],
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
  // Every tile in a deck, to learn it before or during a game; no account needed. Static, so it wins over :gameId.
  {
    path: "deck/:tileSet",
    element: (
      <Suspense fallback={null}>
        <DeckExplorerPage />
      </Suspense>
    ),
  },
  // The game screen is full-bleed with the brand on its own floating panels, so it has no site header.
  {
    path: ":gameId",
    element: (
      <Suspense fallback={null}>
        <GamePage />
      </Suspense>
    ),
  },
  // A won game, move by move with nothing hidden; full-bleed like the game it replays.
  {
    path: ":gameId/replay",
    element: (
      <Suspense fallback={null}>
        <ReplayPage />
      </Suspense>
    ),
  },
]);

export default function App() {
  return (
    <UserProvider>
      <RouterProvider router={router} />
    </UserProvider>
  );
}
