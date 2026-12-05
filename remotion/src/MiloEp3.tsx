// @milozero_ — Episódio 3. Vozes separadas (Milo, Skye, Jade, Gabby) já misturadas em milo3-mix.mp3.
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, Sequence, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
// @ts-ignore
import {buildMilo} from './milo-art';
import CAP from './milo3-captions.json';
import CFG from './milo3-config.json';

const FPS = 30;
const DURATION = (CAP as any).total as number;
const INS = (CAP as any).ins as Record<string, number>;
const FOLL = (CFG as any).foll as number;
type Shot = {name: string; start: number; end: number; capY: number};
const SHOTS: Shot[] = [
  {name: 'midnight', start: 0, end: 4.05, capY: 1560},
  {name: 'almost', start: 4.05, end: 6.95, capY: 1700},
  {name: 'walk', start: 6.95, end: 9.05, capY: 560},
  {name: 'cafe', start: 9.05, end: 13.0, capY: 1800},
  {name: 'fake', start: 13.0, end: 17.85, capY: 1650},
  {name: 'stare', start: 17.85, end: 21.45, capY: 1100},
  {name: 'phoneUp', start: 21.45, end: 23.95, capY: 600},
  {name: 'comments', start: 23.95, end: 26.05, capY: 1780},
  {name: 'singerIn', start: 26.05, end: 27.9, capY: 1500},
  {name: 'sing', start: 27.9, end: 31.55, capY: 1600},
  {name: 'skyeLose', start: 31.55, end: 33.95, capY: 1100},
  {name: 'jadeSmile', start: 33.95, end: 37.75, capY: 1100},
  {name: 'end', start: 37.75, end: DURATION, capY: 1560},
];
const fontCss = `@font-face{font-family:A;src:url(${staticFile('fonts/anton.woff2')}) format('woff2');}`;
function useFonts() {
  const [h] = useState(() => delayRender('fontes'));
  useEffect(() => {
    const a = new FontFace('A', `url(${staticFile('fonts/anton.woff2')})`);
    a.load().then((f) => { (document as any).fonts.add(f); continueRender(h); });
  }, [h]);
}
type Line = {start: number; end: number; chunks: string[]; times: number[]; who: string};
const LINES = (CAP as any).lines as Line[];
const HL: Record<string, string> = {skye: '#ff4a5a', jade: '#1fd07a', gabby: '#ff6fa8'};
function Caption({t, y}: {t: number; y: number}) {
  const cands = LINES.filter((l) => t >= l.start && t < l.end);
  const line = cands[cands.length - 1];
  if (!line) return null;
  let i = 0;
  for (let k = 0; k < line.times.length; k++) if (t >= line.times[k]) i = k;
  const local = t - line.times[i];
  const scale = local < 0.1 ? 1.22 - (local / 0.1) * 0.22 : 1;
  const mi = LINES.filter((l) => l.who === 'milo').indexOf(line);
  const hl = line.who !== 'milo' ? HL[line.who] : mi % 2 ? '#4cc3f0' : '#f6c744';
  const base = '#ffffff';
  const parts = line.chunks[i].split('*');
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
      <g transform={`translate(540 ${y}) scale(${scale}) translate(-540 ${-y})`}>
        <text x={540} y={y} fontFamily="A" fontSize={124} textAnchor="middle" stroke="#141019" strokeWidth={24} paintOrder="stroke fill" strokeLinejoin="round">
          {parts.map((p, k) => <tspan key={k} fill={k % 2 === 1 ? hl : base}>{p}</tspan>)}
        </text>
      </g>
    </svg>
  );
}
const COMMENTS = (CFG as any).comments as [string, string][];
const SFX: [string, number, number][] = [
  ['sfx-clock.wav', 0.0, 0.35], ['sfx-alarm.wav', 2.85, 0.35], ['sfx-erase.wav', 3.0, 0.6], ['sfx-boom.wav', 3.05, 0.5],
  ['sfx-ding.wav', 5.6, 0.4], ['sfx-steps.wav', 6.95, 0.6],
  ['sfx-ding.wav', 9.45, 0.3], ['sfx-steps.wav', 10.75, 0.5], ['sfx-alarm.wav', 11.45, 0.2], ['sfx-boom2.wav', 11.5, 0.4],
  ['sfx-whoosh.wav', 13.0, 0.3], ['sfx-boom.wav', 15.6, 0.5], ['sfx-boom2.wav', 16.6, 0.35],
  ['sfx-whoosh.wav', 21.45, 0.25], ['sfx-riser.wav', 21.9, 0.25], ['sfx-boom.wav', 23.4, 0.45],
  ...COMMENTS.map((_, i) => ['sfx-pop.wav', 24.05 + i * 0.28, 0.5] as [string, number, number]),
  ['sfx-steps.wav', 26.05, 0.4], ['sfx-riser.wav', 26.4, 0.2],
  ['sfx-tick.wav', 31.6, 0.3], ['sfx-tick.wav', 31.9, 0.3], ['sfx-tick.wav', 32.2, 0.3], ['sfx-tick.wav', 32.5, 0.3], ['sfx-tick.wav', 32.8, 0.3], ['sfx-tick.wav', 33.1, 0.3], ['sfx-tick.wav', 33.4, 0.3],
  ['sfx-ding.wav', 34.0, 0.3], ['sfx-whoosh.wav', 37.75, 0.3], ['sfx-pop.wav', 40.3, 0.5],
];
const BGS = {street: staticFile('bg3d/street-night.png'), hallway: staticFile('bg3d/hallway.png'), cafe: staticFile('bg3d/cafe.png')};
function useBgs() {
  const [h] = useState(() => delayRender('fundos 3D'));
  useEffect(() => {
    Promise.all(Object.values(BGS).map((u) => new Promise((r) => { const i = new Image(); i.onload = r; i.onerror = r; i.src = u; }))).then(() => continueRender(h));
  }, [h]);
}
export const MiloEp3: React.FC = () => {
  useFonts();
  useBgs();
  const t = useCurrentFrame() / FPS;
  const shot = SHOTS.find((s) => t >= s.start && t < s.end) ?? SHOTS[SHOTS.length - 1];
  const talk = LINES.filter((l) => t >= l.start && t < l.end).pop();
  const svg = buildMilo(shot.name, t - shot.start, shot.end - shot.start, {
    day: 3, left: 28, foll: FOLL, foll0: FOLL, follPop: -1, gt: t, posts: 3,
    talker: talk ? (talk.who === 'milo' ? 'milo' : talk.who) : null,
    bgs: BGS, comments: COMMENTS, singer: (CFG as any).singer,
    cstart: 40.25 - 37.75, cbox: 'Comment "I\'M REAL"…',
  });
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <style>{fontCss}</style>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" dangerouslySetInnerHTML={{__html: svg}} />
      <Caption t={t} y={shot.capY} />
      <Audio src={staticFile('milo3-mix.mp3')} />
      <Sequence from={Math.round(INS.gabby3 * FPS)}><Audio src={staticFile('sfx-riser.wav')} volume={0.12} /></Sequence>
      {SFX.map(([f, s, v], k) => (<Sequence key={k} from={Math.round(s * FPS)}><Audio src={staticFile(f)} volume={v} /></Sequence>))}
    </AbsoluteFill>
  );
};
export const MILO3_FRAMES = Math.ceil(DURATION * FPS);
