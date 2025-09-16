import RecipeCard from "./RecipeCard";
import styled from "styled-components";

const RecipeList = ({ meals }) => {
  if (!meals || meals.length === 0) {
    return <NoRecipes>No recipes found 😔</NoRecipes>;
  }

  return (
    <RecipesGrid>
      {meals.map((meal) => (
        <RecipeCard key={meal.idMeal} meal={meal} />
      ))}
    </RecipesGrid>
  );
};

export default RecipeList;

const RecipesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 30px;
  padding: 20px;
  max-width: 1400px;
  margin: 0 auto;
`;

const NoRecipes = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: 32px;
  color: #ff5e62;
  font-weight: bold;
  padding: 40px;
`;
