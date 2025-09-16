import { Link } from "react-router-dom";
import styled from "styled-components";
import { FaHeart } from "react-icons/fa";

const RecipeCard = ({ meal }) => {
  const addToFavorites = () => {
    let favs = JSON.parse(localStorage.getItem("favorites")) || [];
    if (!favs.find((item) => item.idMeal === meal.idMeal)) {
      favs.push(meal);
      localStorage.setItem("favorites", JSON.stringify(favs));
      alert("Added to Favorites!");
    }
  };

  return (
    <Card>
      <img src={meal.strMealThumb} alt={meal.strMeal} />
      <h3>{meal.strMeal}</h3>
      <div className="btns">
        <Link to={`/ingredients/${meal.idMeal}`}>View Recipe</Link>
        <FavButton onClick={addToFavorites}>
          <FaHeart />
        </FavButton>
      </div>
    </Card>
  );
};

export default RecipeCard;

const Card = styled.div`
  background: white;
  border-radius: 12px;
  padding: 12px;
  text-align: center;
  box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0px 6px 15px rgba(0, 0, 0, 0.15);
  }

  img {
    width: 100%;
    border-radius: 12px;
  }
  h3 {
    font-size: 16px;
    margin: 10px 0;
    font-weight: 600;
    color: #333;
  }
  .btns {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 5px;
    margin-top: 8px;
  }
  a {
    background: #ff5e62;
    color: white;
    padding: 6px 12px;
    border-radius: 20px;
    text-decoration: none;
    font-size: 14px;
    font-weight: 500;
    transition: background 0.3s ease;

    &:hover {
      background: #e63946;
    }
  }
`;

const FavButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  color: #ff5e62;
  font-size: 20px;
  transition: transform 0.2s ease, color 0.2s ease;

  &:hover {
    transform: scale(1.2);
    color: #e63946;
  }
`;
const RecipesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
  padding: 20px;
  justify-items: center; /* Center items */
`;

const CardWrapper = styled.div`
  max-width: 250px;
  width: 100%;
`;
