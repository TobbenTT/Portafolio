// Lo consulta el healthcheck del contenedor y el monitoreo de la VPS.
export const dynamic = "force-dynamic";

export function GET() {
  return Response.json({ ok: true }, { headers: { "Cache-Control": "no-store" } });
}
