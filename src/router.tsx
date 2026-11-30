import { createBrowserRouter } from 'react-router'
import { Layout } from './components/Layout'
import { Contacto } from './pages/Contacto'
import { Inicio } from './pages/Inicio'
import { NoEncontrada } from './pages/NoEncontrada'
import { Nosotros } from './pages/Nosotros'
import { Propiedades } from './pages/Propiedades'
import { Vender } from './pages/Vender'

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { index: true, element: <Inicio /> },
      { path: 'propiedades', element: <Propiedades /> },
      { path: 'vender', element: <Vender /> },
      { path: 'nosotros', element: <Nosotros /> },
      { path: 'contacto', element: <Contacto /> },
      { path: '*', element: <NoEncontrada /> },
    ],
  },
])
