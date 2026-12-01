export function RepForgeMark({
  inverted = false,
  showTagline = false,
}: {
  inverted?: boolean;
  showTagline?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        className={`inline-flex h-9 w-9 items-center justify-center rounded-lg border ${
          inverted
            ? "border-[#C9F36A]/40 bg-[#C9F36A] text-[#1B2118]"
            : "border-[#1B2118]/15 bg-[#1B2118] text-[#C9F36A]"
        }`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none">
          <path
            d="M5 4h8.5a4.5 4.5 0 0 1 0 9H9v7H5V4Zm4 3.5v2h4.2a1 1 0 1 0 0-2H9Zm4.4 6.5 5.1 6h-4.4l-4.6-6h3.9Z"
            fill="currentColor"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-xl font-extrabold tracking-tight uppercase ${
            inverted ? "text-[#F5F5F0]" : "text-[#1B2118]"
          }`}
        >
          RepForge
        </span>
        {showTagline && (
          <span
            className={`text-[11px] font-medium tracking-wider uppercase ${
              inverted ? "text-[#DCE6EB]/80" : "text-[#4A5445]"
            }`}
          >
            Train with intention.
          </span>
        )}
      </span>
    </span>
  );
}
