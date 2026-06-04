import { createBrowserRouter, Navigate } from "react-router-dom";
import Main from "../layout/Main";
import Dashboard from "../pages/Dashboard/Dashboard";
import AllTasks from "../pages/AllTasks/AllTasks";
import CompletedTasks from "../pages/CompletedTasks/CompletedTasks";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Navigate to="/home" replace />,
  },
  {
    path: '/home',
    element: <Main />,
    children: [
      {
        path: '',
        element: <Dashboard />
      },
      {
        path: 'all-tasks',
        element: <AllTasks />
      },
      {
        path: 'completed-tasks',
        element: <CompletedTasks />
      }
    ]
  },

  {
    path: '*',
    element: <div>
      <h3 className="text-center text-3xl py-12 text-red-500 font-serif font-bold leading-[2]"> 404 Error ! <br />No routes found ...!</h3>
    </div>
  }

]);

export default router;
