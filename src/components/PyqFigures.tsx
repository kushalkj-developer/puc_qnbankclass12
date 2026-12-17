import React from 'react';
import { PyqFigureId } from '../types';

interface PyqFigureProps {
  figureId: PyqFigureId;
}

export const PyqFigure: React.FC<PyqFigureProps> = ({ figureId }) => {
  return (
    <div className="my-3 rounded-xl border border-[var(--border)] bg-[var(--surface-muted)]/40 p-3 sm:p-4 max-w-md">
      {figureId === 'exam1-q37-line' && (
        <svg
          viewBox="0 0 320 200"
          className="w-full h-auto text-[var(--ink)]"
          role="img"
          aria-label="3D line passing through point A parallel to vector b"
        >
          <defs>
            <marker
              id="arrow-e1-37"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="currentColor" />
            </marker>
            <marker
              id="arrow-accent-e1-37"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--accent)" />
            </marker>
          </defs>
          {/* Coordinate Axes */}
          <line x1="110" y1="145" x2="110" y2="25" stroke="currentColor" strokeWidth="1.4" markerEnd="url(#arrow-e1-37)" />
          <line x1="110" y1="145" x2="255" y2="155" stroke="currentColor" strokeWidth="1.4" markerEnd="url(#arrow-e1-37)" />
          <line x1="110" y1="145" x2="45" y2="185" stroke="currentColor" strokeWidth="1.4" markerEnd="url(#arrow-e1-37)" />
          <text x="106" y="18" fontSize="12" fontWeight="600" fill="currentColor">Z</text>
          <text x="262" y="159" fontSize="12" fontWeight="600" fill="currentColor">Y</text>
          <text x="30" y="190" fontSize="12" fontWeight="600" fill="currentColor">X</text>
          <text x="102" y="160" fontSize="12" fontWeight="600" fill="currentColor">O</text>

          {/* Parallel vector b */}
          <line x1="145" y1="36" x2="225" y2="25" stroke="var(--accent)" strokeWidth="1.8" markerEnd="url(#arrow-accent-e1-37)" />
          <text x="180" y="21" fontSize="12" fontStyle="italic" fontWeight="600" fill="var(--accent)">b⃗</text>

          {/* Line l */}
          <line x1="75" y1="90" x2="265" y2="63" stroke="currentColor" strokeWidth="1.6" markerEnd="url(#arrow-e1-37)" />
          <text x="272" y="66" fontSize="12" fontStyle="italic" fontWeight="600" fill="currentColor">l</text>

          {/* Points A and P & position vectors */}
          <line x1="110" y1="145" x2="132" y2="82" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#arrow-accent-e1-37)" />
          <line x1="110" y1="145" x2="228" y2="68" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#arrow-accent-e1-37)" />

          <circle cx="132" cy="82" r="3" fill="currentColor" />
          <circle cx="228" cy="68" r="3" fill="currentColor" />
          <text x="125" y="74" fontSize="12" fontWeight="600" fill="currentColor">A</text>
          <text x="224" y="59" fontSize="12" fontWeight="600" fill="currentColor">P</text>
          <text x="106" y="114" fontSize="11" fontStyle="italic" fill="var(--accent)">a⃗</text>
          <text x="172" y="114" fontSize="11" fontStyle="italic" fill="var(--accent)">r⃗</text>
        </svg>
      )}

      {figureId === 'exam1-q44-sinx' && (
        <svg
          viewBox="0 0 340 190"
          className="w-full h-auto text-[var(--ink)]"
          role="img"
          aria-label="Area bounded by y = sin x between x = 0 and x = 2pi"
        >
          <defs>
            <marker id="arrow-e1-44" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="currentColor" />
            </marker>
          </defs>
          {/* Shaded arches */}
          <path
            d="M 55 95 C 80 35, 130 35, 155 95 Z"
            fill="var(--accent-soft)"
            stroke="none"
          />
          <path
            d="M 155 95 C 180 155, 230 155, 255 95 Z"
            fill="var(--accent-soft)"
            stroke="none"
          />

          {/* Axes */}
          <line x1="25" y1="95" x2="315" y2="95" stroke="currentColor" strokeWidth="1.3" markerEnd="url(#arrow-e1-44)" markerStart="url(#arrow-e1-44)" />
          <line x1="55" y1="175" x2="55" y2="15" stroke="currentColor" strokeWidth="1.3" markerEnd="url(#arrow-e1-44)" markerStart="url(#arrow-e1-44)" />

          {/* Curve y = sin x */}
          <path
            d="M 55 95 C 80 35, 130 35, 155 95 C 180 155, 230 155, 255 95 C 266 70, 276 58, 286 52"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="2"
          />

          {/* Dotted extremum lines */}
          <line x1="105" y1="50" x2="105" y2="95" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
          <line x1="205" y1="95" x2="205" y2="140" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />

          {/* Labels */}
          <text x="16" y="99" fontSize="11" fill="currentColor">X′</text>
          <text x="318" y="99" fontSize="11" fill="currentColor">X</text>
          <text x="60" y="20" fontSize="11" fill="currentColor">Y</text>
          <text x="60" y="180" fontSize="11" fill="currentColor">Y′</text>
          <text x="41" y="110" fontSize="11" fontWeight="600" fill="currentColor">O</text>

          <text x="98" y="113" fontSize="11" fill="currentColor">π/2</text>
          <text x="152" y="111" fontSize="11" fill="currentColor">π</text>
          <text x="195" y="86" fontSize="11" fill="currentColor">3π/2</text>
          <text x="252" y="111" fontSize="11" fill="currentColor">2π</text>

          <text x="101" y="42" fontSize="11" fontWeight="600" fill="currentColor">A</text>
          <text x="158" y="89" fontSize="11" fontWeight="600" fill="currentColor">B</text>
          <text x="201" y="156" fontSize="11" fontWeight="600" fill="currentColor">C</text>
          <text x="253" y="88" fontSize="11" fontWeight="600" fill="currentColor">D</text>
          <text x="185" y="34" fontSize="12" fontStyle="italic" fontWeight="600" fill="var(--accent)">y = sin x</text>
        </svg>
      )}

      {figureId === 'exam1-q46-lpp' && (
        <svg
          viewBox="0 0 340 260"
          className="w-full h-auto text-[var(--ink)]"
          role="img"
          aria-label="LPP feasible region bounded by x+y=60 and 5x+y=100"
        >
          <defs>
            <marker id="arrow-e1-46" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="currentColor" />
            </marker>
          </defs>
          {/* Origin at (60, 220), scale: x: 3 px per unit, y: 1.8 px per unit */}
          {/* Shaded feasible region: O(0,0)->(60,220), A(0,60)->(60,112), E(10,50)->(90,130), D(20,0)->(120,220) */}
          <polygon
            points="60,220 60,112 90,130 120,220"
            fill="var(--accent-soft)"
            stroke="none"
          />

          {/* Axes */}
          <line x1="25" y1="220" x2="310" y2="220" stroke="currentColor" strokeWidth="1.3" markerEnd="url(#arrow-e1-46)" markerStart="url(#arrow-e1-46)" />
          <line x1="60" y1="250" x2="60" y2="18" stroke="currentColor" strokeWidth="1.3" markerEnd="url(#arrow-e1-46)" markerStart="url(#arrow-e1-46)" />

          {/* Line x + y = 60: (0,60)=(60,112) to (60,0)=(240,220) extended slightly */}
          <line x1="42" y1="101" x2="265" y2="235" stroke="var(--accent)" strokeWidth="1.7" />
          {/* Line 5x + y = 100: (0,100)=(60,40) to (20,0)=(120,220) extended slightly */}
          <line x1="53" y1="19" x2="128" y2="244" stroke="currentColor" strokeWidth="1.7" />

          {/* Ticks & labels on X-axis */}
          {[10, 20, 30, 40, 50, 60, 70].map((v) => (
            <g key={v}>
              <line x1={60 + v * 3} y1="217" x2={60 + v * 3} y2="223" stroke="currentColor" strokeWidth="1" />
              <text x={60 + v * 3 - 6} y="234" fontSize="9.5" fill="var(--ink-muted)">{v}</text>
            </g>
          ))}
          {/* Ticks & labels on Y-axis */}
          {[10, 20, 30, 40, 50, 60, 70, 80, 90, 100].map((v) => (
            <g key={v}>
              <line x1="57" y1={220 - v * 1.8} x2="63" y2={220 - v * 1.8} stroke="currentColor" strokeWidth="1" />
              <text x="33" y={223 - v * 1.8} fontSize="9.5" fill="var(--ink-muted)">{v}</text>
            </g>
          ))}

          {/* Corner Points */}
          <circle cx="60" cy="220" r="2.8" fill="currentColor" />
          <circle cx="60" cy="112" r="2.8" fill="currentColor" />
          <circle cx="90" cy="130" r="3" fill="var(--accent)" />
          <circle cx="120" cy="220" r="2.8" fill="currentColor" />

          <text x="45" y="233" fontSize="10" fontWeight="600" fill="currentColor">O</text>
          <text x="70" y="106" fontSize="10" fontWeight="600" fill="currentColor">A(0, 60)</text>
          <text x="97" y="128" fontSize="10" fontWeight="600" fill="var(--accent)">E(10, 50)</text>
          <text x="125" y="210" fontSize="10" fontWeight="600" fill="currentColor">D(20, 0)</text>

          <text x="242" y="248" fontSize="10.5" fontWeight="600" fill="var(--accent)">x + y = 60</text>
          <text x="132" y="248" fontSize="10.5" fontWeight="600" fill="currentColor">5x + y = 100</text>
          <text x="315" y="224" fontSize="11" fill="currentColor">X</text>
          <text x="65" y="22" fontSize="11" fill="currentColor">Y</text>
        </svg>
      )}

      {figureId === 'exam2-q36-section' && (
        <svg
          viewBox="0 0 300 180"
          className="w-full h-auto text-[var(--ink)]"
          role="img"
          aria-label="Section formula vector diagram for point R dividing AB internally in ratio m:n"
        >
          <defs>
            <marker id="arrow-e2-36" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="currentColor" />
            </marker>
            <marker id="arrow-accent-e2-36" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="var(--accent)" />
            </marker>
          </defs>
          {/* O(40,115), B(115,35), A(245,140), R on AB: 0.6 from A to B => (167, 77) */}
          <line x1="40" y1="115" x2="115" y2="35" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#arrow-accent-e2-36)" />
          <line x1="40" y1="115" x2="167" y2="77" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#arrow-accent-e2-36)" />
          <line x1="40" y1="115" x2="245" y2="140" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#arrow-accent-e2-36)" />

          <line x1="115" y1="35" x2="245" y2="140" stroke="currentColor" strokeWidth="1.8" />

          <circle cx="40" cy="115" r="2.8" fill="currentColor" />
          <circle cx="115" cy="35" r="3" fill="currentColor" />
          <circle cx="167" cy="77" r="3" fill="var(--accent)" />
          <circle cx="245" cy="140" r="3" fill="currentColor" />

          <text x="25" y="120" fontSize="11.5" fontWeight="600" fill="currentColor">O</text>
          <text x="112" y="26" fontSize="11.5" fontWeight="600" fill="currentColor">B</text>
          <text x="172" y="72" fontSize="11.5" fontWeight="600" fill="var(--accent)">R</text>
          <text x="250" y="146" fontSize="11.5" fontWeight="600" fill="currentColor">A</text>

          <text x="64" y="68" fontSize="11.5" fontStyle="italic" fill="var(--accent)">b⃗</text>
          <text x="108" y="87" fontSize="11.5" fontStyle="italic" fill="var(--accent)">r⃗</text>
          <text x="135" y="142" fontSize="11.5" fontStyle="italic" fill="var(--accent)">a⃗</text>

          <text x="145" y="51" fontSize="11" fontStyle="italic" fill="currentColor">n</text>
          <text x="210" y="103" fontSize="11" fontStyle="italic" fill="currentColor">m</text>
        </svg>
      )}

      {figureId === 'exam2-q44-circle' && (
        <svg
          viewBox="0 0 260 220"
          className="w-full h-auto text-[var(--ink)]"
          role="img"
          aria-label="Circle x^2 + y^2 = a^2 with shaded first quadrant and strip y dx"
        >
          <defs>
            <marker id="arrow-e2-44" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="currentColor" />
            </marker>
          </defs>
          {/* Shaded first quadrant */}
          <path d="M 130 110 L 130 40 A 70 70 0 0 1 200 110 Z" fill="var(--accent-soft)" stroke="none" />
          {/* Vertical strip */}
          <rect x="160" y="47" width="8" height="63" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.2" />

          {/* Axes */}
          <line x1="25" y1="110" x2="235" y2="110" stroke="currentColor" strokeWidth="1.3" markerEnd="url(#arrow-e2-44)" markerStart="url(#arrow-e2-44)" />
          <line x1="130" y1="205" x2="130" y2="15" stroke="currentColor" strokeWidth="1.3" markerEnd="url(#arrow-e2-44)" markerStart="url(#arrow-e2-44)" />

          {/* Circle */}
          <circle cx="130" cy="110" r="70" fill="none" stroke="currentColor" strokeWidth="1.8" />

          {/* Labels */}
          <text x="12" y="114" fontSize="11" fill="currentColor">X′</text>
          <text x="239" y="114" fontSize="11" fill="currentColor">X</text>
          <text x="125" y="11" fontSize="11" fill="currentColor">Y</text>
          <text x="124" y="217" fontSize="11" fill="currentColor">Y′</text>
          <text x="116" y="124" fontSize="11" fontWeight="600" fill="currentColor">O</text>
          <text x="117" y="34" fontSize="11" fontWeight="600" fill="currentColor">B(0, a)</text>
          <text x="203" y="104" fontSize="11" fontWeight="600" fill="currentColor">A(a, 0)</text>
          <text x="148" y="84" fontSize="11" fontStyle="italic" fontWeight="600" fill="var(--accent)">y</text>
          <text x="157" y="123" fontSize="10.5" fontStyle="italic" fill="var(--accent)">dx</text>
        </svg>
      )}

      {figureId === 'exam2-q46-lpp' && (
        <svg
          viewBox="0 0 320 250"
          className="w-full h-auto text-[var(--ink)]"
          role="img"
          aria-label="LPP feasible region bounded by x+y>=50 and 3x+y<=90"
        >
          <defs>
            <marker id="arrow-e2-46" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M 0 1.5 L 8 5 L 0 8.5 z" fill="currentColor" />
            </marker>
          </defs>
          {/* Origin at (55, 215), scale: x: 3.5 px/unit, y: 1.9 px/unit */}
          {/* Corner points: (0,50)=(55, 120), (0,90)=(55, 44), (20,30)=(125, 158) */}
          <polygon
            points="55,120 55,44 125,158"
            fill="var(--accent-soft)"
            stroke="none"
          />

          {/* Axes */}
          <line x1="35" y1="215" x2="295" y2="215" stroke="currentColor" strokeWidth="1.3" markerEnd="url(#arrow-e2-46)" />
          <line x1="55" y1="235" x2="55" y2="18" stroke="currentColor" strokeWidth="1.3" markerEnd="url(#arrow-e2-46)" />

          {/* Line x + y = 50: (0,50)=(55,120) to (50,0)=(230,215) extended */}
          <line x1="37" y1="110" x2="255" y2="229" stroke="var(--accent)" strokeWidth="1.7" />
          {/* Line 3x + y = 90: (0,90)=(55,44) to (30,0)=(160,215) extended */}
          <line x1="45" y1="27" x2="172" y2="235" stroke="currentColor" strokeWidth="1.7" />

          {/* Ticks & labels on X-axis */}
          {[10, 20, 30, 40, 50, 60].map((v) => (
            <g key={v}>
              <line x1={55 + v * 3.5} y1="212" x2={55 + v * 3.5} y2="218" stroke="currentColor" strokeWidth="1" />
              <text x={55 + v * 3.5 - 6} y="229" fontSize="9.5" fill="var(--ink-muted)">{v}</text>
            </g>
          ))}
          {/* Ticks & labels on Y-axis */}
          {[10, 20, 30, 40, 50, 60, 70, 80, 90].map((v) => (
            <g key={v}>
              <line x1="52" y1={215 - v * 1.9} x2="58" y2={215 - v * 1.9} stroke="currentColor" strokeWidth="1" />
              <text x="30" y={218 - v * 1.9} fontSize="9.5" fill="var(--ink-muted)">{v}</text>
            </g>
          ))}

          {/* Vertices */}
          <circle cx="55" cy="120" r="2.8" fill="currentColor" />
          <circle cx="55" cy="44" r="2.8" fill="currentColor" />
          <circle cx="125" cy="158" r="3" fill="var(--accent)" />

          <text x="41" y="228" fontSize="10" fontWeight="600" fill="currentColor">O</text>
          <text x="63" y="114" fontSize="10" fontWeight="600" fill="currentColor">(0, 50)</text>
          <text x="63" y="42" fontSize="10" fontWeight="600" fill="currentColor">(0, 90)</text>
          <text x="132" y="156" fontSize="10" fontWeight="600" fill="var(--accent)">(20, 30)</text>

          <text x="236" y="210" fontSize="10.5" fontWeight="600" fill="var(--accent)">x + y = 50</text>
          <text x="174" y="242" fontSize="10.5" fontWeight="600" fill="currentColor">3x + y = 90</text>
          <text x="300" y="219" fontSize="11" fill="currentColor">X</text>
          <text x="60" y="22" fontSize="11" fill="currentColor">Y</text>
        </svg>
      )}
    </div>
  );
};
