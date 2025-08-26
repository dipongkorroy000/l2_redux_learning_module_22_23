import App from "@/App";
import Home from "@/pages/Home";
import Tasks from "@/pages/Tasks";
import User from "@/pages/User";
import { createBrowserRouter } from "react-router";

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "/tasks",
        Component: Tasks,
      },
      {
        path: "/user",
        Component: User,
      },
    ],
  },
]);

export default router;
