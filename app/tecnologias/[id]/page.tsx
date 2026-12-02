import { notFound } from "next/navigation";
import tecnologias from "@/app/data/tecnologias.json";
import TecnologiaDetailsCard from "@/components/TecnologiaDetailsCard/TecnologiaDetailsCard";

// diz ao Next quais são os ids possíveis, para gerar as páginas já no build
export function generateStaticParams() {
  return tecnologias.map((tecnologia) => ({ id: tecnologia.id }));
}

export default async function TecnologiaPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const tecnologia = tecnologias.find((t) => t.id === id);

  if (!tecnologia) {
    notFound();
  }

  return <TecnologiaDetailsCard tecnologia={tecnologia} />;
}
