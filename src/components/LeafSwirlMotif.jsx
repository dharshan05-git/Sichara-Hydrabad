/**
 * Subtle organic leaf-swirl growth motif (no enclosing circle).
 * Opens out once on load; respects prefers-reduced-motion via index.css.
 */
export default function LeafSwirlMotif({ className = '' }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 440 440"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full animate-leaf-swirl"
      >
        <path
          d="M220 220C216 142 268 82 346 72C338 148 288 206 220 220Z"
          fill="#138D40"
          fillOpacity="0.1"
          className="animate-leaf-petal"
          style={{ animationDelay: '60ms' }}
        />
        <path
          d="M220 220C294 196 364 226 394 294C320 310 250 284 220 220Z"
          fill="#79BA36"
          fillOpacity="0.14"
          className="animate-leaf-petal"
          style={{ animationDelay: '140ms' }}
        />
        <path
          d="M220 220C254 290 230 362 164 398C138 326 158 256 220 220Z"
          fill="#138D40"
          fillOpacity="0.09"
          className="animate-leaf-petal"
          style={{ animationDelay: '220ms' }}
        />
        <path
          d="M220 220C146 244 76 214 46 146C120 130 190 156 220 220Z"
          fill="#79BA36"
          fillOpacity="0.12"
          className="animate-leaf-petal"
          style={{ animationDelay: '300ms' }}
        />
      </svg>
    </div>
  );
}
