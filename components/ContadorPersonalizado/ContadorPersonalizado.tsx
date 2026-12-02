"use client";

import { useState } from "react";

interface ContadorPersonalizadoProps {
  title: string;
}

export default function ContadorPersonalizado({ title }: ContadorPersonalizadoProps) {
  // A. Estados
  const [likes, setLikes] = useState(0);

  // G. Renderização
  return (
    <button
      onClick={() => setLikes(likes + 1)}
      className="bg-blue-600 text-white rounded-full px-4 py-1 shadow hover:bg-blue-700"
      aria-label={`Gostar de ${title}. Likes: ${likes}`}
    >
      Gosto ({likes})
    </button>
  );
}
