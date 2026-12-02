"use client";

import { useState } from "react";
import useSWR from "swr";
import { Joke } from "@/types/Joke";

// Tipos de piadas para os botões
const tipos = ["todos", "general", "knock-knock", "programming", "dad"];

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function PiadasPage() {
  // A. Estados
  const [tipo, setTipo] = useState("todos");

  // B. Pedido de dados à nossa API
  const { data, error, isLoading } = useSWR<Joke[]>("/api/piadas", fetcher);

  // C. Processamento: só as piadas do tipo escolhido
  const jokesFiltradas = data
    ? tipo === "todos"
      ? data
      : data.filter((joke) => joke.type === tipo)
    : [];

  // G. Renderização
  if (error) return <p>Erro ao obter as piadas.</p>;
  if (isLoading) return <p>A carregar...</p>;

  return (
    <section>
      <h2>Piadas</h2>

      <div className="flex flex-wrap gap-2 my-3">
        {tipos.map((t) => (
          <button
            key={t}
            onClick={() => setTipo(t)}
            className="bg-white rounded px-3 py-1 shadow text-sm"
          >
            {t}
          </button>
        ))}
      </div>

      {jokesFiltradas.map((joke) => (
        <article key={joke.id} className="bg-white rounded-xl p-3 shadow mb-2">
          <p className="whitespace-pre-line">{joke.setup}</p>
          <strong>{joke.punchline}</strong>
        </article>
      ))}
    </section>
  );
}
