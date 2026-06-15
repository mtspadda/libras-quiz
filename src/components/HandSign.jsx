import React from 'react'

const C1 = '#C4B5FD'
const C2 = '#7C3AED'
const STROKE = '#4C1D95'
const SW = 2.5

const GradDefs = ({ id }) => (
  <defs>
    <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stopColor={C1} />
      <stop offset="100%" stopColor={C2} />
    </linearGradient>
  </defs>
)

/* ── shared shape helpers ── */
const R = (props) => <rect {...props} fill="url(#hg)" stroke={STROKE} strokeWidth={SW} strokeLinejoin="round" />
const E = (props) => <ellipse {...props} fill="url(#hg)" stroke={STROKE} strokeWidth={SW} />
const Palm = () => <R x="20" y="80" width="82" height="70" rx="14" />
const Wrist = () => <R x="36" y="146" width="50" height="30" rx="10" />

/* extended fingers */
const IndexUp  = () => <R x="24" y="18" width="16" height="72" rx="8" />
const MiddleUp = () => <R x="43" y="12" width="16" height="78" rx="8" />
const RingUp   = () => <R x="62" y="16" width="16" height="74" rx="8" />
const PinkyUp  = () => <R x="81" y="22" width="16" height="68" rx="8" />

/* knuckle bumps for fist */
const Knuckles = () => (
  <>
    <E cx="32" cy="78" rx="9" ry="6" />
    <E cx="51" cy="75" rx="9" ry="6" />
    <E cx="70" cy="76" rx="9" ry="6" />
    <E cx="89" cy="79" rx="8" ry="5" />
  </>
)

/* thumbs */
const ThumbSide      = () => <R x="3"  y="88" width="22" height="50" rx="11" />
const ThumbUp        = () => <R x="3"  y="30" width="22" height="55" rx="11" />
const ThumbFolded    = () => <R x="28" y="100" width="32" height="14" rx="7" />
const ThumbOverFist  = () => <R x="24" y="92"  width="38" height="13" rx="6" />
const ThumbLeft      = () => <R x="1"  y="84" width="22" height="16" rx="8" />

/* motion arrows */
const ArrowUpDown = ({ x = 118, color = STROKE }) => (
  <g stroke={color} strokeWidth="2.5" strokeLinecap="round" fill="none">
    <line x1={x} y1="55" x2={x} y2="30" />
    <polyline points={`${x - 7},40 ${x},30 ${x + 7},40`} />
    <line x1={x} y1="75" x2={x} y2="100" />
    <polyline points={`${x - 7},90 ${x},100 ${x + 7},90`} />
  </g>
)

const ArrowForward = ({ color = STROKE }) => (
  <g stroke={color} strokeWidth="2.5" strokeLinecap="round" fill="none">
    <line x1="110" y1="90" x2="130" y2="90" />
    <polyline points="122,82 130,90 122,98" />
  </g>
)

const RotateArrow = ({ color = STROKE }) => (
  <g stroke={color} strokeWidth="2.5" strokeLinecap="round" fill="none">
    <path d="M108,70 Q120,50 108,30" />
    <polyline points="102,38 108,30 116,36" />
    <path d="M108,90 Q96,110 108,130" />
    <polyline points="114,122 108,130 100,124" />
  </g>
)

/* ── individual sign contents (no outer <svg>) ── */

const SignA = () => (
  <>
    <Wrist />
    <Palm />
    <Knuckles />
    <ThumbSide />
  </>
)

const SignB = () => (
  <>
    <Wrist />
    <IndexUp /><MiddleUp /><RingUp /><PinkyUp />
    <Palm />
    <ThumbFolded />
  </>
)

const SignL = () => (
  <>
    <Wrist />
    <IndexUp />
    <Palm />
    <E cx="51" cy="75" rx="9" ry="6" />
    <E cx="70" cy="76" rx="9" ry="6" />
    <E cx="89" cy="79" rx="8" ry="5" />
    <ThumbLeft />
  </>
)

const SignS = () => (
  <>
    <Wrist />
    <Palm />
    <Knuckles />
    <ThumbOverFist />
  </>
)

const SignV = () => (
  <>
    <Wrist />
    {/* Index and middle spread apart */}
    <R x="22" y="18" width="16" height="72" rx="8" />
    <R x="45" y="12" width="16" height="78" rx="8" />
    <Palm />
    <E cx="70" cy="76" rx="9" ry="6" />
    <E cx="89" cy="79" rx="8" ry="5" />
    <ThumbFolded />
  </>
)

const Sign1 = () => (
  <>
    <Wrist />
    <IndexUp />
    <Palm />
    <E cx="51" cy="75" rx="9" ry="6" />
    <E cx="70" cy="76" rx="9" ry="6" />
    <E cx="89" cy="79" rx="8" ry="5" />
    <ThumbFolded />
  </>
)

const Sign2 = () => (
  <>
    <Wrist />
    <IndexUp />
    <R x="43" y="12" width="16" height="78" rx="8" />
    <Palm />
    <E cx="70" cy="76" rx="9" ry="6" />
    <E cx="89" cy="79" rx="8" ry="5" />
    <ThumbFolded />
  </>
)

const Sign3 = () => (
  <>
    <Wrist />
    <IndexUp /><MiddleUp /><RingUp />
    <Palm />
    <E cx="89" cy="79" rx="8" ry="5" />
    <ThumbFolded />
  </>
)

const Sign4 = () => (
  <>
    <Wrist />
    <IndexUp /><MiddleUp /><RingUp /><PinkyUp />
    <Palm />
    <ThumbFolded />
  </>
)

const Sign5 = () => (
  <>
    <Wrist />
    <IndexUp /><MiddleUp /><RingUp /><PinkyUp />
    <Palm />
    <ThumbUp />
  </>
)

const SignOI = () => (
  <>
    <Wrist />
    <IndexUp /><MiddleUp /><RingUp /><PinkyUp />
    <Palm />
    <ThumbUp />
    {/* motion lines suggesting wave */}
    <g stroke={STROKE} strokeWidth="1.5" strokeLinecap="round" opacity="0.5" fill="none">
      <path d="M10,40 Q5,50 10,60" />
      <path d="M5,38 Q0,50 5,62" />
    </g>
  </>
)

const SignBOM = () => (
  <>
    <Wrist />
    <Palm />
    <Knuckles />
    <ThumbUp />
  </>
)

const SignOBRIGADO = () => (
  <>
    <Wrist />
    <IndexUp /><MiddleUp /><RingUp /><PinkyUp />
    <Palm />
    <ThumbFolded />
    <ArrowForward />
  </>
)

const SignSIM = () => (
  <>
    <Wrist />
    <Palm />
    <Knuckles />
    <ThumbSide />
    <ArrowUpDown x={118} />
  </>
)

const SignNAO = () => (
  <>
    <Wrist />
    <IndexUp />
    <R x="43" y="12" width="16" height="78" rx="8" />
    <Palm />
    <E cx="70" cy="76" rx="9" ry="6" />
    <E cx="89" cy="79" rx="8" ry="5" />
    <ThumbFolded />
    <RotateArrow />
  </>
)

const SIGN_MAP = {
  A:        SignA,
  B:        SignB,
  L:        SignL,
  S:        SignS,
  V:        SignV,
  '1':      Sign1,
  '2':      Sign2,
  '3':      Sign3,
  '4':      Sign4,
  '5':      Sign5,
  OI:       SignOI,
  BOM:      SignBOM,
  OBRIGADO: SignOBRIGADO,
  SIM:      SignSIM,
  NÃO:      SignNAO,
}

export default function HandSign({ signId, size = 180 }) {
  const Component = SIGN_MAP[signId]
  if (!Component) return null

  return (
    <svg
      viewBox="0 0 140 185"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ width: size, height: 'auto', display: 'block' }}
      aria-label={`Sinal de LIBRAS para ${signId}`}
    >
      <GradDefs id="hg" />
      <Component />
    </svg>
  )
}
