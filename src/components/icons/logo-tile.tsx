type LogoTileProps = {
  size?: number;
};

export function LogoTile({ size = 40 }: LogoTileProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      focusable="false"
    >
      <rect width="40" height="40" rx="10" fill="#FF5722" />
      <path
        d="M20 29L27 26V13H30V29H20Z"
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#000000"
      />
      <path
        d="M20 29H10V13H13V26L20 29Z"
        strokeWidth="1.5"
        strokeMiterlimit="10"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#000000"
      />
      <path
        d="M27 26L20 29V13L27 10V26Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#000000"
      />
      <path
        d="M13 26L20 29V13L13 10V26Z"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        stroke="#000000"
      />
    </svg>
  );
}
