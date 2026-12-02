"use client";

import { useEffect, useState } from "react";

export default function Relogio() {
  // A. Estados
  const [agora, setAgora] = useState<Date | null>(null);

  // F. Efeitos: atualiza a hora todos os segundos
  useEffect(() => {
    const intervalo = setInterval(() => setAgora(new Date()), 1000);
    return () => clearInterval(intervalo);
  }, []);

  // G. Renderização
  return <span>{agora ? agora.toLocaleTimeString("pt-PT") : "--:--:--"}</span>;
}
