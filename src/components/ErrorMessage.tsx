type Props = {
  message: string
}

export function ErrorMessage({ message }: Props) {
  return (
    <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-5">
      <p className="text-sm font-medium text-red-200">Something went wrong</p>
      <p className="mt-1 text-sm text-red-100/90">{message}</p>
      <p className="mt-3 text-xs text-red-100/70">
        Please try again in a moment.
      </p>
    </div>
  )
}

