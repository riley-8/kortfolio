export interface ScrollState {
  progress: number;
  velocity: number;
  direction: "up" | "down";
}

export interface CameraState {
  position: [number, number, number];
  target: [number, number, number];
  fov: number;
  rotation: [number, number, number];
}

export type PageRoute = "home" | "professional" | "kreative";