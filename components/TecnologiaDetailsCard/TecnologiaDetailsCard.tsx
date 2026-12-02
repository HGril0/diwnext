import Image from "next/image";
import Link from "next/link";
import { Tecnologia } from "@/types/Tecnologia";
import ContadorPersonalizado from "@/components/ContadorPersonalizado/ContadorPersonalizado";

interface TecnologiaDetailsCardProps {
  tecnologia: Tecnologia;
}

export default function TecnologiaDetailsCard({
  tecnologia,
}: TecnologiaDetailsCardProps) {
  return (
    <article className="flex flex-col items-center gap-3 bg-white rounded-xl p-6 shadow">
      <Image
        src={`/tecnologias/${tecnologia.image}`}
        alt={`Logótipo de ${tecnologia.title}`}
        width={128}
        height={128}
      />
      <h2 className="text-xl">{tecnologia.title}</h2>
      <p className="text-center">{tecnologia.description}</p>
      <p aria-label={`Rating ${tecnologia.rating} de 5`}>
        Rating: {"★".repeat(tecnologia.rating)}
        {"☆".repeat(5 - tecnologia.rating)}
      </p>
      <ContadorPersonalizado title={tecnologia.title} />
      <Link href="/tecnologias" className="underline">
        &larr; Voltar às tecnologias
      </Link>
    </article>
  );
}
