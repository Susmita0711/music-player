import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import { NowPlaying } from "./pages/NowPlaying";
import { Library } from "./pages/Library";
import { Search } from "./pages/Search";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: "now-playing", Component: NowPlaying },
      { path: "library", Component: Library },
      { path: "search", Component: Search },
    ],
  },
]);
