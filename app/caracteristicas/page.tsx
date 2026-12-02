"use client";

const caracteristicas = [
  "JSX, sintaxe que mistura HTML e JS.",
  "Componentes, funções que retornam JSX.",
  "Componentes Reutilizáveis e Modulares.",
  "Roteamento Automático e APIs.",
  "Hooks: useState, useEffect e useSWR.",
  "Renderização Rápida e SEO Friendly.",
  "TypeScript Seguro e Escalável.",
  "Comunidade Ativa e Popularidade.",
];

export default function CaracteristicasPage() {
  //
  // E. Handlers (interação do utilizador)
  //
  function aoClicar(texto: string) {
    alert(`Clicaste em: ${texto}`);
  }

  //
  // G. Renderização
  //
  return (
    <section>
      <h2>Características do React e Next.js</h2>
      <ul>
        {caracteristicas.map((texto) => (
          <li
            key={texto}
            onClick={() => aoClicar(texto)}
            className="cursor-pointer hover:underline"
          >
            {texto}
          </li>
        ))}
      </ul>
    </section>
  );
}
