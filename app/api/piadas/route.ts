
export async function GET() {
  const url = "https://jokes.pw.deisi.ulusofona.pt/api/jokes";
  const res = await fetch(url);
  const data = await res.json();

  return Response.json(data, { status: 200 });
}
