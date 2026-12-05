// Clipes de resposta do Milo às respostas das stories
import React, {useEffect, useState} from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, staticFile, useCurrentFrame} from 'remotion';
// @ts-ignore
import {buildMilo} from './milo-art';
const fontCss = `@font-face{font-family:A;src:url(${staticFile('fonts/anton.woff2')}) format('woff2');}`;
export type ReplyProps = {user: string; text: string; audio: string; dur: number; talk: [number, number][]; shout?: string; expr?: string; banner?: string};
export const MiloReply: React.FC<ReplyProps> = (p) => {
  const [h] = useState(() => delayRender('f'));
  useEffect(() => { const a = new FontFace('A', `url(${staticFile('fonts/anton.woff2')})`); a.load().then((f) => { (document as any).fonts.add(f); continueRender(h); }); }, [h]);
  const t = useCurrentFrame() / 30;
  const talking = p.talk.some(([a, b]) => t >= a && t < b);
  const svg = buildMilo('reply', t, p.dur, {day: 2, left: 29, foll: 0, follPop: -1, gt: t, replyUser: p.user, replyText: p.text, talker: talking ? 'milo' : null, noCam: true, shout: p.shout, expr: talking ? (p.expr || 'smile') : 'smile', banner: p.banner});
  return (<AbsoluteFill style={{backgroundColor: '#000'}}><style>{fontCss}</style><svg width={1080} height={1920} viewBox="0 0 1080 1920" dangerouslySetInnerHTML={{__html: svg}} /><Audio src={staticFile(p.audio)} /></AbsoluteFill>);
};
