import React from 'react';
import {Composition} from 'remotion';
import {
  DefiniteIntegral,
  PROBABILITY_STATS_DURATION_FRAMES,
  ProbabilityStatisticsPresentation,
} from './examples';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="ProbabilityStatisticsPresentation"
        component={ProbabilityStatisticsPresentation}
        durationInFrames={PROBABILITY_STATS_DURATION_FRAMES}
        fps={30}
        width={1920}
        height={1080}
      />
      <Composition
        id="DefiniteIntegral"
        component={DefiniteIntegral}
        durationInFrames={180}
        fps={30}
        width={1920}
        height={1080}
      />
    </>
  );
};
