const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export async function selectAll<T>(table: string): Promise<T[]> {
  if (!isSupabaseConfigured) return [];
  const response = await fetch(`${supabaseUrl}/rest/v1/${table}?select=*`, {
    headers: { apikey: supabaseAnonKey!, Authorization: `Bearer ${supabaseAnonKey}` },
  });
  if (!response.ok) {
    console.warn(`Unable to load ${table}: ${response.status} ${response.statusText}`);
    return [];
  }
  return response.json() as Promise<T[]>;
}
