import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import Aboutus from "./Aboutus";
import Login from "./Login";
import Signup from "./Signup";
import Dashboard from "./Dashboard";
import Crud from "./crud";

const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/about", element: <Aboutus /> },
  { path: "/login", element: <Login /> },
  { path: "/signup", element: <Signup /> },
  { path: "/dashboard", element: <Dashboard /> },
  { path: "/crud", element: <Crud /> },
]);

export default router;