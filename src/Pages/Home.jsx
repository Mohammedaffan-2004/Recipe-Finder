import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import styled from "styled-components";
import RecipeList from "../components/RecipeList";

const Home = () => {
  const [recipes, setRecipes] = useState([]);
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "Fish";

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        let res = await fetch(
          `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
        );
        let data = await res.json();

        // If no results, try filtering by ingredient
        if (!data.meals) {
          res = await fetch(
            `https://www.themealdb.com/api/json/v1/1/filter.php?i=${query}`
          );
          data = await res.json();
        }

        setRecipes(data.meals || []);
      } catch (err) {
        console.error("Error fetching recipes:", err);
      }
    };

    fetchRecipes();
  }, [query]);

  return <RecipeList meals={recipes} />;
};

export default Home;

const Container = styled.div`
  padding: 20px;
  text-align: center;
`;

const RecipesGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 20px;
  margin-top: 20px;
`;
