import {supabase} from "@/lib/supabase";

// Reads one row, so a scheduled job can open this page to keep the free
// Supabase database active and to notice when it stops answering.
export const dynamic = "force-dynamic";

export async function GET() {
  const {error} = await supabase.from("requests").select("id").limit(1);
  if (error) console.error(error);
  return Response.json(
    {database: error ? "unreachable" : "connected"},
    {status: error ? 503 : 200}
  );
}
