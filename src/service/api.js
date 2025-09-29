export const API_BASE = "http://127.0.0.1:8000/api/alimentos";

export async function createFood(food) {
    const data= {
        nome:food.nome,
        quantidade:food.quantidade,
        unidade_medida:food.unidade_medida
    }
    try {
        const response = await fetch(API_BASE, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        if (!response.ok) throw new Error("Erro ao criar alimento");
        return response.json();
    } catch (error) {

    }
}


export async function deleteFood(id) {
    try {
        const response = await fetch(`${API_BASE}/${id}`, {
            method: "DELETE",
        });
        if (!response.ok) throw new Error("Erro ao deletar alimento");
        return response.json();
    } catch (error) {

    }
}


export async function generateRecipe() {
  const response = await fetch(`${API_BASE}/receita`, {
    method: "GET"
  });

  if (!response.ok) throw new Error("Erro ao gerar receita");

  const text = await response.text();

  // remove aspas extras se vier entre "..."
  const cleaned = text.startsWith('"') ? JSON.parse(text) : text;

  return cleaned;
}