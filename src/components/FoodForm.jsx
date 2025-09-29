import { useState } from "react";
export function FoodForm({ onAddFood }) {
    const [nome, setNome] = useState("");
    const [quantidade, setQuantidade] = useState("");
    const [unidade, setUnidade] = useState("");
    const handleSubmit = (e) => {
        e.preventDefault();
        if (!nome || !quantidade || !unidade) return;
        onAddFood({ nome, quantidade, unidade_medida: unidade });
        setNome("");
        setQuantidade("");
        setUnidade("");
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white shadow p-4 rounded-lg flex gap-3 items-end" >
            <div className="flex-1">
                <label className="block text-sm font-medium">Nome</label>
                <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} className="w-full border rounded p-2" />
            </div>
            <div>
                <label className="block text-sm font-medium">Quantidade</label>
                <input type="number" value={quantidade} onChange={(e) => setQuantidade(e.target.value)} className="w-24 border rounded p-2" />
            </div> <div> <label className="block text-sm font-medium">Unidade</label>
                <input type="text" value={unidade} onChange={(e) => setUnidade(e.target.value)} className="w-24 border rounded p-2" />
            </div>
            <button type="submit" className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded" > Adicionar </button>
        </form>
    );
}