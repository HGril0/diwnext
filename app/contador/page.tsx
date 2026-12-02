import Contador from "@/components/Contador/Contador";

export default function ContadorPage() {
  return (
    <section>
      <h2>Contador</h2>
      <p>Valores entre 0 e 10. O estado fica guardado no localStorage.</p>
      <Contador />
    </section>
  );
}
