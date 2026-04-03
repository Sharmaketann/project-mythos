import "./index.css";
import { Composition } from "remotion";
import { LeverageInfoGraphic } from "./LeverageInfoGraphic";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="LeveragePost"
        component={LeverageInfoGraphic}
        durationInFrames={1}
        fps={30}
        width={1080}
        height={1400}
      />
    </>
  );
};
