import { WebGLAuroraCanvas } from '../../../../../components/composites';

export function HeroBackdrop() {
  return (
    <div className="hero-backdrop" aria-hidden="true">
      <div className="hero-webgl-wrap">
        <WebGLAuroraCanvas />
      </div>
      <div className="hero-aurora-layer">
        <span className="aurora-orb aurora-orb--cyan" />
        <span className="aurora-orb aurora-orb--magenta" />
        <span className="aurora-orb aurora-orb--violet" />
      </div>
      <div className="hero-grid-zone">
        <div className="hero-grid-mesh" />
        <div className="hero-grid-sweep" />
      </div>
    </div>
  );
}
