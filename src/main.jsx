import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router'
import MainLayout from './MainLayout/MainLayout.jsx'
import Home from './Component/Home.jsx'
import AddRecipis from './Component/AddRecipis.jsx'
import MyRecipes from './Component/MyRecipes.jsx'
import AllReacipes from './Component/AllReacipes.jsx'
import AllresDetels from './All Cards/AllresepisDetels.jsx'
import AllresepisDetels from './All Cards/AllresepisDetels.jsx'
import TopReceipsCard from './Estrasection/TopReceipsCard.jsx'
import Registation from './Auth/Registation.jsx'
import Login from './Auth/Login.jsx'
import AUthProvider from './Auth/AUthProvider.jsx'
import PrivateAuth from './Auth/PrivateAuth.jsx'
import MyProfile from './Component/MyProfile.jsx'
import { ThemeContext } from './them/ThemContext.jsx'
import ProviderThem from './them/ProviderThem.jsx'
import UpdateRacepe from './Component/UpdateRacepe.jsx'
import Error from './Errorpages.jsx/Error.jsx'


const router = createBrowserRouter([
  {
    path:'/',
   Component: MainLayout,
   errorElement: <Error></Error> ,
   children:[
    {
      index: true,
       loader: () => fetch('http://localhost:3000/AllRecipes'),
      Component: Home
    },
    {
      path:'addrecipes',
      // Component: AddRecipis
      element: <PrivateAuth><AddRecipis></AddRecipis> </PrivateAuth> 
    },
    {
      path:'myrecipes',
    
      // Component: MyRecipes  
      element: <PrivateAuth>
        <MyRecipes></MyRecipes>
      </PrivateAuth>

    },
    {
      path:'recipies',
      loader: () => fetch('http://localhost:3000/AllRecipes'),
     Component: AllReacipes
    },
    {
      path:'resDetls/:id',
      loader: ({params}) => fetch(`http://localhost:3000/AllRecipes/${params.id}`),

      Component: AllresepisDetels
    },
    {
      path:'myrecipes/updatemyrecipe/:id',
       loader: ({params}) => fetch(`http://localhost:3000/AllRecipes/${params.id}`),
      Component: UpdateRacepe
    },
    {
      path:'top',
       loader: () => fetch('http://localhost:3000/AllRecipes'),

      Component: TopReceipsCard
    },
    {
      path:'profile',
      Component: MyProfile
    },
    {
      path:'Reg',
      Component: Registation
    },{
      path:'log',
      Component: Login
    }
   ]
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ProviderThem>
      <AUthProvider>
      <RouterProvider router={router}>

    </RouterProvider>
    </AUthProvider>
    </ProviderThem>
    <App />
  </StrictMode>,
)
