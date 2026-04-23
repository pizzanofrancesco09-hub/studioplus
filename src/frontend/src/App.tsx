import { Toaster } from "@/components/ui/sonner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import HomePage from "./pages/HomePage";
import ProfilePage from "./pages/ProfilePage";
import QuizPage from "./pages/QuizPage";
import SubjectPage from "./pages/SubjectPage";
import TopicPage from "./pages/TopicPage";

const rootRoute = createRootRoute({
  component: () => (
    <>
      <Outlet />
      <Toaster
        theme="dark"
        toastOptions={{
          style: {
            background: "oklch(0.15 0.035 243)",
            border: "1px solid oklch(0.22 0.04 243)",
            color: "oklch(0.93 0.015 243)",
          },
        }}
      />
    </>
  ),
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const quizRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/quiz",
  component: QuizPage,
});

const subjectRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/subject/$subjectName",
  component: SubjectPage,
});

const topicRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/subject/$subjectName/topic/$topicId",
  component: TopicPage,
});

const profileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/profile",
  component: ProfilePage,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  quizRoute,
  subjectRoute,
  topicRoute,
  profileRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return <RouterProvider router={router} />;
}
