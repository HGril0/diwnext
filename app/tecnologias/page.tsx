import tecnologias from "@/app/data/tecnologias.json";
import TecnologiaCard from "@/components/TecnologiaCard/TecnologiaCard";

export default function TecnologiasPage() {
  return (
    <section>
      <h2>Tecnologias Exploradas</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
        {tecnologias.map((tecnologia) => (
          <TecnologiaCard key={tecnologia.id} tecnologia={tecnologia} />
        ))}
      </div>
    </section>
  );
}
