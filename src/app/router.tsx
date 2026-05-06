import { createBrowserRouter } from 'react-router-dom'
import Home from '../pages/Home'
import CreatePost from '../pages/CreatePost'
import Layout from './App'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'create', element: <CreatePost /> }
    ]
  }
])