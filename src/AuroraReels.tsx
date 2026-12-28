import React from 'react';
import { AbsoluteFill, Img, Series, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { loadFont as loadPlayfair } from '@remotion/google-fonts/PlayfairDisplay';
import { loadFont as loadInter } from '@remotion/google-fonts/Inter';

const serifa = loadPlayfair('normal', { weights: ['600'], subsets: ['latin'] }).fontFamily;
const sans = loadInter('normal', { weights: ['400', '800'], subsets: ['latin'] }).fontFamily;

const COR = { grafite: '#141716', musgo: '#1E352F', dourado: '#C9A656', claro: '#F4F1EA' };

export type CenaRoteiro = {
  texto: string;
  destaque?: string;
  duracaoSegundos: number;
  pausaFinalSegundos?: number;
  autor?: 'DAVID' | 'PAULA' | 'AMBOS' | null;
};

export const framesDaCena = (c: CenaRoteiro, fps: number) =>
  Math.max(1, Math.round((c.duracaoSegundos + (c.pausaFinalSegundos || 0)) * fps));

const Foto: React.FC<{ arquivo: string; lado?: 'left' | 'right'; entrada: number }> = ({ arquivo, lado, entrada }) => (
  <Img
    src={staticFile(arquivo)}
    style={{
      position: 'absolute',
      bottom: 0,
      ...(lado ? { [lado]: 0, maxWidth: '50%' } : { maxWidth: '90%' }),
      maxHeight: '52%',
      filter: 'grayscale(100%) contrast(118%)',
      transform: `translateY(${(1 - entrada) * 350}px)`,
    }}
  />
);

const Cena: React.FC<{ cena: CenaRoteiro; indice: number }> = ({ cena, indice }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const texto = spring({ frame, fps, config: { damping: 14, stiffness: 180 } });
  const foto = spring({ frame: frame - 3, fps, config: { damping: 15, stiffness: 140 } });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: cena.autor ? COR.musgo : indice % 2 ? '#1B1F1E' : COR.grafite,
        justifyContent: cena.autor ? 'flex-start' : 'center',
        alignItems: 'center',
        padding: '220px 80px',
      }}
    >
      <div style={{ textAlign: 'center', opacity: texto, transform: `translateY(${(1 - texto) * 40}px)` }}>
        <p style={{ fontFamily: serifa, fontWeight: 600, fontSize: cena.autor ? 58 : 68, lineHeight: 1.2, color: COR.claro, margin: 0 }}>
          {cena.texto}
        </p>
        {cena.destaque && (
          <div style={{ marginTop: 28, display: 'inline-block', padding: '12px 28px', background: COR.dourado, color: COR.grafite, fontFamily: sans, fontWeight: 800, fontSize: 42, textTransform: 'uppercase' }}>
            {cena.destaque}
          </div>
        )}
      </div>
      {cena.autor === 'DAVID' && <Foto arquivo="david.png" entrada={foto} />}
      {cena.autor === 'PAULA' && <Foto arquivo="paula.png" entrada={foto} />}
      {cena.autor === 'AMBOS' && (
        <>
          <Foto arquivo="david.png" lado="left" entrada={foto} />
          <Foto arquivo="paula.png" lado="right" entrada={foto} />
        </>
      )}
      <div style={{ position: 'absolute', bottom: 45, fontFamily: sans, fontSize: 24, letterSpacing: 3, color: COR.dourado, background: 'rgba(20,23,22,0.85)', padding: '8px 20px', textTransform: 'uppercase' }}>
        Instituto Aurora • Psicanálise Clínica
      </div>
    </AbsoluteFill>
  );
};

export const AuroraReels: React.FC<{ cenas: CenaRoteiro[] }> = ({ cenas }) => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: COR.grafite }}>
      <Series>
        {cenas.map((cena, i) => (
          <Series.Sequence key={i} durationInFrames={framesDaCena(cena, fps)}>
            <Cena cena={cena} indice={i} />
          </Series.Sequence>
        ))}
      </Series>
    </AbsoluteFill>
  );
};
