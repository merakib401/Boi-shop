import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";

import Home from "../Pages/Home/Home";


export const router = createBrowserRouter([
  {
    path: "/",
   Component: Root,

   children: [
    {
        index : true,
        loader :() => fetch('books.json'),
        path : "/",
        Component : Home
    },
    
   ]
  },

]);

