import React, {createContext, useContext} from 'react';

export interface CoordinateContextValue {
  xDomain: [number, number];
  yDomain: [number, number];
  viewBoxWidth: number;
  viewBoxHeight: number;
  plotBounds: {
    left: number;
    right: number;
    top: number;
    bottom: number;
  };
  toSvgX: (x: number) => number;
  toSvgY: (y: number) => number;
}

export const CoordinateContext = createContext<CoordinateContextValue | null>(null);

export const useCoordinateSystem = (): CoordinateContextValue => {
  const ctx = useContext(CoordinateContext);
  if (!ctx) {
    throw new Error('useCoordinateSystem must be used inside <CoordinatePlane>.');
  }
  return ctx;
};
