import Image from "next/image";
import Link from "next/link";
import { Tecnologia } from "@/types/Tecnologia";
import ContadorPersonalizado from "@/components/ContadorPersonalizado/ContadorPersonalizado";

interface TecnologiaCardProps {
  tecnologia: Tecnologia;
}

export default function TecnologiaCard({ tecnologia }: TecnologiaCardProps) {
  return (
    <article className="flex flex-col items-center gap-2 bg-white rounded-xl p-4 shadow">
      <Image
        src={`/tecnologias/${tecnologia.image}`}
        alt={`Logótipo de ${tecnologia.title}`}
        width={64}
        height={64}
      />
      <h2>{tecnologia.title}</h2>
      <p className="text-center text-sm">{tecnologia.description}</p>
      <p aria-label={`Rating ${tecnologia.rating} de 5`}>
        {"★".repeat(tecnologia.rating)}
        {"☆".repeat(5 - tecnologia.rating)}
      </p>
      <ContadorPersonalizado title={tecnologia.title} />
      <Link href={`/tecnologias/${tecnologia.id}`} className="underline">
        Ver detalhes
      </Link>
    </article>
  );
}
