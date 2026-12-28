import React from 'react';
import { Composition, registerRoot } from 'remotion';
import { AuroraReels, CenaRoteiro, framesDaCena } from './AuroraReels';

const FPS = 30;
const exemplo: CenaRoteiro[] = [{ texto: 'Psicanálise não é', destaque: 'boa vibração.', duracaoSegundos: 2.5 }];

const Root: React.FC = () => (
  <Composition
    id="AuroraReels"
    component={AuroraReels}
    width={1080}
    height={1920}
    fps={FPS}
    durationInFrames={FPS}
    defaultProps={{ cenas: exemplo }}
    calculateMetadata={({ props }) => ({
      durationInFrames: Math.max(1, props.cenas.reduce((t, c) => t + framesDaCena(c, FPS), 0)),
    })}
  />
);

registerRoot(Root);
