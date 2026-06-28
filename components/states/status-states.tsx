export function LoadingState({ label = "Loading workspace" }: { label?: string }) {
  return <div className="animate-pulse rounded-xl border bg-white p-6 text-sm text-slate-500">{label}...</div>;
}

export function ErrorState({ message }: { message: string }) {
  return <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">{message}</div>;
}
