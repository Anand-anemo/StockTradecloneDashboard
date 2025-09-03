import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import  { RouterProvider,createBrowserRouter } from 'react-router-dom';
import Dashboard from './components/Dashboard.jsx';
import Summary from './components/Summary.jsx';
import Orders from './components/Orders.jsx';
import Holdings from './components/Holdings.jsx';
import Positions from './components/Positions.jsx';
import Funds from './components/Funds.jsx';
import Home from './components/Home.jsx';

const router=createBrowserRouter([
  {path:'/', element:<Home/>,children:[
    {path:'/',element:<Dashboard/> , children:[
      {path:'/' , element:<Summary/>},
      {path:'/orders' , element:<Orders/>},
      {path:'/holdings' , element:<Holdings/>},
      {path:'/positions' , element:<Positions/>},
      {path:'/Funds' , element:<Funds/>},
      

    ]}
  ]}
    
  

  
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
