import { Composition } from 'remotion';
import { Video, DURACION } from './Video.jsx';
import { Video2, DURACION2 } from './Video2.jsx';
export const Root = () => <>
  <Composition id="gestix" component={Video} durationInFrames={DURACION} fps={60} width={1080} height={1920} />
  <Composition id="gestix2" component={Video2} durationInFrames={DURACION2} fps={60} width={1080} height={1920} />
</>;
