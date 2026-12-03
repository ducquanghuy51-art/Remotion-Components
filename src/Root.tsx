import React from 'react';
import {Composition} from 'remotion';
import {DefiniteIntegral} from './DefiniteIntegral';

// Define the 6-second (180 frames at 30fps) 1920x1080 composition
export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="DefiniteIntegral"
      component={DefiniteIntegral}
      durationInFrames={180}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
