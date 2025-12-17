import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './layout/layout'
import AsyncRedux from './pages/asyncRedux'
import Infobyid from './pages/infobyid'
import AsyncZustand from './pages/asyncZustand'
import AsyncJotai from './pages/asyncJotai'
import AsyncMobx from './pages/asyncMobx'

const App = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <AsyncRedux />
        },
        {
          path: "/asyncZustand",
          element: <AsyncZustand />
        },
        {
          path: "/asyncJotai",
          element: <AsyncJotai />
        },
        {
          path: "/asyncMobx",
          element: <AsyncMobx />
        },
        {
          path: "/infobyid/:id",
          element: <Infobyid />
        },
      ]
    }
  ])
  return <RouterProvider router={router} />
}
export default App

