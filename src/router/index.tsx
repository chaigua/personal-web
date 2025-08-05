import { createBrowserRouter } from "react-router-dom";
import Home from "@/pages/Home";
import Blog from "@/pages/Blogs";
import BlogDetail from '@/pages/Blogs/blogDetail'
const router = createBrowserRouter([
  {
    path:'/',
    element:<Home/>,
    children:[
      {
        path:'/blog',
        element:<Blog/>
      },
      {
        path:'blog/:slug',
        element:<BlogDetail/>
      }
    ]
  }
])

export default router