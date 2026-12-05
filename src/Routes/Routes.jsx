import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";

import Home from "../Pages/Home/Home";
import BookDetail from "../Pages/BookDetail/BookDetail";


export const router = createBrowserRouter([
  {
    path: "/",
   Component: Root,

   children: [
    {
        index : true,
        loader :() => fetch('/books.json').then(res => res.json()),
        path : "/",
        Component : Home
    },
    {
      path: '/bookDetail/:id',
       loader :() => fetch('/books.json').then(res => res.json()),
      Component: BookDetail
    }
    
   ]
  },

]);

