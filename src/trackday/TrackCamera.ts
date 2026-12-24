import * as THREE from 'three';

export type TrackCamMode = 'CHASE_CLOSE' | 'CHASE_FAR' | 'LOW_BUMPER' | 'HOOD';

function normAngle(a: number): number {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

export class TrackCamera {
  private readonly camera: THREE.PerspectiveCamera;
  public mode: TrackCamMode = 'CHASE_CLOSE';
  public photoMode = false;
  public frozen = false;

  private chaseHeading = 0;
  private curPos = new THREE.Vector3();
  private curLook = new THREE.Vector3();
  private curFov = 56;
  private shakeTrauma = 0;

  // Photo / Free Orbit state
  private orbitYaw = 0.55;
  private orbitPitch = 0.28;
  private orbitDist = 6.4;
  private dragging = false;
  private lastX = 0;
  private lastY = 0;

  private readonly onDownBound = (e: PointerEvent) => {
    if (!this.photoMode) return;
    if ((e.target as HTMLElement)?.closest('.td-panel, .td-pause, .td-mixer')) return;
    this.dragging = true;
    this.lastX = e.clientX;
    this.lastY = e.clientY;
  };
  private readonly onMoveBound = (e: PointerEvent) => {
    if (!this.photoMode || !this.dragging) return;
    const dx = e.clientX - this.lastX;
    const dy = e.clientY - this.lastY;
    this.lastX = e.clientX;
    this.lastY = e.clientY;
    this.orbitYaw -= dx * 0.0065;
    this.orbitPitch = Math.max(0.06, Math.min(1.18, this.orbitPitch + dy * 0.0055));
  };
  private readonly onUpBound = () => {
    this.dragging = false;
  };
  private readonly onWheelBound = (e: WheelEvent) => {
    if (!this.photoMode) return;
    this.orbitDist = Math.max(3.2, Math.min(14.0, this.orbitDist + e.deltaY * 0.0045));
  };

  constructor(camera: THREE.PerspectiveCamera) {
    this.camera = camera;
    window.addEventListener('pointerdown', this.onDownBound);
    window.addEventListener('pointermove', this.onMoveBound);
    window.addEventListener('pointerup', this.onUpBound);
    window.addEventListener('wheel', this.onWheelBound, { passive: true });
  }

  cycleMode(): TrackCamMode {
    const order: TrackCamMode[] = ['CHASE_CLOSE', 'CHASE_FAR', 'LOW_BUMPER', 'HOOD'];
    this.mode = order[(order.indexOf(this.mode) + 1) % order.length];
    return this.mode;
  }

  getModeLabel(): string {
    if (this.photoMode) return this.frozen ? 'PHOTO (FROZEN)' : 'PHOTO ORBIT';
    return this.mode === 'CHASE_CLOSE'
      ? 'CHASE CLOSE'
      : this.mode === 'CHASE_FAR'
        ? 'CHASE FAR'
        : this.mode === 'LOW_BUMPER'
          ? 'LOW BUMPER'
          : 'HOOD';
  }

  togglePhotoMode(heading: number): boolean {
    this.photoMode = !this.photoMode;
    if (this.photoMode) {
      this.orbitYaw = heading + Math.PI + 0.55;
      this.orbitPitch = 0.24;
      this.orbitDist = 6.2;
      this.curFov = 46;
      this.camera.fov = 46;
      this.camera.updateProjectionMatrix();
    } else {
      this.frozen = false;
    }
    return this.photoMode;
  }

  snapBehind(pos: THREE.Vector3, heading: number): void {
    this.chaseHeading = heading;
    const s = Math.sin(heading);
    const c = Math.cos(heading);
    this.curPos.set(pos.x - s * 7.2, pos.y + 2.65, pos.z - c * 7.2);
    this.curLook.set(pos.x + s * 6.5, pos.y + 1.1, pos.z + c * 6.5);
    this.camera.position.copy(this.curPos);
    this.camera.lookAt(this.curLook);
  }

  addShake(intensity: number): void {
    this.shakeTrauma = Math.min(1, this.shakeTrauma + intensity);
  }

  update(
    dt: number,
    pos: THREE.Vector3,
    heading: number,
    vx: number,
    vz: number,
    isBoosting: boolean
  ): void {
    if (this.photoMode) {
      const tx = pos.x + Math.sin(this.orbitYaw) * Math.cos(this.orbitPitch) * this.orbitDist;
      const ty = pos.y + 0.85 + Math.sin(this.orbitPitch) * this.orbitDist;
      const tz = pos.z + Math.cos(this.orbitYaw) * Math.cos(this.orbitPitch) * this.orbitDist;
      const b = 1 - Math.exp(-10 * dt);
      this.curPos.lerp(new THREE.Vector3(tx, ty, tz), b);
      this.curLook.lerp(new THREE.Vector3(pos.x, pos.y + 0.78, pos.z), b);
      this.camera.position.copy(this.curPos);
      this.camera.lookAt(this.curLook);
      return;
    }

    const speed = Math.hypot(vx, vz);
    const ratio = Math.min(1, speed / 75);

    if (this.mode === 'HOOD') {
      const s = Math.sin(heading), c = Math.cos(heading);
      this.curFov += (Math.min(82, 62 + ratio * 12 + (isBoosting ? 8 : 0)) - this.curFov) * (1 - Math.exp(-7 * dt));
      this.camera.fov = this.curFov;
      this.camera.updateProjectionMatrix();
      this.camera.position.set(pos.x + s * 0.9, pos.y + 1.24, pos.z + c * 0.9);
      this.camera.lookAt(pos.x + s * 28, pos.y + 0.98, pos.z + c * 28);
      return;
    }

    // Velocity-aligned drift chase angle
    let targetAngle = heading;
    if (speed > 10) {
      const velAngle = Math.atan2(vx, vz);
      if (Math.sin(heading) * (vx / speed) + Math.cos(heading) * (vz / speed) > 0.2) {
        targetAngle = heading + normAngle(velAngle - heading) * 0.45;
      }
    }
    this.chaseHeading += normAngle(targetAngle - this.chaseHeading) * (1 - Math.exp(-6.5 * dt));

    const s = Math.sin(this.chaseHeading);
    const c = Math.cos(this.chaseHeading);
    const dist =
      this.mode === 'LOW_BUMPER' ? 4.8 + ratio * 0.8 :
      this.mode === 'CHASE_FAR' ? 9.8 + ratio * 1.9 :
      6.9 + ratio * 1.6 + (isBoosting ? 0.6 : 0);
    const height =
      this.mode === 'LOW_BUMPER' ? 1.22 :
      this.mode === 'CHASE_FAR' ? 3.85 + ratio * 0.25 :
      2.55 + ratio * 0.22;

    const b = 1 - Math.exp(-10 * dt);
    this.curPos.x += (pos.x - s * dist - this.curPos.x) * b;
    this.curPos.y += (pos.y + height - this.curPos.y) * b;
    this.curPos.z += (pos.z - c * dist - this.curPos.z) * b;

    const ahead = this.mode === 'LOW_BUMPER' ? 16 : 8.5 + ratio * 4.5;
    this.curLook.x += (pos.x + Math.sin(heading) * ahead - this.curLook.x) * b;
    this.curLook.y += (pos.y + (this.mode === 'LOW_BUMPER' ? 0.72 : 1.05) - this.curLook.y) * b;
    this.curLook.z += (pos.z + Math.cos(heading) * ahead - this.curLook.z) * b;

    const targetFov = Math.min(82, 54 + ratio * 18 + (isBoosting ? 10 : 0));
    this.curFov += (targetFov - this.curFov) * (1 - Math.exp(-6.5 * dt));
    if (Math.abs(this.camera.fov - this.curFov) > 0.02) {
      this.camera.fov = this.curFov;
      this.camera.updateProjectionMatrix();
    }

    let sx = 0, sy = 0;
    if (this.shakeTrauma > 0.001 || isBoosting) {
      const m = this.shakeTrauma * this.shakeTrauma * 0.42 + (isBoosting ? 0.028 : 0);
      sx = (Math.random() * 2 - 1) * m;
      sy = (Math.random() * 2 - 1) * m;
      this.shakeTrauma = Math.max(0, this.shakeTrauma - dt * 2.8);
    }
    this.camera.position.set(this.curPos.x + sx, this.curPos.y + sy, this.curPos.z);
    this.camera.lookAt(this.curLook.x + sx * 0.4, this.curLook.y + sy * 0.4, this.curLook.z);
  }

  dispose(): void {
    window.removeEventListener('pointerdown', this.onDownBound);
    window.removeEventListener('pointermove', this.onMoveBound);
    window.removeEventListener('pointerup', this.onUpBound);
    window.removeEventListener('wheel', this.onWheelBound);
  }
}
