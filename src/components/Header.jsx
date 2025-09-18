import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { useNavigate, Link } from "react-router-dom";
import styled from "styled-components";

const Header = () => {
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/?q=${search}`);

      setSearch("");
    }
  };

  return (
    <HeaderContainer>
      <div className="logo">
        <img src="/loogo.png" alt="logo" />
        <h1>Recipe Finder</h1>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search delicious recipes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button type="button" onClick={handleSearch} aria-label="Search">
          <FaSearch /> Search
        </button>
      </div>

      <NavButtons>
        <Link to="/">Home</Link>
        <Link to="/favorites">Favorites</Link>
      </NavButtons>
    </HeaderContainer>
  );
};

export default Header;

const HeaderContainer = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 30px;
  background: linear-gradient(90deg, #ff914d, #ff5e62);
  color: white;
  border-radius: 0 0 15px 15px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
  flex-wrap: wrap;
  gap: 15px;

  .logo {
    display: flex;
    align-items: center;
    gap: 10px;

    h1 {
      font-size: 1.5rem;
      font-weight: 700;
    }

    img {
      height: 60px;
      width: 60px;
      border-radius: 50px;
    }
  }

  .search-box {
    display: flex;
    align-items: center;
    gap: 8px;

    input {
      padding: 10px 15px;
      border-radius: 25px;
      border: none;
      outline: none;
      font-size: 15px;
      width: 250px;
      transition: 0.3s ease;
    }

    input:focus {
      box-shadow: 0 0 8px rgba(255, 255, 255, 0.8);
    }

    button {
      padding: 10px;
      border: none;
      background: white;
      color: #ff5e62;
      border-radius: 25px;
      cursor: pointer;
      font-size: 16px;
      transition: background 0.2s ease;

      &:hover {
        background: #ffe5d9;
      }
    }
  }

  @media (max-width: 768px) {
    flex-direction: column;
    text-align: center;

    .search-box input {
      width: 100%;
    }
    .search-box {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 8px;
    }
    button {
      padding: 10px 15px;
    }
  }
`;

const NavButtons = styled.nav`
  display: flex;
  gap: 15px;

  a {
    text-decoration: none;
    background: white;
    color: #ec4d4fff;
    padding: 8px 16px;
    border-radius: 20px;
    font-weight: 600;
    transition: all 0.3s ease;

    &:hover {
      background: #ffe5d9;
      transform: scale(1.05);
    }
  }
`;
