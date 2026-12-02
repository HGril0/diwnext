export default function MagiaDoJSX() {
  // uma variável com texto (string) e outra com JSX
  const linguagem = "JavaScript";
  const destaque = <strong className="text-blue-700">a magia do JSX</strong>;

  return (
    <section className="flex flex-col gap-2">
      <h2>Bem-vindo ao React & Next.js</h2>
      <p>
        Aqui vês {destaque} em ação: misturamos HTML com {linguagem} no mesmo
        ficheiro e criamos componentes reutilizáveis.
      </p>
    </section>
  );
}
