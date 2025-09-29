import ReactMarkdown from "react-markdown";

export function RecipeResult({ recipe,isLoading }) {
    if (isLoading) {
    return (
      <div className="bg-white shadow p-4 rounded-lg flex justify-center items-center">
        <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
        <span className="ml-2 text-indigo-600">Gerando receita...</span>
      </div>
    );
  }

  if (!recipe) return null;

  return (
    <div className="bg-white shadow p-4 rounded-lg">
      <h2 className="text-lg font-bold mb-2 text-indigo-600">Receita Gerada:</h2>
      <div className="prose">
        <ReactMarkdown>{recipe}</ReactMarkdown>
      </div>
    </div>
  );
}