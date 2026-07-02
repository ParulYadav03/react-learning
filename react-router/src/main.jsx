import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {RouterProvider , createBrowserRouter} from 'react-router-dom'
import './index.css'
// import App from './App.jsx'
import Layout from './Layout.jsx'
import Header from './components/header.jsx'
import Footer from './components/footer.jsx'

const router = createBrowserRouter([
  {
    path:'/',
    element:<Layout/>,
    children:[
      {
        path : "header",
        element : <Header/>
      },
      {
        path:"footer",
        element : <Footer/>
      }
      
    ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router = {router} />
  </StrictMode>,
)
