// A gold rule with a Gulf eight-point star, in the same gold as the edge of the glass cards.
export const SilkDivider = () => (
  <svg
    viewBox="0 0 320 40"
    aria-hidden="true"
    className="silk-divider mx-auto block w-[min(320px,82vw)] md:w-[460px]"
    fill="none"
  >
    <defs>
      <linearGradient id="silk-divider-gold" gradientUnits="userSpaceOnUse" x1="140" y1="0" x2="180" y2="40">
        <stop stopColor="#c99f6c" />
        <stop offset="0.45" stopColor="#8f633b" />
        <stop offset="0.6" stopColor="#d9b482" />
        <stop offset="1" stopColor="#94683f" />
      </linearGradient>
      <linearGradient id="silk-divider-rule" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="320" y2="0">
        <stop stopColor="#9c6f45" stopOpacity="0" />
        <stop offset="0.3" stopColor="#9c6f45" />
        <stop offset="0.7" stopColor="#9c6f45" />
        <stop offset="1" stopColor="#9c6f45" stopOpacity="0" />
      </linearGradient>
    </defs>
    <path d="M0 19.4H124V20.6H0ZM196 19.4H320V20.6H196Z" fill="url(#silk-divider-rule)" />
    <path d="M131 16 135 20 131 24 127 20ZM189 16 193 20 189 24 185 20Z" fill="url(#silk-divider-gold)" />
    <path d="M160.0 3.0L165.0 8.0L172.0 8.0L172.0 15.0L177.0 20.0L172.0 25.0L172.0 32.0L165.0 32.0L160.0 37.0L155.0 32.0L148.0 32.0L148.0 25.0L143.0 20.0L148.0 15.0L148.0 8.0L155.0 8.0Z" stroke="url(#silk-divider-gold)" strokeWidth="1.5" />
    <path d="M160.0 11.5L162.5 14.0L166.0 14.0L166.0 17.5L168.5 20.0L166.0 22.5L166.0 26.0L162.5 26.0L160.0 28.5L157.5 26.0L154.0 26.0L154.0 22.5L151.5 20.0L154.0 17.5L154.0 14.0L157.5 14.0Z" fill="url(#silk-divider-gold)" />
  </svg>
);
