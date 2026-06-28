declare module "next/cache" { export function revalidatePath(path: string): void; }
declare module "@supabase/supabase-js" { export function createClient(...args: unknown[]): any; }
declare module "react" { export type ReactNode = unknown; }
declare module "node:assert/strict" { const assert: { match(actual: string, expected: RegExp): void; equal(actual: unknown, expected: unknown): void }; export default assert; }
declare const process: { env: Record<string, string | undefined> };
declare namespace JSX { interface IntrinsicElements { [elemName: string]: any } }
