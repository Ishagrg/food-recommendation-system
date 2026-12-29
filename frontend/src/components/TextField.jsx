export default function TextField({ label, hint, ...inputProps }) {
  return (
    <label className="block">
      <span className="font-medium">{label}</span>
      {hint && <span className="text-muted"> ({hint})</span>}
      <input
        required
        className="mt-2 block min-h-13 w-full rounded-2xl border border-[#8a8c86] bg-card px-4"
        {...inputProps}
      />
    </label>
  );
}
