
import { createBrowserRouter } from "react-router-dom";
import Home from "../pages/Home/Home";
import Compare from "../pages/Compare/Compare";
import LeaderboardPage from "../pages/Leaderboard/LeaderboardPage";
import AboutPage from "../pages/AboutPage/AboutPage";
import App from "../App";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        path: "",
        element: <Home />,
      },
      {
        path: "compare",
        element: <Compare />,
      },
      {
        path: "leaderboard",
        element: <LeaderboardPage />,
      },
      {
        path: "about",
        element: <AboutPage />,
      },
    ],
  },
]);

export default router;
