import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Admin from "./pages/Admin";
import Posts from "./pages/Posts";

function App() {
  return (
    <div>
      <Navbar />
      <div style={{ padding: 40 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/posts" element={<Posts />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}

export default App;