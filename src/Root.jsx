import React from "react";
import { Composition } from "remotion";
import { PoonLim } from "./PoonLim.jsx";

export const RemotionRoot = () => (
  <Composition
    id="PoonLim"
    component={PoonLim}
    durationInFrames={1800}
    fps={30}
    width={1080}
    height={1920}
  />
);
