"use client";

import { useState } from "react";
import tecnologias from "@/app/data/tecnologias.json";
import ListaTarefas from "@/components/ListaTarefas/ListaTarefas";

export default function InputPage() {
  //
  // A. Gestão de Estados
  //
  const [texto, setTexto] = useState("");
  const [tecnologia, setTecnologia] = useState("");

  //
  // G. Renderização
  //
  return (
    <section className="flex flex-col gap-6">
      <h2>Input</h2>

      <div>
        <label htmlFor="texto">Escreve qualquer coisa:</label>
        <input
          id="texto"
          type="text"
          value={texto}
          onChange={(evento) => setTexto(evento.target.value)}
          placeholder="Escreve aqui..."
          className="block w-full rounded border bg-white px-3 py-2 mt-1"
        />
        <p>Texto digitado: {texto}</p>
      </div>

      <div>
        <label htmlFor="tecnologia">Escolhe uma tecnologia:</label>
        <select
          id="tecnologia"
          value={tecnologia}
          onChange={(evento) => setTecnologia(evento.target.value)}
          className="block w-full rounded border bg-white px-3 py-2 mt-1"
        >
          <option value="">-- Escolhe uma opção --</option>
          {tecnologias.map((t) => (
            <option key={t.id} value={t.title}>
              {t.title}
            </option>
          ))}
        </select>
        {tecnologia !== "" && <p>Escolheste: {tecnologia}</p>}
      </div>

      <ListaTarefas />
    </section>
  );
}
