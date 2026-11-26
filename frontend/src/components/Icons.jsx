export function ITLogoMark({ color = '#FFFFFF', outlineColor = '#FFFFFF', size = 48 }) {
  return (
    <svg
      width={size}
      height={size * 1.05}
      viewBox="0 0 100 105"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect
        x="6"
        y="6"
        width="74"
        height="74"
        rx="8"
        stroke={outlineColor}
        strokeWidth="3.5"
        strokeOpacity="0.4"
      />
      <path
        d="M14 48V18C14 14.6863 16.6863 12 20 12H50"
        stroke={color}
        strokeWidth="7"
        strokeLinecap="round"
      />
      <rect x="28" y="25" width="64" height="14" rx="4" fill={color} />
      <rect x="28" y="47" width="16" height="48" rx="4" fill={color} />
      <rect x="54" y="41" width="16" height="54" rx="4" fill={color} />
    </svg>
  );
}

export function MailIcon({ size = 22, color = '#FFFFFF' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2" y="4" width="20" height="16" rx="2.5" stroke={color} strokeWidth="2" />
      <path d="M3 6.5L12 13L21 6.5" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function LockIcon({ size = 22, color = '#FFFFFF' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="4" y="10" width="16" height="11" rx="2.5" stroke={color} strokeWidth="2" />
      <path d="M8 10V7C8 4.79086 9.79086 3 12 3C14.2091 3 16 4.79086 16 7V10" stroke={color} strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="15.5" r="1.5" fill={color} />
    </svg>
  );
}

export function PersonIcon({ size = 22, color = '#FFFFFF' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="7.5" r="4" stroke={color} strokeWidth="2" />
      <path d="M4.5 20.5C4.5 16.9101 7.85786 14 12 14C16.1421 14 19.5 16.9101 19.5 20.5" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function PhoneIcon({ size = 22, color = '#FFFFFF' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5.5 4H9L11 9L8.5 10.5C9.6 12.8 11.2 14.4 13.5 15.5L15 13L20 15V18.5C20 19.6 19.1 20.5 18 20.5C10.5 20 4 13.5 3.5 6C3.5 4.9 4.4 4 5.5 4Z"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SearchIcon({ size = 24, color = '#3F3F3F' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="7" stroke={color} strokeWidth="2.4" />
      <path d="M20 20L16.2 16.2" stroke={color} strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function FilterIcon({ size = 26, color = '#FFFFFF' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3 5H21L14.5 12.5V19L9.5 21V12.5L3 5Z"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PlayIcon({ size = 54 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <circle cx="32" cy="32" r="29" fill="rgba(35, 31, 32, 0.72)" stroke="#FFFFFF" strokeWidth="3" />
      <path d="M26 20L46 32L26 44V20Z" fill="#FFFFFF" />
    </svg>
  );
}

export function HeartIcon({ size = 24, filled = false }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 20.5C12 20.5 3.5 15.2 3.5 9.1C3.5 6.4 5.6 4.3 8.2 4.3C9.9 4.3 11.4 5.2 12 6.6C12.6 5.2 14.1 4.3 15.8 4.3C18.4 4.3 20.5 6.4 20.5 9.1C20.5 15.2 12 20.5 12 20.5Z"
        fill={filled ? '#F33030' : 'none'}
        stroke={filled ? '#F33030' : '#FFFFFF'}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function CameraIcon({ size = 44, color = '#322E33' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 8.5C4 7.4 4.9 6.5 6 6.5H8L9.5 4.5H14.5L16 6.5H18C19.1 6.5 20 7.4 20 8.5V17.5C20 18.6 19.1 19.5 18 19.5H6C4.9 19.5 4 18.6 4 17.5V8.5Z"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="13" r="3.5" stroke={color} strokeWidth="2" />
    </svg>
  );
}

export function UploadIcon({ size = 24, color = '#FFFFFF' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 16V4M12 4L7.5 8.5M12 4L16.5 8.5" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 17V19C4 19.6 4.4 20 5 20H19C19.6 20 20 19.6 20 19V17" stroke={color} strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function DotsVerticalIcon({ size = 22, color = '#D9D9D9' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="5.5" r="2.2" fill={color} />
      <circle cx="12" cy="12" r="2.2" fill={color} />
      <circle cx="12" cy="18.5" r="2.2" fill={color} />
    </svg>
  );
}

export function CloseIcon({ size = 28, color = '#FFFFFF' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 5L19 19M19 5L5 19" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
    </svg>
  );
}

export function MenuIcon({ size = 28, color = '#FFFFFF' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M3 6H21M3 12H21M3 18H21" stroke={color} strokeWidth="2.6" strokeLinecap="round" />
    </svg>
  );
}

export function InstagramIcon({ size = 34, color = '#2B4ED6' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" stroke={color} strokeWidth="2.2" />
      <circle cx="12" cy="12" r="4.2" stroke={color} strokeWidth="2.2" />
      <circle cx="17.5" cy="6.5" r="1.2" fill={color} />
    </svg>
  );
}

export function FacebookIcon({ size = 34, color = '#2B4ED6' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill={color} />
      <path
        d="M13.5 21.8V13.3H16.2L16.6 10.1H13.5V8.1C13.5 7.2 13.8 6.5 15.1 6.5H16.7V3.7C16.4 3.6 15.4 3.5 14.2 3.5C11.7 3.5 10.1 5 10.1 7.8V10.1H7.5V13.3H10.1V21.8"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function YouTubeIcon({ size = 38, color = '#2B4ED6' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 28 24" fill="none" aria-hidden="true">
      <rect x="1.5" y="3" width="25" height="18" rx="5" stroke={color} strokeWidth="2.4" fill="#FFFFFF" />
      <path d="M11.5 8.2L18.5 12L11.5 15.8V8.2Z" fill={color} />
    </svg>
  );
}

export function TikTokIcon({ size = 34, color = '#2B4ED6' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M15.2 3V14.3C15.2 16.5 13.4 18.3 11.2 18.3C9 18.3 7.2 16.5 7.2 14.3C7.2 12.1 9 10.3 11.2 10.3C11.7 10.3 12.1 10.4 12.5 10.5V7.7C12.1 7.6 11.6 7.5 11.2 7.5C7.4 7.5 4.4 10.6 4.4 14.3C4.4 18.1 7.4 21.1 11.2 21.1C15 21.1 18 18.1 18 14.3V8.4C19.3 9.3 20.8 9.8 22.4 9.8V7C20 7 18 5.2 18 3H15.2Z"
        fill={color}
      />
    </svg>
  );
}
