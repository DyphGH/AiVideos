// @milozero_ — Episódio 2. Formato @caiozerinho (HUD, legendas grandes, cenas com fundo desfocado), sem votações.
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, Sequence, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
// @ts-ignore — gerado a partir de art-src/milo.js por build-art.sh
import {buildMilo} from './milo-art';
import CAP from './milo2-captions.json';
import CFG from './milo2-config.json';

const MILO_FPS = 30;
const DURATION = 41.64;
const FOLL = (CFG as any).foll as number;
const PLUS10 = 7.29;
type Shot = {name: string; start: number; end: number; capY: number};
const SHOTS: Shot[] = [
  {name: 'thousand', start: 0, end: 3.1, capY: 1150},
  {name: 'test10', start: 3.1, end: 9.15, capY: 1500},
  {name: 'giant', start: 9.15, end: 15.1, capY: 1250},
  {name: 'shout', start: 15.1, end: 21.85, capY: 1800},
  {name: 'skye2', start: 21.85, end: 28.2, capY: 1500},
  {name: 'laugh', start: 28.2, end: 30.6, capY: 1300},
  {name: 'angel', start: 30.6, end: 34.6, capY: 1500},
  {name: 'jade', start: 34.6, end: 37.3, capY: 1500},
  {name: 'end', start: 37.3, end: DURATION, capY: 1560},
];
const NAMES: [string, number][] = [['by.myl3s', 15.74], ['eldon_smitty', 16.39], ['munkhsaruul_1', 16.97], ['majorthornton10', 17.46], ['cessie_yaaaaa', 18.17], ['kromidahomie8', 18.8], ['spoonman.x', 19.47]];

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
  ['sfx-boom2.wav', 1.8, 0.4],
  ['sfx-boom2.wav', 7.3, 0.4],
  ['sfx-riser.wav', 9.2, 0.25],
  ['sfx-boom.wav', 10.05, 0.7],
  ['sfx-whoosh.wav', 15.1, 0.25],
  ['sfx-whoosh.wav', 21.85, 0.3],
  ['sfx-whoosh.wav', 37.25, 0.3],
];

export const MiloEp2: React.FC = () => {
  useFonts();
  const frame = useCurrentFrame();
  const t = frame / MILO_FPS;
  const shot = SHOTS.find((s) => t >= s.start && t < s.end) ?? SHOTS[SHOTS.length - 1];
  const svg = buildMilo(shot.name, t - shot.start, shot.end - shot.start, {
    day: 2,
    left: 29,
    foll: t >= PLUS10 ? FOLL + 10 : FOLL,
    foll0: FOLL,
    follPop: PLUS10,
    gt: t,
    posts: 2,
    talker: t >= 23.5 && t < 28.1 ? 'skye' : LINES.some((l) => t >= l.start && t < l.end) ? 'milo' : null,
    names: NAMES.map(([n, at]) => [n, at - 15.1]),
    turtleAt: 20.82 - 15.1,
    giantName: 'dmv_prodzz',
  });
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <style>{fontCss}</style>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" dangerouslySetInnerHTML={{__html: svg}} />
      <Caption t={t} y={shot.capY} red={t >= 23.5 && t < 28.1} />
      <Audio src={staticFile('milo2.mp3')} />
      {SFX.map(([f, s, v], k) => (
        <Sequence key={k} from={Math.round(s * MILO_FPS)}>
          <Audio src={staticFile(f)} volume={v} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
};
export const MILO2_FRAMES = Math.round(DURATION * MILO_FPS);
