"use client";

import { useLocalStorage } from "@/hooks/useLocalStorage";

interface ContadorPersonalizadoProps {
  title: string;
}

export default function ContadorPersonalizado({
  title,
}: ContadorPersonalizadoProps) {
  // cada title tem a sua própria chave no localStorage
  const [likes, setLikes] = useLocalStorage<number>(`likes-${title}`, 0);

  return (
    <button
      onClick={() => setLikes((anterior) => anterior + 1)}
      className="bg-blue-600 text-white rounded-full px-4 py-1 shadow hover:bg-blue-700"
      aria-label={`Gostar de ${title}. Likes: ${likes}`}
    >
      Gosto ({likes})
    </button>
  );
}
