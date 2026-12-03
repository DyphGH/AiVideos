// @milozero_ — Episódio 1. Formato @caiozerinho (HUD, legendas grandes, cenas com fundo desfocado), sem votações.
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, Sequence, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
// @ts-ignore — gerado a partir de art-src/milo.js por build-art.sh
import {buildMilo} from './milo-art';
import CAP from './milo1-captions.json';

export const MILO_FPS = 30;
const DURATION = 46.11;
type Shot = {name: string; start: number; end: number; capY: number};
const SHOTS: Shot[] = [
  {name: 'door', start: 0, end: 3.4, capY: 1460},
  {name: 'others', start: 3.4, end: 6.4, capY: 1460},
  {name: 'face0', start: 6.4, end: 8.2, capY: 1500},
  {name: 'bus', start: 8.2, end: 9.05, capY: 1460},
  {name: 'lunch', start: 9.05, end: 10.25, capY: 1240},
  {name: 'poster', start: 10.25, end: 14.75, capY: 1300},
  {name: 'days', start: 14.75, end: 16.35, capY: 1560},
  {name: 'skye', start: 16.35, end: 20.7, capY: 1500},
  {name: 'skyeLook', start: 20.7, end: 23.75, capY: 1500},
  {name: 'zeros', start: 23.75, end: 25.75, capY: 1500},
  {name: 'viral', start: 25.75, end: 29.45, capY: 1780},
  {name: 'profile', start: 29.45, end: 32.45, capY: 1780},
  {name: 'counter', start: 32.45, end: 36.35, capY: 1500},
  {name: 'notif', start: 36.35, end: 40.35, capY: 1300},
  {name: 'end', start: 40.35, end: DURATION, capY: 1560},
];
const FOLLOW_AT = 35.39; // "to ONE"

const fontCss = `@font-face{font-family:A;src:url(${staticFile('fonts/anton.woff2')}) format('woff2');}`;
function useFonts() {
  const [h] = useState(() => delayRender('fontes'));
  useEffect(() => {
    const a = new FontFace('A', `url(${staticFile('fonts/anton.woff2')})`);
    a.load().then((f) => {
      (document as any).fonts.add(f);
      continueRender(h);
    });
  }, [h]);
}

type Line = {start: number; end: number; chunks: string[]; times: number[]};
const LINES = (CAP as any).lines as Line[];

function Caption({t, y, red}: {t: number; y: number; red: boolean}) {
  const line = LINES.find((l) => t >= l.start && t < l.end);
  if (!line) return null;
  let i = 0;
  for (let k = 0; k < line.times.length; k++) if (t >= line.times[k]) i = k;
  const local = t - line.times[i];
  const scale = local < 0.1 ? 1.22 - (local / 0.1) * 0.22 : 1;
  const hl = red ? '#ff4a5a' : LINES.indexOf(line) % 2 ? '#4cc3f0' : '#f6c744';
  const parts = line.chunks[i].split('*');
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <g transform={`translate(540 ${y}) scale(${scale}) translate(-540 ${-y})`}>
        <text x={540} y={y} fontFamily="A" fontSize={132} textAnchor="middle" stroke="#141019" strokeWidth={24} paintOrder="stroke fill" strokeLinejoin="round">
          {parts.map((p, k) => (
            <tspan key={k} fill={k % 2 === 1 ? hl : '#ffffff'}>{p}</tspan>
          ))}
        </text>
      </g>
    </svg>
  );
}

const SFX: [string, number, number][] = [
  // [ficheiro, segundo, volume]
  ['sfx-boom.wav', 0.33, 0.55],
  ['sfx-whoosh.wav', 8.15, 0.25],
  ['sfx-whoosh.wav', 16.3, 0.3],
  ['sfx-riser.wav', 31.4, 0.18],
  ['sfx-boom2.wav', 35.35, 0.45],
  ['sfx-whoosh.wav', 40.3, 0.3],
];

export const MiloEp1: React.FC = () => {
  useFonts();
  const frame = useCurrentFrame();
  const t = frame / MILO_FPS;
  const shot = SHOTS.find((s) => t >= s.start && t < s.end) ?? SHOTS[SHOTS.length - 1];
  const svg = buildMilo(shot.name, t - shot.start, shot.end - shot.start, {
    day: 1,
    left: 30,
    foll: t >= FOLLOW_AT ? 1 : 0,
    follPop: FOLLOW_AT,
    gt: t,
  });
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <style>{fontCss}</style>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" dangerouslySetInnerHTML={{__html: svg}} />
      <Caption t={t} y={shot.capY} red={shot.name === 'zeros'} />
      <Audio src={staticFile('milo1.mp3')} />
      {SFX.map(([f, s, v], k) => (
        <Sequence key={k} from={Math.round(s * MILO_FPS)}>
          <Audio src={staticFile(f)} volume={v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
export const MILO1_FRAMES = Math.round(DURATION * MILO_FPS);
