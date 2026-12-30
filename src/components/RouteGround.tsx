// The bottom of each place's hillside on the Route: where the tram line starts. Most places get a
// waterfront with life on it (houses on the quay, boats, ripples); the inland ones get their own ground.
import React from 'react';
import { G, Path, Rect } from 'react-native-svg';
import type { PlaceId } from '../course/places.ts';
import { colors } from '../theme/tokens.ts';

/** How much of the scene's bottom the ground takes. The first stop sits above it. */
export const GROUND = 170;
/** The quay, street or shore line, measured up from the bottom: where the track starts. */
export const QUAY = 110;

const STONE = '#D8CBB3';
const STONE_EDGE = '#B8A98E';
const ROOF = '#9A4E3A';
const WINDOW = 'rgba(90,97,112,0.55)';
const DEEP = '#6F98CC';
const SEA = '#5FB3C9';
const SEA_DEEP = '#3F96B5';

/** A small repeatable "random": the same scene every time. */
const pick = (i: number, k: number) => ((i * 9301 + k * 49297) % 233280) / 233280;

/** A row of tall narrow houses standing on a line, like Porto's Ribeira. */
function HouseRow({ w, base, colors: walls, roof = ROOF, min = 50, max = 84, width = 28, seed = 1 }: { w: number; base: number; colors: string[]; roof?: string; min?: number; max?: number; width?: number; seed?: number }) {
  const out: React.ReactNode[] = [];
  for (let i = 0, x = 0; x < w; i++, x += width) {
    const h = min + Math.round(pick(i + seed, 3) * (max - min));
    const wall = walls[(i + seed) % walls.length];
    out.push(
      <G key={i}>
        <Rect x={x} y={base - h} width={width} height={h} fill={wall} />
        <Path d={`M${x} ${base - h} h${width} l-3 -7 h${-width + 6}z`} fill={roof} />
        {Array.from({ length: Math.floor((h - 14) / 16) }, (_, r) => (
          <G key={r}>
            <Rect x={x + 6} y={base - h + 10 + r * 16} width={6} height={8} fill={WINDOW} />
            <Rect x={x + 16} y={base - h + 10 + r * 16} width={6} height={8} fill={WINDOW} />
          </G>
        ))}
      </G>,
    );
  }
  return <G>{out}</G>;
}

/** Short white ripples scattered over water. */
function Ripples({ w, top, bottom, seed = 1, color = '#FFFFFF', boats = [] }: { w: number; top: number; bottom: number; seed?: number; color?: string; boats?: { x: number; y: number }[] }) {
  const out: React.ReactNode[] = [];
  let k = 0;
  // Keep clear of the boats: no ripple drawn across a hull, sail or mast.
  const onBoat = (x: number, y: number) => boats.some((b) => x + 34 > b.x - 10 && x < b.x + 90 && y > b.y - 40 && y - 6 < b.y + 20);
  for (let y = top; y < bottom; y += 20) {
    for (let j = 0; j < Math.max(2, Math.round(w / 140)); j++, k++) {
      const x = pick(k + seed, 7) * (w - 30);
      if (onBoat(x, y)) continue;
      out.push(<Path key={k} d={`M${x} ${y} q8 -5 16 0 t16 0`} stroke={color} strokeWidth={2.5} fill="none" opacity={0.6} strokeLinecap="round" />);
    }
  }
  return <G>{out}</G>;
}

/** A boat on the water. Rabelo: Porto and the Douro's flat wine boats. Fishing: a small painted boat. */
function Boat({ x, y, kind }: { x: number; y: number; kind: 'rabelo' | 'fishing' | 'moliceiro' | 'ferry' | 'rowing' }) {
  switch (kind) {
    case 'rabelo':
      return (
        <G>
          <Path d={`M${x} ${y} h56 l-8 12 h-40z`} fill="#7A4A2E" />
          <Rect x={x + 10} y={y - 8} width={10} height={8} rx={2} fill="#A8743F" />
          <Rect x={x + 22} y={y - 8} width={10} height={8} rx={2} fill="#A8743F" />
          <Rect x={x + 40} y={y - 34} width={3} height={34} fill="#5A3A22" />
          <Path d={`M${x + 30} ${y - 32} h24 v22 h-24z`} fill="#F4F1E8" />
        </G>
      );
    case 'fishing':
      return (
        <G>
          <Path d={`M${x} ${y} h62 l-10 14 h-44z`} fill="#E07A5F" />
          <Rect x={x} y={y} width={62} height={5} fill={colors.accent} />
          <Rect x={x + 30} y={y - 28} width={3} height={28} fill="#5A3A22" />
          <Path d={`M${x + 33} ${y - 28} l20 22 h-20z`} fill="#FFFFFF" />
        </G>
      );
    case 'moliceiro':
      return (
        <G>
          <Path d={`M${x} ${y} Q${x + 30} ${y + 12} ${x + 66} ${y} l-4 6 Q${x + 30} ${y + 18} ${x + 4} ${y + 6}z`} fill={colors.tram} />
          <Path d={`M${x} ${y} Q${x - 6} ${y - 16} ${x + 4} ${y - 20}`} stroke={colors.accent} strokeWidth={3} fill="none" strokeLinecap="round" />
          <Path d={`M${x + 66} ${y} Q${x + 72} ${y - 14} ${x + 64} ${y - 18}`} stroke="#E07A5F" strokeWidth={3} fill="none" strokeLinecap="round" />
          <Rect x={x + 12} y={y + 1} width={14} height={4} fill="#E07A5F" />
          <Rect x={x + 40} y={y + 1} width={14} height={4} fill="#4E9A5B" />
        </G>
      );
    case 'ferry':
      return (
        <G>
          <Path d={`M${x} ${y} h78 l-8 12 h-62z`} fill="#E8833A" />
          <Rect x={x + 14} y={y - 14} width={50} height={14} fill="#FFFFFF" />
          {[0, 1, 2, 3].map((k) => (
            <Rect key={k} x={x + 19 + k * 11} y={y - 10} width={7} height={6} fill={WINDOW} />
          ))}
          <Rect x={x + 32} y={y - 24} width={8} height={10} fill="#3A3F4A" />
        </G>
      );
    case 'rowing':
      return (
        <G>
          <Path d={`M${x} ${y} h40 l-6 8 h-28z`} fill="#F4F1E8" stroke="#9FB6D3" strokeWidth={1.5} />
          <Path d={`M${x + 6} ${y + 2} l-12 10 M${x + 34} ${y + 2} l12 10`} stroke="#7A4A2E" strokeWidth={2.5} strokeLinecap="round" />
        </G>
      );
  }
}

/** A tree: round (cork oak, olive) or tall (Sintra's forest). */
function Tree({ x, base, size = 1, kind = 'round', tone = '#5E9E6B' }: { x: number; base: number; size?: number; kind?: 'round' | 'tall'; tone?: string }) {
  const s = size;
  return kind === 'tall' ? (
    <G>
      <Rect x={x - 2 * s} y={base - 14 * s} width={4 * s} height={14 * s} fill="#7A5A3A" />
      <Path d={`M${x} ${base - 62 * s} L${x + 14 * s} ${base - 12 * s} H${x - 14 * s}z`} fill={tone} />
    </G>
  ) : (
    <G>
      <Rect x={x - 2.5 * s} y={base - 18 * s} width={5 * s} height={18 * s} fill="#7A5A3A" />
      <Path d={`M${x - 20 * s} ${base - 18 * s} q0 -22 20 -24 q20 2 20 24z`} fill={tone} />
    </G>
  );
}

/** A quay: a stone edge between town and water. */
function Quay({ w, y }: { w: number; y: number }) {
  return (
    <G>
      <Rect x={0} y={y} width={w} height={14} fill={STONE} />
      <Path d={`M0 ${y + 14} H${w}`} stroke={STONE_EDGE} strokeWidth={2} />
      {Array.from({ length: Math.ceil(w / 34) }, (_, k) => (
        <Path key={k} d={`M${k * 34 + 10} ${y} V${y + 14}`} stroke={STONE_EDGE} strokeWidth={1} opacity={0.6} />
      ))}
    </G>
  );
}

/** Water from the quay to the bottom, a little deeper further down. */
function Water({ w, top, h, shallow = colors.river, deep = DEEP }: { w: number; top: number; h: number; shallow?: string; deep?: string }) {
  return (
    <G>
      <Rect x={0} y={top} width={w} height={h - top} fill={shallow} />
      <Rect x={0} y={top + 46} width={w} height={Math.max(0, h - top - 46)} fill={deep} />
    </G>
  );
}

/** Porto's iron bridge, with its reflection in the river. */
function Bridge({ w, deck, water }: { w: number; deck: number; water: number }) {
  const rise = 120;
  return (
    <G>
      <Path d={`M-10 ${water + 30} Q${w / 2} ${water + 30 - 2 * rise} ${w + 10} ${water + 30}`} stroke="#5A6170" strokeWidth={7} fill="none" />
      <Path d={`M-10 ${deck} H${w + 10}`} stroke="#5A6170" strokeWidth={6} />
      {[0.3, 0.4, 0.5, 0.6, 0.7].map((t) => (
        <Path key={t} d={`M${w * t} ${deck} V${water + 30 - 2 * rise * 2 * t * (1 - t) - 2}`} stroke="#5A6170" strokeWidth={3} />
      ))}
      <Path d={`M-10 ${water + 34} Q${w / 2} ${water + 34 + rise} ${w + 10} ${water + 34}`} stroke="#9DBCE2" strokeWidth={5} fill="none" opacity={0.7} />
    </G>
  );
}

export function Ground({ place, w, h }: { place: PlaceId; w: number; h: number }) {
  const quay = h - QUAY;
  const water = quay + 14;
  switch (place) {
    case 'porto':
      return (
        <G>
          <HouseRow w={w} base={quay} colors={['#E8A55C', '#C9634B', '#F2D27A', '#7FA6D6', '#FFFFFF', '#B9CBE2']} />
          <Quay w={w} y={quay} />
          <Water w={w} top={water} h={h} />
          <Bridge w={w} deck={water + 22} water={water} />
          <Boat x={w * 0.62} y={water + 64} kind="rabelo" />
          <Boat x={w * 0.06} y={water + 96} kind="rabelo" />
          <Ripples w={w} top={water + 14} bottom={h - 6} seed={3} boats={[{ x: w * 0.62, y: water + 64 }, { x: w * 0.06, y: water + 96 }]} />
        </G>
      );
    case 'lisboa':
      return (
        <G>
          <HouseRow w={w} base={quay} colors={['#F2D27A', '#F4B9A8', '#FFFFFF', '#E8A55C', '#B9CBE2']} min={44} max={70} seed={4} />
          <Quay w={w} y={quay} />
          <Water w={w} top={water} h={h} />
          <Boat x={w * 0.5} y={water + 40} kind="ferry" />
          <Ripples w={w} top={water + 14} bottom={h - 6} seed={6} boats={[{ x: w * 0.5, y: water + 40 }]} />
        </G>
      );
    case 'coimbra':
      return (
        <G>
          <HouseRow w={w} base={quay} colors={['#FFFFFF', '#F3E1CC', '#FFFFFF', '#F2D27A']} roof="#C9634B" min={40} max={64} width={32} seed={2} />
          <Path d={`M0 ${quay} H${w} V${quay + 14} H0z`} fill="#A8D3B2" />
          <Water w={w} top={water} h={h} />
          <Boat x={w * 0.55} y={water + 36} kind="rowing" />
          <Boat x={w * 0.15} y={water + 70} kind="rowing" />
          <Ripples w={w} top={water + 14} bottom={h - 6} seed={8} boats={[{ x: w * 0.55, y: water + 36 }, { x: w * 0.15, y: water + 70 }]} />
        </G>
      );
    case 'aveiro':
      return (
        <G>
          {Array.from({ length: Math.ceil(w / 36) }, (_, i) => {
            const x = i * 36;
            const stripe = ['#9FC1EA', '#F4B9A8', '#A8D3B2', '#F2D27A'][i % 4];
            return (
              <G key={i}>
                <Path d={`M${x} ${quay - 44} l18 -18 l18 18z`} fill={ROOF} />
                <Rect x={x} y={quay - 44} width={36} height={44} fill="#FFFFFF" />
                {[0, 1, 2, 3].map((k) => (
                  <Rect key={k} x={x} y={quay - 40 + k * 10} width={36} height={4} fill={stripe} />
                ))}
              </G>
            );
          })}
          <Quay w={w} y={quay} />
          <Water w={w} top={water} h={h} />
          <Boat x={w * 0.58} y={water + 34} kind="moliceiro" />
          <Boat x={w * 0.1} y={water + 70} kind="moliceiro" />
          <Ripples w={w} top={water + 14} bottom={h - 6} seed={10} boats={[{ x: w * 0.58, y: water + 34 }, { x: w * 0.1, y: water + 70 }]} />
        </G>
      );
    case 'douro':
      return (
        <G>
          {[0, 1, 2, 3].map((k) => (
            <Path key={k} d={`M0 ${quay - 10 - k * 18} Q${w / 2} ${quay - 30 - k * 18} ${w} ${quay - 10 - k * 18}`} stroke={k % 2 ? '#7FB98A' : '#5E9E6B'} strokeWidth={7} fill="none" />
          ))}
          <Path d={`M0 ${quay - 4} Q${w / 2} ${quay - 14} ${w} ${quay - 4} V${quay + 14} H0z`} fill="#C9B38C" />
          <Water w={w} top={water} h={h} />
          <Boat x={w * 0.55} y={water + 32} kind="rabelo" />
          <Boat x={w * 0.1} y={water + 70} kind="rabelo" />
          <Ripples w={w} top={water + 14} bottom={h - 6} seed={12} boats={[{ x: w * 0.55, y: water + 32 }, { x: w * 0.1, y: water + 70 }]} />
        </G>
      );
    case 'algarve':
      return (
        <G>
          <Path d={`M0 ${quay - 70} Q${w * 0.15} ${quay - 100} ${w * 0.3} ${quay - 70} Q${w * 0.45} ${quay - 110} ${w * 0.6} ${quay - 75} Q${w * 0.78} ${quay - 100} ${w} ${quay - 70} V${quay} H0z`} fill="#E3B98A" />
          <Path d={`M0 ${quay - 40} Q${w * 0.2} ${quay - 60} ${w * 0.36} ${quay - 36} Q${w * 0.56} ${quay - 58} ${w * 0.76} ${quay - 34} Q${w * 0.9} ${quay - 44} ${w} ${quay - 36} V${quay} H0z`} fill="#D9A46F" />
          <Path d={`M0 ${quay - 6} Q${w / 2} ${quay - 18} ${w} ${quay - 6} V${water + 20} H0z`} fill="#F4DFB5" />
          <Water w={w} top={water + 18} h={h} shallow={SEA} deep={SEA_DEEP} />
          <Path
            d={`M0 ${water + 20} ${Array.from({ length: Math.ceil(w / 40) }, () => 'q20 -8 40 0').join(' ')}`}
            stroke="#FFFFFF"
            strokeWidth={3}
            fill="none"
          />
          <Boat x={w * 0.6} y={water + 50} kind="fishing" />
          <Ripples w={w} top={water + 34} bottom={h - 6} seed={14} boats={[{ x: w * 0.6, y: water + 50 }]} />
        </G>
      );
    case 'sintra': // forest and a stone wall along the road
      return (
        <G>
          <Rect x={0} y={quay - 70} width={w} height={84} fill="#CFE3D3" />
          {Array.from({ length: Math.ceil(w / 26) + 1 }, (_, i) => (
            <Tree key={i} x={i * 26 + (i % 2) * 6} base={quay - (i % 3) * 4} size={0.9 + pick(i, 5) * 0.4} kind="tall" tone={i % 2 ? '#4E8A5B' : '#5E9E6B'} />
          ))}
          <Rect x={0} y={quay} width={w} height={h - quay} fill="#E6E9EE" />
          <Path d={`M0 ${quay} H${w}`} stroke="#9AA3B2" strokeWidth={3} />
          <Path d={`M0 ${quay + 40} H${w}`} stroke="#C7CDD8" strokeWidth={2} strokeDasharray="14 12" />
        </G>
      );
    case 'obidos': // white houses with blue and yellow bands inside the walls
      return (
        <G>
          {Array.from({ length: Math.ceil(w / 40) }, (_, i) => {
            const x = i * 40;
            const hh = 34 + Math.round(pick(i, 9) * 18);
            const band = i % 2 ? '#2C7FA8' : colors.tram;
            return (
              <G key={i}>
                <Path d={`M${x - 2} ${quay - hh} L${x + 20} ${quay - hh - 12} L${x + 42} ${quay - hh}z`} fill="#C9634B" />
                <Rect x={x} y={quay - hh} width={40} height={hh} fill="#FFFFFF" />
                <Rect x={x} y={quay - 8} width={40} height={8} fill={band} />
                <Rect x={x + 14} y={quay - 26} width={10} height={18} fill={band} />
              </G>
            );
          })}
          <Rect x={0} y={quay} width={w} height={h - quay} fill="#E3DACB" />
          {Array.from({ length: Math.ceil(w / 18) * 4 }, (_, k) => (
            <Rect key={k} x={(k % Math.ceil(w / 18)) * 18 + (Math.floor(k / Math.ceil(w / 18)) % 2) * 9} y={quay + 6 + Math.floor(k / Math.ceil(w / 18)) * 14} width={14} height={9} rx={3} fill="#D2C6B2" />
          ))}
        </G>
      );
    case 'braga': // a garden with clipped hedges and a fountain
      return (
        <G>
          <Rect x={0} y={quay - 30} width={w} height={h - quay + 30} fill="#CFE3D3" />
          {Array.from({ length: Math.ceil(w / 50) }, (_, i) => (
            <Rect key={i} x={i * 50 + 6} y={quay - 26} width={38} height={18} rx={9} fill="#5E9E6B" />
          ))}
          <Rect x={0} y={quay} width={w} height={20} fill="#E6E9EE" />
          <Path d={`M${w * 0.6 - 30} ${quay + 60} h60 l-6 -14 h-48z`} fill="#D8CBB3" />
          <Rect x={w * 0.6 - 4} y={quay + 26} width={8} height={22} fill="#D8CBB3" />
          <Path d={`M${w * 0.6} ${quay + 26} q-10 -14 -20 0 M${w * 0.6} ${quay + 26} q10 -14 20 0`} stroke={colors.river} strokeWidth={3} fill="none" />
          <Path d={`M0 ${quay + 90} H${w}`} stroke="#A8D3B2" strokeWidth={10} />
        </G>
      );
    case 'evora': // golden plains with cork oaks and olive trees
      return (
        <G>
          <Path d={`M0 ${quay - 40} Q${w / 2} ${quay - 70} ${w} ${quay - 40} V${h} H0z`} fill="#EBD9A6" />
          <Path d={`M0 ${quay + 10} Q${w / 2} ${quay - 10} ${w} ${quay + 10} V${h} H0z`} fill="#E2C98A" />
          {[0.08, 0.3, 0.52, 0.74, 0.92].map((fx, i) => (
            <Tree key={i} x={w * fx} base={quay - 30 + (i % 2) * 8} size={0.9 + (i % 3) * 0.15} tone={i % 2 ? '#6E9A5E' : '#5E8A4E'} />
          ))}
          {[0.2, 0.62, 0.85].map((fx, i) => (
            <Tree key={`o${i}`} x={w * fx} base={quay + 50 + i * 12} size={0.7} tone="#8FA86A" />
          ))}
          <Path d={`M0 ${quay + 34} Q${w / 2} ${quay + 20} ${w} ${quay + 34}`} stroke="#D2B676" strokeWidth={2} strokeDasharray="6 8" fill="none" />
        </G>
      );
  }
}
