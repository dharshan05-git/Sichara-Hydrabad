/**
 * Renders the exact user-supplied Sichara logo from /public/sichara-logo.png.
 * Never redrawn or recoloured: on dark surfaces, the untouched logo sits on a clean white surface.
 * Uses an overflow-trimmed container purely to remove excess blank outer canvas around the centered mark.
 */
export default function SicharaLogo({ variant = 'light', size = 'md', className = '' }) {
  const isDarkSurface = variant === 'dark';

  const dimensions =
    size === 'lg'
      ? { box: 'h-20 w-28', img: 'h-[192px] w-[192px] translate-y-[4px]' }
      : { box: 'h-14 w-[96px] sm:h-16 sm:w-[112px]', img: 'h-[142px] w-[142px] sm:h-[164px] sm:w-[164px] translate-y-[3px]' };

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
