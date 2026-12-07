export default function RangeSlider({
  ariaLabel,
  min,
  max,
  step,
  value,
  onChange,
  minLabel,
  maxLabel,
}) {
  return (
    <>
      <input
        type="range"
        aria-label={ariaLabel}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-slate-200 accent-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-slate-900"
      />
      <div className="mt-1 flex justify-between text-xs tabular-nums text-slate-400">
        <span>{minLabel}</span>
        <span>{maxLabel}</span>
      </div>
    </>
  );
}
