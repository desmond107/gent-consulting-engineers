import { lazy, Suspense } from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HomePage from "../components/home-page-components/homePage";
import Layout from "../components/layout/layout";
import WhatsAppButton from "../components/whatsapp-button/whatsappButton";
import { Analytics } from "@vercel/analytics/react";

// The home page ships in the main bundle; every other page is downloaded
// only when it is visited, which keeps the first load small.
const ShowCase1 = lazy(() => import("./showcase1"));
const ShowCase2 = lazy(() => import("./showcase2"));
const Services = lazy(() => import("./services"));
const Service = lazy(() => import("./service"));
const About = lazy(() => import("./about"));
const Contact = lazy(() => import("./contact"));
const Error404 = lazy(() => import("./error404"));
const AboutProject = lazy(() =>
  import("../components/project-page-components/aboutProject")
);

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/services", element: <Services /> },
      { path: "/services/:id", element: <Service /> },
      { path: "/showcases/showcase2", element: <ShowCase2 /> },
      { path: "/projects/:id", element: <AboutProject /> },
      { path: "/about", element: <About /> },
      { path: "/contact", element: <Contact /> },
    ],
  },
  {
    // Showcase 1 has its own full-bleed hero, so the navbar sits over it.
    element: <Layout navProps={{ showCase1Page: true }} />,
    children: [{ path: "/showcases/showcase1", element: <ShowCase1 /> }],
  },
  {
    path: "*",
    element: (
      <Suspense fallback={null}>
        <Error404 />
      </Suspense>
    ),
  },
]);

function App() {
  return (
    <>
      <RouterProvider router={router} />
      <WhatsAppButton />
      <Analytics />
    </>
  );
}

export default App;
