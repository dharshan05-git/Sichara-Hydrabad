/**
 * Renders the exact user-supplied Sichara logo from /public/sichara-logo.png.
 * Never redrawn or recoloured: on dark surfaces, the untouched logo sits on a clean white surface.
 * Uses an overflow-trimmed container purely to remove excess blank outer canvas around the centered mark.
 */
export default function SicharaLogo({ variant = 'light', size = 'md', className = '' }) {
  const isDarkSurface = variant === 'dark';

  const dimensions =
    size === 'lg'
      ? { box: 'h-16 w-24', img: 'h-[148px] w-[148px] translate-y-[3px]' }
      : { box: 'h-12 w-[72px]', img: 'h-[112px] w-[112px] translate-y-[2px]' };

  const logoElement = (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden bg-white ${dimensions.box}`}
    >
      <img
        src="/sichara-logo.png"
        alt="Sichara"
        className={`max-w-none shrink-0 select-none object-contain ${dimensions.img}`}
      />
    </span>
  );

  if (isDarkSurface) {
    return (
      <span
        className={`inline-flex items-center rounded-xl bg-white px-3 py-1.5 shadow-sm ${className}`}
      >
        {logoElement}
      </span>
    );
  }

  return <span className={`inline-flex items-center ${className}`}>{logoElement}</span>;
}
