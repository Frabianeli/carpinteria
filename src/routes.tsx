import { createBrowserRouter } from 'react-router'
import { RootLayout } from './layouts/RootLayout'
import { Home } from './pages/Home'
import Tienda from './pages/Tienda'
import Empleados from './pages/Empleados'
import { Pagina404 } from './pages/Pagina404'

export const routes = createBrowserRouter([{
    path: "/",
    element: <RootLayout />,
    children: [
        { index: true, element: <Home/>},
        { path: "tienda", element: <Tienda /> },
        { path: "empleados", element: <Empleados /> },
        { path: "*", element: <Pagina404/> }
    ]
}])
