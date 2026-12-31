import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { Layout } from "./studio/Layout/Layout";
import { Studio } from "./studio/Studio/Studio";
import { sheets } from "./sheets";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
  },
  ...sheets.map((sheet) => ({
    path: `/sheets/${sheet.slug}`,
    element: <Studio sheet={sheet} />,
  })),
]);

export const App = () => <RouterProvider router={router} />;
