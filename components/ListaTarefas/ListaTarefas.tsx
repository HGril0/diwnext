"use client";

import { useState } from "react";

interface Tarefa {
  id: number;
  texto: string;
}

export default function ListaTarefas() {
  //
  // A. Gestão de Estados
  //
  const [tarefas, setTarefas] = useState<Tarefa[]>([]);
  const [novaTarefa, setNovaTarefa] = useState("");
  const [idEmEdicao, setIdEmEdicao] = useState<number | null>(null);
  const [textoEdicao, setTextoEdicao] = useState("");

  //
  // E. Handlers (interação do utilizador)
  //
  function adicionar() {
    const texto = novaTarefa.trim();
    if (texto === "") return;

    setTarefas((anterior) => [...anterior, { id: Date.now(), texto }]);
    setNovaTarefa("");
  }

  function apagar(id: number) {
    setTarefas((anterior) => anterior.filter((tarefa) => tarefa.id !== id));
    if (idEmEdicao === id) setIdEmEdicao(null);
  }

  function comecarEdicao(tarefa: Tarefa) {
    setIdEmEdicao(tarefa.id);
    setTextoEdicao(tarefa.texto);
  }

  function guardarEdicao() {
    const texto = textoEdicao.trim();
    if (texto === "") return;

    setTarefas((anterior) =>
      anterior.map((tarefa) =>
        tarefa.id === idEmEdicao ? { ...tarefa, texto } : tarefa
      )
    );
    setIdEmEdicao(null);
  }

  //
  // G. Renderização
  //
  return (
    <div>
      <h2>Lista de tarefas</h2>

      <form
        onSubmit={(evento) => {
          evento.preventDefault();
          adicionar();
        }}
        className="flex gap-2 mt-2"
      >
        <input
          type="text"
          value={novaTarefa}
          onChange={(evento) => setNovaTarefa(evento.target.value)}
          placeholder="Nova tarefa..."
          aria-label="Nova tarefa"
          className="flex-1 rounded border bg-white px-3 py-2"
        />
        <button type="submit" className="bg-white rounded px-4 py-2 shadow">
          Inserir
        </button>
      </form>

      {tarefas.length === 0 ? (
        <p>Ainda não há tarefas.</p>
      ) : (
        <ul>
          {tarefas.map((tarefa) => (
            <li key={tarefa.id} className="flex items-center gap-2">
              {idEmEdicao === tarefa.id ? (
                <>
                  <input
                    type="text"
                    value={textoEdicao}
                    onChange={(evento) => setTextoEdicao(evento.target.value)}
                    aria-label="Editar tarefa"
                    className="flex-1 rounded border bg-white px-2 py-1"
                  />
                  <button
                    onClick={guardarEdicao}
                    className="bg-white rounded px-3 py-1 shadow text-sm"
                  >
                    Guardar
                  </button>
                  <button
                    onClick={() => setIdEmEdicao(null)}
                    className="bg-white rounded px-3 py-1 shadow text-sm"
                  >
                    Cancelar
                  </button>
                </>
              ) : (
                <>
                  <span className="flex-1">{tarefa.texto}</span>
                  <button
                    onClick={() => comecarEdicao(tarefa)}
                    className="bg-white rounded px-3 py-1 shadow text-sm"
                  >
                    Editar
                  </button>
                  <button
                    onClick={() => apagar(tarefa.id)}
                    className="bg-white rounded px-3 py-1 shadow text-sm"
                  >
                    Apagar
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
