import React from "react";
import {Composition} from "remotion";
import {EduneerAd} from "./EduneerAd";
import {FPS, HEIGHT, TOTAL_FRAMES, WIDTH} from "./theme";

export const Root: React.FC = () => {
	return (
		<Composition
			id="Main"
			component={EduneerAd}
			durationInFrames={TOTAL_FRAMES}
			fps={FPS}
			width={WIDTH}
			height={HEIGHT}
		/>
	);
};
