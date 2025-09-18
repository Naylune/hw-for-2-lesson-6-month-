import { createBrowserRouter } from "react-router";
import { App } from "../App";
import { HomePage } from "../pages/HomePage";
import { PeoplePage } from "../pages/PeoplePage";
import { LocationPage } from "../pages/LocationPage";
import { DetailsPeoplePage } from "../pages/DetailsPeoplePage";
import { EpisodesPage } from "../pages/EpisodesPage";
import { NotFound } from "../pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { index: true, Component: HomePage },
      { path: "/people", Component: PeoplePage },
      { path: "/location", Component: LocationPage },
      { path: "/people/:id", Component: DetailsPeoplePage },
      { path: "/episodes", Component: EpisodesPage },
      { path: "*", Component: NotFound }
    ],
  },
]);
