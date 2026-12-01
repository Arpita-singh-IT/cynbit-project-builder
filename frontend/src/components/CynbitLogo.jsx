export default function CynbitLogo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2 select-none ${className}`}>
      <svg
        width="36"
        height="24"
        viewBox="0 0 64 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle
          cx="18"
          cy="20"
          r="14"
          stroke="#006067"
          strokeWidth="2.6"
        />
        <circle
          cx="46"
          cy="20"
          r="14"
          stroke="#006067"
          strokeWidth="2.6"
        />
        <path
          d="M27.5 10.5C30.5 14 33.5 26 36.5 29.5"
          stroke="#007b83"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
        <path
          d="M27.5 29.5C30.5 26 33.5 14 36.5 10.5"
          stroke="#12629d"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-headline font-extrabold tracking-tight text-lg text-on-surface">
        CYN<span className="text-primary">BIT</span>
      </span>
    </span>
  );
}
