"use client";

import { useEffect, useState } from "react";
import useSWR from "swr";
import { Joke } from "@/types/Joke";

// Tipos de piadas para os botões
const tipos = ["todos", "general", "knock-knock", "programming", "dad"];

const fetcher = (url: string) => {
  return fetch(url).then((res) => {
    if (!res.ok) throw new Error("Erro ao obter dados");
    return res.json();
  });
};

export default function JokesPage() {
  // A. Estados
  const [tipo, setTipo] = useState("todos");
  const [jokesFiltradas, setJokesFiltradas] = useState<Joke[]>([]);

  // B. Fetch de dados (a nossa rota /api/piadas, que chama a API externa)
  const { data: jokes, error, isLoading } = useSWR<Joke[]>("/api/piadas", fetcher);

  // F. Efeitos: filtra as piadas quando o tipo muda ou chegam piadas novas
  useEffect(() => {
    if (!jokes) return;
    if (tipo === "todos") {
      // (o ESLint avisa aqui, mas é o padrão ensinado na aula: useEffect + setState)
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setJokesFiltradas(jokes);
    } else {
      setJokesFiltradas(jokes.filter((joke) => joke.type === tipo));
    }
  }, [tipo, jokes]);

  // G. Renderização
  if (error) return <p>Erro ao carregar as piadas</p>;
  if (isLoading) return <p>A carregar...</p>;
  if (!jokes) return <p>Não há dados</p>;

  return (
    <>
      <h2>Piadas</h2>

      <div>
        {tipos.map((t) => (
          <button
            key={t}
            onClick={() => setTipo(t)}
            className={tipo === t ? "bg-purple-500 text-white p-2 m-1 rounded" : "bg-gray-200 text-black p-2 m-1 rounded"}
          >
            {t}
          </button>
        ))}
      </div>

      {jokesFiltradas.length === 0 && <p>Não há piadas deste tipo</p>}

      {jokesFiltradas.map((joke) => (
        <article key={joke.id} className="border p-2 m-2 rounded">
          <p className="whitespace-pre-line">{joke.setup}</p>
          <p><strong>{joke.punchline}</strong></p>
        </article>
      ))}
    </>
  );
}
