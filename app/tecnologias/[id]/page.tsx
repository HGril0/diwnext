"use client";

import { useParams } from "next/navigation";
import tecnologias from "@/app/data/tecnologias.json";
import TecnologiaDetailsCard from "@/components/TecnologiaDetailsCard/TecnologiaDetailsCard";

export default function TecnologiaPage() {
  // B. O id vem do endereço (/tecnologias/html)
  const { id } = useParams();
  const tecnologia = tecnologias.find((t) => t.id === id);

  // G. Renderização
  if (!tecnologia) {
    return <p>Tecnologia não encontrada.</p>;
  }

  return <TecnologiaDetailsCard tecnologia={tecnologia} />;
}
