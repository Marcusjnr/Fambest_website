import { frondLeaves } from "./frond";
import { logo } from "@/lib/logo-paths";

// A keg wearing the FamBest label. The size only shows once the customer has typed one.
export function Keg({ className, size }: { className?: string; size?: string }) {
  return (
    <svg viewBox="0 0 220 290" className={className} aria-hidden="true">
      {/* cap */}
      <rect x="34" y="6" width="46" height="26" rx="6" fill="#ff720e" />
      <rect x="40" y="28" width="34" height="14" fill="#e9c75c" />
      {/* body with the moulded handle cut through */}
      <path
        fillRule="evenodd"
        fill="#ffe282"
        d="M34 38H84C92 38 96 30 106 30H178C200 30 212 42 212 62V262C212 278 202 286 188 286H32C18 286 8 278 8 262V66C8 48 18 38 34 38ZM112 50C105 50 101 54 101 60S105 71 112 71H172C179 71 184 66 184 60S179 50 172 50Z"
      />
      <path fill="#f3d069" d="M188 31C204 34 212 45 212 62V262C212 278 202 286 188 286H176C190 284 196 276 196 262V64C196 48 192 36 188 31Z" />
      <path d="M22 84H198" stroke="#e9c75c" strokeWidth="3" strokeLinecap="round" />
      <path d="M22 272H198" stroke="#e9c75c" strokeWidth="3" strokeLinecap="round" />
      {/* label */}
      <rect x="8" y="98" width="204" height="160" fill="#018420" />
      <rect x="196" y="98" width="16" height="160" fill="#01400f" opacity=".28" />
      <svg x="8" y="98" width="204" height="160" viewBox="0 0 204 160" fill="#d9de7a" opacity=".34">
        <path transform="translate(-52 30) rotate(-14) scale(.38)" d={frondLeaves} />
        <path transform="translate(-8 92) rotate(22) scale(.3)" d={frondLeaves} />
        <path transform="translate(256 30) scale(-1 1) rotate(-14) scale(.38)" d={frondLeaves} />
        <path transform="translate(212 92) scale(-1 1) rotate(22) scale(.3)" d={frondLeaves} />
      </svg>
      <svg x="86" y="103" width="48" height="48" viewBox={`0 0 ${logo.mark.w} ${logo.mark.h}`}>
        <path d={logo.mark.d} fill="#fff" />
      </svg>
      <g textAnchor="middle" fontFamily="var(--font-display)" fontWeight="700">
        <text x="110" y={size ? 183 : 202} fontSize={size ? 33 : 36} fill="#ffe282">
          Palm Oil
        </text>
        {size && (
          <>
            <rect x="74" y="196" width="72" height="42" rx="21" fill="#fff" />
            <text x="110" y="226" fontSize="25" fill="#01400f">
              {size}
            </text>
          </>
        )}
      </g>
    </svg>
  );
}
