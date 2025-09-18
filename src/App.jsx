import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Ingredients from "./pages/Ingredients";
import Favorites from "./pages/Favorites";
import Header from "./components/Header";
import styled from "styled-components";

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/ingredients/:id" element={<Ingredients />} />
        <Route path="/favorites" element={<Favorites />} />
      </Routes>
    </Router>
  );
}

export default App;

const Nav = styled.nav`
  display: flex;
  justify-content: center;
  gap: 20px;
  padding: 15px;
  background: #ff4343;
  a {
    color: white;
    font-weight: bold;
    text-decoration: none;
  }
`;
