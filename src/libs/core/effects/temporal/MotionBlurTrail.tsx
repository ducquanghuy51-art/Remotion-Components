import React from 'react';
import {useRenderCapabilities} from '../../RenderCapabilitiesContext';
import {
  StaticFrameProvider,
  useSafeFrame,
  useSafeVideoConfig,
} from '../../TimelineContext';
import {BaseEffectProps} from '../../timeline/useMotionProgress';

export interface MotionBlurTrailProps extends BaseEffectProps {
  children: React.ReactNode;
  ghostCount?: number;
  stepFrames?: number;
  maxOpacity?: number;
  decay?: number;
  blurPx?: number;
}

export const MotionBlurTrail: React.FC<MotionBlurTrailProps> = ({
  children,
  ghostCount = 4,
  stepFrames = 2,
  maxOpacity = 0.36,
  decay = 0.65,
  blurPx = 0,
  intensity = 1,
  quality,
  staticBehavior,
  disabled = false,
  style,
}) => {
  const currentFrame = useSafeFrame();
  const videoConfig = useSafeVideoConfig();
  const capabilities = useRenderCapabilities();

  const resolvedQuality = quality ?? capabilities.quality;
  const resolvedStaticBehavior = staticBehavior ?? capabilities.staticBehavior;

  if (disabled || capabilities.reducedMotion) {
    return <div style={{position: 'relative', ...style}}>{children}</div>;
  }

  const qualityMaxGhosts =
    resolvedQuality === 'fast' ? 2 : resolvedQuality === 'balanced' ? 5 : 8;
  const effectiveGhosts =
    videoConfig.isStatic &&
    !videoConfig.hasExplicitFrame &&
    resolvedStaticBehavior !== 'final'
      ? 0
      : Math.max(0, Math.min(qualityMaxGhosts, Math.round(ghostCount)));

  const clampedIntensity = Math.max(0, Math.min(1, intensity));
  const safeStep = Math.max(1, stepFrames);
  const ghostOffsets = Array.from(
    {length: effectiveGhosts},
    (_, idx) => effectiveGhosts - idx
  );

  return (
    <div style={{position: 'relative', ...style}}>
      {ghostOffsets.map((k) => {
        const ghostFrame = Math.max(0, currentFrame - k * safeStep);
        const ghostOpacity =
          maxOpacity *
          Math.pow(Math.max(0.1, Math.min(0.95, decay)), k - 1) *
          clampedIntensity;
        const ghostBlur =
          resolvedQuality === 'high' && blurPx > 0
            ? `blur(${(blurPx * k * 0.5).toFixed(1)}px)`
            : undefined;

        return (
          <StaticFrameProvider
            key={`trail-ghost-${k}`}
            frame={ghostFrame}
            fps={videoConfig.fps}
            width={videoConfig.width}
            height={videoConfig.height}
            durationInFrames={videoConfig.durationInFrames}
          >
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                inset: 0,
                opacity: ghostOpacity,
                pointerEvents: 'none',
                filter: ghostBlur,
              }}
            >
              {children}
            </div>
          </StaticFrameProvider>
        );
      })}
      <div style={{position: 'relative', zIndex: 1}}>{children}</div>
    </div>
  );
};
