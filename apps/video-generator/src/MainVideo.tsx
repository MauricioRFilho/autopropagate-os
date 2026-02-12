import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';

export const MainVideo: React.FC<{ title: string; description: string }> = ({
  title,
  description,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = Math.min(1, frame / 30);

  return (
    <AbsoluteFill style={{ backgroundColor: 'white', justifyContent: 'center', alignItems: 'center' }}>
      <div style={{ opacity, fontSize: 80, textAlign: 'center' }}>
        <h1 style={{ color: 'black' }}>{title}</h1>
        <p style={{ fontSize: 40, color: '#555' }}>{description}</p>
      </div>
    </AbsoluteFill>
  );
};
