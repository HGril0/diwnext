"use client";

import { useEffect, useState } from "react";

export default function Relogio() {
  //
  // A. Gestão de Estados
  //
  const [agora, setAgora] = useState<Date | null>(null);

  //
  // F. Efeitos
  //
  useEffect(() => {
    const atualizar = () => setAgora(new Date());

    // mostra a hora logo (sem esperar 1 segundo) e depois atualiza todos os segundos
    const inicio = setTimeout(atualizar, 0);
    const intervalo = setInterval(atualizar, 1000);

    // quando o componente desaparece, limpamos os temporizadores
    return () => {
      clearTimeout(inicio);
      clearInterval(intervalo);
    };
  }, []);

  //
  // G. Renderização
  //
  return <span>{agora ? agora.toLocaleTimeString("pt-PT") : "--:--:--"}</span>;
}
