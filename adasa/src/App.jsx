import Home from "./pages/Home"
import BlogsPage from "./pages/BlogsPage"
import BlogsDetails from "./pages/BlogsDetails"
import NotFound from "./pages/NotFound"
import { createBrowserRouter, RouterProvider } from "react-router-dom"
const router = createBrowserRouter([
  { path: '/', element: <Home /> },
  { path: '/blogs', element: <BlogsPage /> },
  { path: '/blogs/:slug', element: <BlogsDetails /> },
  { path: '*', element: <NotFound /> },
]);

 export default function App() {
  return (
    <RouterProvider router={router} />
  );
}

