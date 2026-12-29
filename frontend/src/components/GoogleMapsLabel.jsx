// Google asks for this exact text next to its data: not translated, not wrapped,
// 12 to 16 pixels, and in this grey.
export default function GoogleMapsLabel() {
  return (
    <p className="text-sm text-[#5e5e5e]">
      Data from{' '}
      <span translate="no" className="font-[Roboto,sans-serif] font-normal whitespace-nowrap">
        Google Maps
      </span>
    </p>
  );
}
