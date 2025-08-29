import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Posts from "./components/Posts";
import Users from "./components/Users";
import Login from "./components/Login";
import Signup from "./components/Signup";
import ThemeToggle from "./components/ThemeToggle";
import useWindowSize from "./hooks/useWindowSize";

export default function App() {
  const { width, height } = useWindowSize();

  return (
    <Router>
      <nav>
        <Link to="/">Posts</Link> | 
        <Link to="/users">Users</Link> | 
        <Link to="/login">Login</Link> | 
        <Link to="/signup">Signup</Link>
      </nav>

      <ThemeToggle />

      <p>
        Window Size: {width} x {height} → {width < 768 ? "Mobile View" : "Desktop View"}
      </p>

      <Routes>
        <Route path="/" element={<Posts />} />
        <Route path="/users" element={<Users />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  );
}
