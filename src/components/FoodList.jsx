export function FoodList({ foods, onDeleteFood }) {
    if (foods.length === 0) {
        return <p className="text-gray-500">Nenhum alimento adicionado.</p>;
    }
    return (
        <ul
            className={`bg-white shadow rounded-lg divide-y ${foods.length > 4 ? "max-h-64 overflow-y-auto" : ""
                }`}
        >
            {foods.map((food) => (
                <li
                    key={food.id}
                    className="flex justify-between items-center p-3"
                >
                    <span>
                        {food.nome} - {food.quantidade} {food.unidade_medida}
                    </span>
                    <button
                        onClick={() => onDeleteFood(food.id)}
                        className="text-red-500 hover:text-red-700"
                    >
                        Deletar
                    </button>
                </li>
            ))}
        </ul>
    );
}