import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Aboutus from "./Aboutus";

const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
  },
  {
    path: "/about",
    element: <Aboutus />,
  },
]);

export default router;