import Box from '@mui/material/Box';
import { BRAND_MARK_VIEWBOX, BrandMarkPaths } from '@/components/common/BrandMark';

/**
 * A CSS-only 3D rotating coin.
 *
 * Built with CSS transforms and `transform-style: preserve-3d` - no 3D library.
 * The coin is a short cylinder: two circular faces offset along the Z axis by
 * half the coin thickness, joined by a ring of small quads that form the milled
 * edge (the cylinder wall). Because the faces have real depth and the edge
 * quads only span that depth, the rim reads as a thin coin edge rather than a
 * flat ring slicing through the middle.
 *
 * The spin is defined as a plain `@keyframes` rule inside `sx` (rather than
 * Emotion's `keyframes()` helper) so this stays a server component - the
 * helper is client-only and throws when evaluated during server rendering.
 *
 * Accessibility: the whole thing is decorative (aria-hidden). Rotation is
 * disabled and the coin is shown flat for users who prefer reduced motion.
 */

const EDGE_SEGMENTS = 44;
const SIZE = 260; // px, diameter of the fixed-size 3D scene
const RADIUS = SIZE / 2;
const THICKNESS = 18; // px, depth of the coin
// Chord length of one edge segment, with a little overlap to avoid seams.
const SEGMENT_WIDTH = (2 * Math.PI * RADIUS) / EDGE_SEGMENTS + 2;

function CoinFace({ side }: { side: 'obverse' | 'reverse' }) {
  const isObverse = side === 'obverse';
  return (
    <Box
      aria-hidden
      sx={{
        position: 'absolute',
        inset: 0,
        borderRadius: '50%',
        backfaceVisibility: 'hidden',
        // Push each face out to its side of the coin's thickness.
        transform: isObverse
          ? `translateZ(${THICKNESS / 2}px)`
          : `rotateY(180deg) translateZ(${THICKNESS / 2}px)`,
        background:
          'radial-gradient(circle at 32% 28%, #F3E3A8 0%, #D8B95C 34%, #B8942F 68%, #8C6E22 100%)',
        boxShadow:
          'inset 0 0 0 6px rgba(140,110,34,0.55), inset 0 6px 18px rgba(255,255,255,0.35), inset 0 -10px 24px rgba(80,60,15,0.4)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {/* Inner rim + device */}
      <Box
        component="svg"
        viewBox="0 0 100 100"
        sx={{ width: '82%', height: '82%', color: 'rgba(90,68,18,0.75)' }}
      >
        <circle
          cx="50"
          cy="50"
          r="46"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.2"
          opacity="0.6"
        />
        {isObverse ? (
          // Brand lion, struck into the face. 58 wide keeps the 521:413
          // artwork (46 tall) centered inside the r=46 inner rim.
          <svg
            x="21"
            y="27"
            width="58"
            height="46"
            viewBox={BRAND_MARK_VIEWBOX}
            fill="currentColor"
            opacity="0.85"
            data-testid="coin-brand-mark"
          >
            <BrandMarkPaths />
          </svg>
        ) : (
          <>
            <circle
              cx="50"
              cy="50"
              r="30"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              opacity="0.7"
            />
            <text
              x="50"
              y="45"
              textAnchor="middle"
              fontSize="10"
              fontFamily="Georgia, serif"
              fill="currentColor"
              opacity="0.9"
            >
              CERTIFIED
            </text>
            <text
              x="50"
              y="62"
              textAnchor="middle"
              fontSize="8"
              fontFamily="Georgia, serif"
              fill="currentColor"
              opacity="0.75"
            >
              MERIDIAN
            </text>
          </>
        )}
      </Box>
    </Box>
  );
}

export default function RotatingCoin() {
  return (
    <Box
      aria-hidden
      sx={{
        // Responsive scaling of the fixed-size 3D scene.
        width: { xs: 190, sm: 230, md: SIZE },
        height: { xs: 190, sm: 230, md: SIZE },
        perspective: '1100px',
        mx: 'auto',
        position: 'relative',
        // Soft shadow pooled beneath the coin.
        '&::after': {
          content: '""',
          position: 'absolute',
          left: '50%',
          bottom: -26,
          width: '70%',
          height: 24,
          transform: 'translateX(-50%)',
          background:
            'radial-gradient(ellipse at center, rgba(11,18,32,0.28), rgba(11,18,32,0) 70%)',
          filter: 'blur(2px)',
        },
      }}
    >
      <Box
        sx={{
          position: 'relative',
          width: '100%',
          height: '100%',
          transformStyle: 'preserve-3d',
          // Tilt slightly so the edge thickness is visible as it rotates.
          transform: 'rotateX(8deg)',
          animation: 'coin-spin 14s linear infinite',
          '@keyframes coin-spin': {
            from: { transform: 'rotateX(8deg) rotateY(0deg)' },
            to: { transform: 'rotateX(8deg) rotateY(360deg)' },
          },
          '@media (prefers-reduced-motion: reduce)': {
            animation: 'none',
            transform: 'rotateX(8deg) rotateY(-24deg)',
          },
        }}
      >
        <CoinFace side="obverse" />
        <CoinFace side="reverse" />

        {/*
          Milled edge: short quads forming the cylinder wall.

          The faces lie in the XY plane (facing ±Z), so the rim is a cylinder
          whose axis is Z. Each quad is therefore placed with
          `rotateZ(angle) translateX(RADIUS)` to sit around the circle at the
          rim, then `rotateY(90deg)` so its plane is tangent - spanning the
          coin's thickness (quad width) and the chord between segments (quad
          height). This keeps the edge aligned with the faces instead of
          forming a flat ring through the middle.
        */}
        {Array.from({ length: EDGE_SEGMENTS }).map((_, i) => {
          const angle = (360 / EDGE_SEGMENTS) * i;
          return (
            <Box
              key={i}
              aria-hidden
              sx={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: THICKNESS,
                height: SEGMENT_WIDTH,
                background:
                  'linear-gradient(180deg, #6E5417 0%, #C9A227 50%, #6E5417 100%)',
                transform: `translate(-50%, -50%) rotateZ(${angle}deg) translateX(${RADIUS}px) rotateY(90deg)`,
              }}
            />
          );
        })}
      </Box>
    </Box>
  );
}
