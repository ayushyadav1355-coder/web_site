import { useStudio } from '../../context/StudioContext';

export function GrainOverlay() {
  const { enableGrain } = useStudio();
  if (!enableGrain) return null;

  return (
    <div
      aria-hidden="true"
      className="gr-grain pointer-events-none fixed inset-0 z-[90] opacity-[0.045] mix-blend-overlay"
    />
  );
}
