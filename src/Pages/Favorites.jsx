import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";

const Favorites = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(stored);
  }, []);

  const removeFromFavorites = (idMeal) => {
    const updated = favorites.filter((meal) => meal.idMeal !== idMeal);
    setFavorites(updated);
    localStorage.setItem("favorites", JSON.stringify(updated));
  };

  if (favorites.length === 0) {
    return (
      <h2 style={{ textAlign: "center", marginTop: "50px" }}>
        No Favorites Added
      </h2>
    );
  }

  return (
    <Container>
      <h2>❤️ Favorite Recipes</h2>
      <Grid>
        {favorites.map((meal) => (
          <Card key={meal.idMeal}>
            <img src={meal.strMealThumb} alt={meal.strMeal} />
            <h3>{meal.strMeal}</h3>
            <div>
              <Link to={`/ingredients/${meal.idMeal}`}>
                <button>View</button>
              </Link>
              <button onClick={() => removeFromFavorites(meal.idMeal)}>
                ❌ Remove
              </button>
            </div>
          </Card>
        ))}
      </Grid>
    </Container>
  );
};

export default Favorites;

const Container = styled.div`
  padding: 20px;
  text-align: center;
`;
const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 15px;
`;
const Card = styled.div`
  background: #fff;
  border-radius: 8px;
  padding: 10px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  img {
    width: 100%;
    border-radius: 6px;
  }
  h3 {
    margin: 10px 0;
    font-size: 16px;
  }
  button {
    margin: 5px;
    padding: 6px 10px;
    border: none;
    cursor: pointer;
  }
`;
