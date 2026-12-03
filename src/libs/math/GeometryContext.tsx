import React, {createContext, useContext} from 'react';

export interface GeometryContextValue {
  xDomain: [number, number];
  yDomain: [number, number];
  viewBoxWidth: number;
  viewBoxHeight: number;
  pxPerUnit: number;
  plotBounds: {
    left: number;
    right: number;
    top: number;
    bottom: number;
  };
  toSvgX: (x: number) => number;
  toSvgY: (y: number) => number;
}

export const GeometryContext = createContext<GeometryContextValue | null>(null);

export const useGeometryCanvas = (): GeometryContextValue => {
  const ctx = useContext(GeometryContext);
  if (!ctx) {
    throw new Error('useGeometryCanvas must be used inside <GeometryCanvas>.');
  }
  return ctx;
};
