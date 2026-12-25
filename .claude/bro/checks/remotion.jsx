import React from "react";
import { AbsoluteFill, Composition, registerRoot, useCurrentFrame } from "remotion";
const S = () => { const f = useCurrentFrame(); return <AbsoluteFill style={{ background: "#17130E", color: "#F7B90A", fontSize: 60, opacity: f / 15 }}>Hello</AbsoluteFill>; };
registerRoot(() => <Composition id="S" component={S} durationInFrames={15} fps={15} width={320} height={240} />);
