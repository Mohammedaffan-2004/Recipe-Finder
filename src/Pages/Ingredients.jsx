import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import styled from "styled-components";
import { TbBowlSpoonFilled } from "react-icons/tb";

const Ingredients = () => {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);

  useEffect(() => {
    const fetchMeal = async () => {
      try {
        const res = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`
        );
        const data = await res.json();
        setMeal(data.meals[0]);
      } catch (err) {
        console.error("Error fetching meal details:", err);
      }
    };

    fetchMeal();
  }, [id]);

  if (!meal) return <Loading>Loading recipe...</Loading>;

  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ingredient && ingredient.trim()) {
      ingredients.push({ ingredient, measure });
    }
  }

  return (
    <Container>
      <h1>{meal.strMeal}</h1>
      <img src={meal.strMealThumb} alt={meal.strMeal} />

      <Section>
        <h2>Ingredients</h2>
        <IngredientsGrid>
          {ingredients.map((item, index) => (
            <IngredientCard key={index}>
              <span>
                {" "}
                <TbBowlSpoonFilled /> {item.ingredient}
              </span>
              <small>{item.measure}</small>
            </IngredientCard>
          ))}
        </IngredientsGrid>
      </Section>

      <Section>
        <h2>Instructions</h2>
        <p>{meal.strInstructions}</p>
      </Section>
    </Container>
  );
};

export default Ingredients;

const Container = styled.div`
  padding: 20px;
  max-width: 900px;
  margin: auto;
  text-align: center;

  h1 {
    margin-bottom: 15px;
    font-size: 2rem;
  }

  img {
    max-width: 350px;
    border-radius: 12px;
    margin-bottom: 20px;
    box-shadow: 0px 4px 12px rgba(0, 0, 0, 0.2);
  }
`;

const Section = styled.section`
  margin: 20px 0;
  text-align: left;

  h2 {
    margin-bottom: 10px;
    color: #ff5e62;
  }

  p {
    line-height: 1.6;
    background: #fff5f5;
    padding: 12px;
    border-radius: 8px;
  }
`;

const IngredientsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 12px;
`;

const IngredientCard = styled.div`
  background: #fff;
  padding: 10px;
  border-radius: 8px;
  text-align: center;
  box-shadow: 0px 2px 8px rgba(0, 0, 0, 0.1);

  span {
    display: block;
    font-weight: 600;
  }

  small {
    color: #555;
  }
`;

const Loading = styled.div`
  text-align: center;
  padding: 40px;
  font-size: 18px;
  color: #555;
`;
