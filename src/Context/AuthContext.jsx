
import { createContext, useState } from "react";
import toast from "react-hot-toast";

export const AuthContextData = createContext(null);

const AuthContext = ({ children }) => {

  const [user, setUser] = useState(() => {
    const loggedInUser = localStorage.getItem("LoggedInUser");
    return loggedInUser ? JSON.parse(loggedInUser) : null;
  });

  // Signup
  const signup = (username, email, password) => {

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const newUser = {
      id: Date.now(),
      username,
      email,
      password
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    return "success";
  };

  // Login
  const login = (email, password) => {

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const foundUser = users.find((u) => {
      return u.email === email && u.password === password;
    });

    if (foundUser) {

      localStorage.setItem("LoggedInUser", JSON.stringify(foundUser));

      setUser(foundUser);

      toast.success("User logged in successfully!");

      return "success";
    }

    toast.error("Invalid email or password!");

    return "error";
  };

  // Logout
  const logout = () => {

    localStorage.removeItem("LoggedInUser");

    setUser(null);

    toast.success("Logged out successfully!");
  };

  return (
    <AuthContextData.Provider
      value={{ signup, login, user, logout }}
    >
      {children}
    </AuthContextData.Provider>
  );
};

export default AuthContext;
