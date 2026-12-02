// Rota da API no servidor Next.js (proxy para a API externa de piadas)
// URL desta rota: GET /api/piadas
export async function GET() {
  // Pedido (fetch) de dados à API externa
  const url = "https://jokes.pw.deisi.ulusofona.pt/api/jokes";
  const res = await fetch(url);
  const data = await res.json();

  // Envio dos dados em JSON para o frontend
  return Response.json(data, { status: 200 });
}
