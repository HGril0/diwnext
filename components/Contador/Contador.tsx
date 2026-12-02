"use client";

import { useState } from "react";

const MIN = 0;
const MAX = 10;

// 0 a 3 vermelho, 4 a 7 amarelo, 8 a 10 verde
function corDoValor(valor: number) {
  if (valor <= 3) return "bg-red-600 text-white";
  if (valor <= 7) return "bg-yellow-400 text-black";
  return "bg-green-600 text-white";
}

export default function Contador() {
  // A. Estados
  const [valor, setValor] = useState(0);
  const [historico, setHistorico] = useState([0]);

  // E. Handlers
  function alterar(novoValor: number) {
    // o contador nunca sai do intervalo [0 - 10]
    if (novoValor < MIN || novoValor > MAX) return;
    setValor(novoValor);
    setHistorico([...historico, novoValor]);
  }

  function limparHistorico() {
    setHistorico([valor]);
  }

  // G. Renderização
  return (
    <div className="flex flex-col items-center gap-4">
      <p className={`text-5xl font-bold rounded-xl px-8 py-4 ${corDoValor(valor)}`}>
        {valor}
      </p>

      <div className="flex gap-2">
        <button
          onClick={() => alterar(valor - 1)}
          disabled={valor <= MIN}
          className="bg-white rounded px-4 py-2 shadow disabled:opacity-40"
        >
          - Decrementar
        </button>
        <button onClick={() => alterar(MIN)} className="bg-white rounded px-4 py-2 shadow">
          Reset
        </button>
        <button
          onClick={() => alterar(valor + 1)}
          disabled={valor >= MAX}
          className="bg-white rounded px-4 py-2 shadow disabled:opacity-40"
        >
          + Incrementar
        </button>
      </div>

      <div className="w-full">
        <h2>Valores por onde passou</h2>
        <ul>
          {historico.map((numero, indice) => (
            <li key={indice}>{numero}</li>
          ))}
        </ul>
        <button onClick={limparHistorico} className="bg-white rounded px-3 py-1 shadow mt-3 text-sm">
          Limpar histórico
        </button>
      </div>
    </div>
  );
}
