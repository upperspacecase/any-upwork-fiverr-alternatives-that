"use client";

import { Player } from "@remotion/player";
import { Demo } from "@/remotion/Demo";

export default function HeroDemo() {
  return (
    <div className="w-full overflow-hidden rounded-2xl border border-rule bg-white shadow-[0_30px_80px_-30px_rgba(10,10,10,0.18)]">
      <Player
        component={Demo}
        durationInFrames={180}
        fps={30}
        compositionWidth={1280}
        compositionHeight={800}
        autoPlay
        loop
        controls={false}
        clickToPlay={false}
        doubleClickToFullscreen={false}
        style={{
          width: "100%",
          height: "auto",
          display: "block",
        }}
      />
    </div>
  );
}
