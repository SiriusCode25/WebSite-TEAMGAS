interface TeamgasLogoProps {
  tone?: 'light' | 'dark';
  className?: string;
}

export function TeamgasLogo({ tone = 'light', className = '' }: TeamgasLogoProps) {
  const teamColor = tone === 'light' ? 'text-white' : 'text-[#111315]';
  const innerDropColor = tone === 'light' ? '#FFFFFF' : '#111315';

  return (
    <span className={`inline-flex items-center gap-2 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="26"
        height="30"
        viewBox="0 0 36 42"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M19.8 1.5C19.8 1.5 3.5 16.9 3.5 26.8C3.5 34.4 9.7 40.5 17.6 40.5C25.5 40.5 31.8 34.4 31.8 26.8C31.8 21.3 28.4 16.1 24.4 11.4C24.4 11.4 25.5 17.2 21.8 20.6C21.8 20.6 24.2 11.2 19.8 1.5Z"
          fill="#F5A600"
        />
        <path
          d="M19.7 19.2C19.7 19.2 14.3 25.2 14.3 29.2C14.3 32.3 16.8 34.7 19.9 34.7C23 34.7 25.5 32.3 25.5 29.2C25.5 25.3 19.7 19.2 19.7 19.2Z"
          fill={innerDropColor}
        />
      </svg>
      <span className="font-[family-name:var(--font-display)] text-[1.2rem] tracking-[-0.03em] leading-none">
        <span className={`font-semibold ${teamColor}`}>team</span>
        <span className="font-bold text-[#F5A600]">GAS</span>
      </span>
    </span>
  );
}
