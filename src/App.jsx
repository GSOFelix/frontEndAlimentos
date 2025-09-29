import { useEffect, useState } from 'react'
import { FoodForm } from './components/FoodForm';
import { FoodList } from './components/FoodList';
import { RecipeResult } from './components/RecipeResult';
import { API_BASE, createFood, deleteFood, generateRecipe } from './service/api';

function App() {

  const [foods, setFoods] = useState([]);
  const [recipe, setRecipe] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const handleAddFood = async (food) => {
    const newFood = await createFood(food);
    setFoods((prev) => [...prev, newFood]);
  };
  const handleDeleteFood = async (id) => {
    await deleteFood(id); setFoods((prev) => prev.filter((f) => f.id !== id));
  };
  const handleGenerateRecipe = async () => {
    try {
      setIsLoading(true);
      const result = await generateRecipe(foods);
      setRecipe(result);
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const fetchAlimentos = async () => {
      try {
        const response = await fetch(API_BASE);
        if (!response.ok) throw new Error("Erro ao buscar alimentos");
        const data = await response.json();
        setFoods(data);
      } catch (error) {
        console.error("Erro:", error);
      }
    };

    fetchAlimentos();
  }, []);

  return (

    <>
      <div className="min-h-screen bg-gray-50 flex flex-col items-center p-8">
        <h1 className="text-3xl font-bold mb-6 text-indigo-600">Receitas do DUDU</h1>
        <div className="w-full max-w-2xl space-y-6">
          <FoodForm onAddFood={handleAddFood} />
          <FoodList foods={foods} onDeleteFood={handleDeleteFood} />
          <button onClick={handleGenerateRecipe} className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-2 rounded-lg shadow" > Gerar Receita </button>
          <RecipeResult recipe={recipe} isLoading={isLoading} />
        </div>
      </div>
    </>
  )
}

export default App
