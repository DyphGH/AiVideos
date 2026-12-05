// @milozero_ — story de agradecimento por marco de seguidores, com voz e legendas sincronizadas
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, Sequence, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
// @ts-ignore
import {buildMilo} from './milo-art';
import CAP1000 from './milo-1000-captions.json';

const CAPS: Record<string, any> = {'1000': CAP1000};
const fontCss = `@font-face{font-family:A;src:url(${staticFile('fonts/anton.woff2')}) format('woff2');}`;
function useFonts() {
  const [h] = useState(() => delayRender('fontes'));
  useEffect(() => {
    const a = new FontFace('A', `url(${staticFile('fonts/anton.woff2')})`);
    a.load().then((f) => { (document as any).fonts.add(f); continueRender(h); });
  }, [h]);
}
type Line = {start: number; end: number; chunks: string[]; times: number[]};
export type MilestoneProps = {milestone: number; day: number; left: number; audio: string; dur: number; countFrom: number; countEnd: number; popAt: number};

export const MiloMilestone: React.FC<MilestoneProps> = (p) => {
  useFonts();
  const t = useCurrentFrame() / 30;
  const lines = (CAPS[String(p.milestone)].lines as Line[]);
  const svg = buildMilo('milestone', t, p.dur, {day: p.day, left: p.left, foll: p.milestone, follPop: -1, gt: t, hud: true, noFoll: true, noCam: true, milestone: p.milestone, step: 1000, noLine: true, countFrom: p.countFrom, countEnd: p.countEnd, popAt: p.popAt});
  // cada linha fica até começar a seguinte (sem piscar nas pausas)
  const li = lines.findIndex((l, k) => t >= l.start && t < (lines[k + 1]?.start ?? p.dur + 1));
  let cap: React.ReactNode = null;
  if (li >= 0) {
    const line = lines[li];
    let i = 0;
    for (let k = 0; k < line.times.length; k++) if (t >= line.times[k]) i = k;
    const local = t - line.times[i], scale = local < 0.1 ? 1.22 - (local / 0.1) * 0.22 : 1, y = 1560;
    const hl = li % 2 ? '#4cc3f0' : '#f6c744';
    cap = (
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <g transform={`translate(540 ${y}) scale(${scale}) translate(-540 ${-y})`}>
          <text x={540} y={y} fontFamily="A" fontSize={120} textAnchor="middle" stroke="#141019" strokeWidth={22} paintOrder="stroke fill" strokeLinejoin="round">
            {line.chunks[i].split('*').map((s, k) => <tspan key={k} fill={k % 2 ? hl : '#fff'}>{s}</tspan>)}
          </text>
        </g>
      </svg>
    );
  }
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <style>{fontCss}</style>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" dangerouslySetInnerHTML={{__html: svg}} />
      {cap}
      <Audio src={staticFile(p.audio)} />
      <Sequence from={Math.round(p.popAt * 30)}><Audio src={staticFile('sfx-boom.wav')} volume={0.35} /></Sequence>
      <Sequence from={0}><Audio src={staticFile('sfx-riser.wav')} volume={0.12} /></Sequence>
    </AbsoluteFill>
  );
};
