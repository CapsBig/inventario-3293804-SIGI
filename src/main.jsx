import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { ListaProductos } from './components/myget/myget.jsx';
import { CrearProducto } from './components/myget/mypost.jsx';
import { EditarProducto } from './components/myget/myput.jsx';
import { EliminarProducto } from './components/myget/mydelete.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/*App */}
    <ListaProductos />
    <CrearProducto />
    <EditarProducto />
    <EliminarProducto />
  </StrictMode>,
)
