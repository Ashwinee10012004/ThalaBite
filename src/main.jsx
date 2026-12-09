import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import CartContext from './Context/CartContext.jsx'
import AuthContext from './Context/AuthContext.jsx'
import { Toaster } from 'react-hot-toast'

createRoot(document.getElementById('root')).render(
    <AuthContext>
        <CartContext>
            <Toaster/>
            <App />
        </CartContext>
    </AuthContext>
)
