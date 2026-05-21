interface ProgressBarProps {
  value: number
  showLabel?: boolean
}

export function ProgressBar({ value, showLabel = true }: ProgressBarProps) {
  const progress = Math.min(100, Math.max(0, value || 0))
  
  return (
    <div className="min-w-[100px]">
      {showLabel && (
        <div className="mb-0.5 text-[11px] text-text2">{progress}%</div>
      )}
      <div className="h-1.5 overflow-hidden rounded bg-[rgba(26,111,212,0.1)]">
        <div
          className="h-full rounded bg-blue transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  )
}
