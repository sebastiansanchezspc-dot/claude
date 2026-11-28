import { Composition } from 'remotion';
import { Video, DURACION } from './Video.jsx';
export const Root = () => <Composition id="gestix" component={Video} durationInFrames={DURACION} fps={60} width={1080} height={1920} />;
