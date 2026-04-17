type Props = {
  label?: string
}

export function Loader({ label }: Props) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/40 px-4 py-10 text-center">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-zinc-700 border-t-violet-400" />
      <p className="text-sm text-zinc-300">{label ?? 'Loading…'}</p>
    </div>
  )
}

