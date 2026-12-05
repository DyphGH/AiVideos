// Stories da @milozero_ (formato caiozerinho)
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, Sequence, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
// @ts-ignore
import {buildMilo} from './milo-art';

const fontCss = `@font-face{font-family:A;src:url(${staticFile('fonts/anton.woff2')}) format('woff2');}`;
function useFonts() {
  const [h] = useState(() => delayRender('fontes'));
  useEffect(() => {
    const a = new FontFace('A', `url(${staticFile('fonts/anton.woff2')})`);
    a.load().then((f) => { (document as any).fonts.add(f); continueRender(h); });
  }, [h]);
}
export type StoryProps = {shot: string; day: number; left: number; foll: number; hud?: boolean; giantName?: string; dur?: number; sfx?: boolean; milestone?: number; step?: number};
export const MiloStory: React.FC<StoryProps> = (p) => {
  useFonts();
  const t = useCurrentFrame() / 30;
  const svg = buildMilo(p.shot, t, p.dur ?? 6, {day: p.day, left: p.left, foll: p.foll, follPop: -1, gt: t, hud: p.hud, giantName: p.giantName, noFoll: true, noCam: true, milestone: p.milestone, step: p.step});
  return (
    <AbsoluteFill style={{backgroundColor: '#000'}}>
      <style>{fontCss}</style>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" dangerouslySetInnerHTML={{__html: svg}} />
      {p.sfx ? (<><Sequence from={0}><Audio src={staticFile('sfx-riser.wav')} volume={0.3} /></Sequence><Sequence from={26}><Audio src={staticFile('sfx-boom.wav')} volume={0.7} /></Sequence><Sequence from={78}><Audio src={staticFile('sfx-whoosh.wav')} volume={0.4} /></Sequence></>) : null}
    </AbsoluteFill>
  );
};
