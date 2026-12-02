import Link from "next/link";

export default function Header() {
  return (
    <header className="flex flex-col items-center gap-2">
      <h1>React & Next.js</h1>
      <nav className="flex flex-wrap justify-center gap-4">
        <Link href="/" className="underline">Início</Link>
        <Link href="/sobre" className="underline">Sobre</Link>
        <Link href="/caracteristicas" className="underline">Características</Link>
        <Link href="/tecnologias" className="underline">Tecnologias</Link>
        <Link href="/contador" className="underline">Contador</Link>
        <Link href="/input" className="underline">Input</Link>
        <Link href="/piadas" className="underline">Piadas</Link>
      </nav>
    </header>
  );
}
