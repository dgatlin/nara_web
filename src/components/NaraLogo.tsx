type NaraLogoProps = {
  className?: string;
};

export default function NaraLogo({ className = "" }: NaraLogoProps) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <svg
        width="30"
        height="20"
        viewBox="0 0 36 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="naraGrad" x1="0" y1="0" x2="36" y2="24" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6C3FD4" />
            <stop offset="1" stopColor="#4A90D9" />
          </linearGradient>
        </defs>
        <path
          d="M17.8 12C17.8 12 12.4 4 7.6 4C3.4 4 0 7.5 0 11.7C0 15.9 3.4 19.4 7.6 19.4C12.5 19.4 17.8 12 17.8 12Z"
          fill="url(#naraGrad)"
          opacity="0.95"
        />
        <path
          d="M18.2 12C18.2 12 23.5 4 28.4 4C32.6 4 36 7.5 36 11.7C36 15.9 32.6 19.4 28.4 19.4C23.6 19.4 18.2 12 18.2 12Z"
          fill="url(#naraGrad)"
          opacity="0.95"
        />
      </svg>
      <span className="text-[26px] font-black tracking-tight text-[#1e2447]">
        NARA<span className="gradient-text">+</span>
      </span>
    </div>
  );
}
