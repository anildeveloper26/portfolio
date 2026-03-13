import { createRootRoute, createRoute, createRouter } from "@tanstack/react-router";
import { lazy } from "react";
import VSCodeLayout from "./layouts/VSCodeLayout";

const HomePage       = lazy(() => import("./pages/HomePage"));
const AboutPage      = lazy(() => import("./pages/AboutPage"));
const ProjectsPage   = lazy(() => import("./pages/ProjectsPage"));
const SkillsPage     = lazy(() => import("./pages/SkillsPage"));
const ExperiencePage = lazy(() => import("./pages/ExperiencePage"));
const ContactPage    = lazy(() => import("./pages/ContactPage"));
const ReadmePage     = lazy(() => import("./pages/ReadmePage"));

/* ─── Root route = persistent VS Code shell ──────── */
const rootRoute = createRootRoute({
  component: VSCodeLayout,
});

/* ─── Child routes rendered inside <Outlet /> ────── */
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: AboutPage,
});

const projectsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/projects",
  component: ProjectsPage,
});

const skillsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/skills",
  component: SkillsPage,
});

const experienceRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/experience",
  component: ExperiencePage,
});

const contactRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/contact",
  component: ContactPage,
});

const readmeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/readme",
  component: ReadmePage,
});

/* ─── Router ─────────────────────────────────────── */
const routeTree = rootRoute.addChildren([
  indexRoute,
  aboutRoute,
  projectsRoute,
  skillsRoute,
  experienceRoute,
  contactRoute,
  readmeRoute,
]);

export const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}
