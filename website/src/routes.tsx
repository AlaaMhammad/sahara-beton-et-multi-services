import { createBrowserRouter } from "react-router";
import { CVApp } from "./components/CVApp";
import { LandingPage } from "./components/LandingPage";
import { BlogPage } from "./components/BlogPage";
import { BlogPost } from "./components/BlogPost";

export const router = ((routes: any, opts: any = {}) => createBrowserRouter(routes, { basename: import.meta.env.BASE_URL, ...opts }))([
  {
    path: "/",
    element: <LandingPage />,
  },
  {
    path: "/app",
    element: <CVApp />,
  },
  {
    path: "/blog",
    element: <BlogPage />,
  },
  {
    path: "/blog/:slug",
    element: <BlogPost />,
  },
]);