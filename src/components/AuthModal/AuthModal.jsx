
import { SquareX, User, Mail, Lock } from "lucide-react";
import "./AuthModal.css";
import { createPortal } from "react-dom";
import { useContext, useState } from "react";
import { AuthContextData } from "../../Context/AuthContext";

const AuthModal = (props) => {
  const { onClose } = props;
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername]=useState("")
  const [email, setEmail]=useState("")
  const [password, setPassword]=useState("")

  const {signup,login} = useContext(AuthContextData)

  const handleSubmit=(e)=>{
    e.preventDefault();
    let result;
    if(isLogin){
      result=login(email,password)
    }
    else{
     result= signup(username,email,password)
     if(result==="success"){
      login(email,password)
     }

    }
    if(result==="success"){
      onClose()
    }
  }

  return createPortal(
    <div className="overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>

        <button className="close-btn" onClick={onClose}>
          <SquareX size={24} />
        </button>

        <div className="auth-header">
          <div className="auth-icon">
            <User size={30} />
          </div>

          <h2>{isLogin ? "Welcome Back!" : "Create Account"}</h2>

          <p>
            {isLogin
              ? "Login to continue shopping with us."
              : "Join us and discover something amazing."}
          </p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="input-group">
              <User size={19} />
              <input
                type="text"
                placeholder="Enter your username"
                required value={username} onChange={(e)=> setUsername(e.target.value)}
              />
            </div>
          )}

          <div className="input-group">
            <Mail size={19} />
            <input
              type="email"
              placeholder="Enter your email"
              required value={email} onChange={(e)=> setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <Lock size={19} />
            <input
              type="password"
              placeholder="Enter your password"
              required value={password} onChange={(e)=> setPassword(e.target.value)}
            />
          </div>

          <button type="submit" className="auth-submit">
            {isLogin ? "Login" : "Sign Up"}
          </button>

          <button
            type="button"
            className="auth-cancel"
            onClick={onClose}
          >
            Cancel
          </button>
        </form>

        <div className="auth-footer">
          <p>
            {isLogin
              ? "Don't have an account?"
              : "Already have an account?"}

            <span onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? " Sign Up" : " Login"}
            </span>
          </p>
        </div>

      </div>
    </div>,
    document.getElementById("modal-root")
  );
};

export default AuthModal;
