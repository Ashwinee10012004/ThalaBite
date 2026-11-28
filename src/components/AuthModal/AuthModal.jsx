import "./AuthModal.css"
import { createPortal } from "react-dom"
const AuthModal = () => {
  return (
    createPortal(<div className="overlay">
        <div className="modal-card">
            
        </div>
    </div>,document.getElementById("modal-root"))
  )
}

export default AuthModal