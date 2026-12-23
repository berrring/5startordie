import * as THREE from 'three';

export type CameraViewMode = 'CHASE_CLOSE' | 'CHASE_FAR' | 'HOOD';

function normalizeAngle(angle: number): number {
  let a = angle;
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

export class CameraRig {
  private readonly camera: THREE.PerspectiveCamera;
  private chaseHeading = 0;
  private currentPos = new THREE.Vector3(0, 8, -14);
  private currentLook = new THREE.Vector3(0, 1.5, 4);
  private currentFov = 58;
  private shakeTrauma = 0;
  private menuAngle = 0.45;
  private bobPhase = 0;
  public viewMode: CameraViewMode = 'CHASE_CLOSE';

  constructor(camera: THREE.PerspectiveCamera) {
    this.camera = camera;
  }

  cycleViewMode(): CameraViewMode {
    const order: CameraViewMode[] = ['CHASE_CLOSE', 'CHASE_FAR', 'HOOD'];
    const idx = order.indexOf(this.viewMode);
    this.viewMode = order[(idx + 1) % order.length];
    return this.viewMode;
  }

  getViewModeLabel(): string {
    return this.viewMode === 'CHASE_CLOSE'
      ? 'CLOSE CHASE'
      : this.viewMode === 'CHASE_FAR'
        ? 'FAR CHASE'
        : 'HOOD CAM';
  }

  snapBehind(targetPos: THREE.Vector3, heading: number): void {
    this.chaseHeading = heading;
    const sinH = Math.sin(heading);
    const cosH = Math.cos(heading);
    this.currentPos.set(
      targetPos.x - sinH * 10.6,
      targetPos.y + 4.9,
      targetPos.z - cosH * 10.6
    );
    this.currentLook.set(
      targetPos.x + sinH * 6.5,
      targetPos.y + 1.5,
      targetPos.z + cosH * 6.5
    );
    this.camera.position.copy(this.currentPos);
    this.camera.lookAt(this.currentLook);
  }

  addShake(intensity: number): void {
    this.shakeTrauma = Math.min(1, this.shakeTrauma + intensity);
  }

  updateMenuOrbit(dt: number, targetPos: THREE.Vector3): void {
    this.menuAngle += dt * 0.14;
    const radius = 11.2;
    const desiredPosX = targetPos.x + Math.sin(this.menuAngle) * radius;
    const desiredPosZ = targetPos.z + Math.cos(this.menuAngle) * radius;
    const desiredPosY = 3.45 + Math.sin(this.menuAngle * 1.4) * 0.35;

    const blend = 1 - Math.exp(-3.0 * dt);
    this.currentPos.x += (desiredPosX - this.currentPos.x) * blend;
    this.currentPos.y += (desiredPosY - this.currentPos.y) * blend;
    this.currentPos.z += (desiredPosZ - this.currentPos.z) * blend;

    this.currentLook.x += (targetPos.x - this.currentLook.x) * blend;
    this.currentLook.y += (targetPos.y + 1.25 - this.currentLook.y) * blend;
    this.currentLook.z += (targetPos.z - this.currentLook.z) * blend;

    this.currentFov += (54 - this.currentFov) * blend;
    this.camera.fov = this.currentFov;
    this.camera.updateProjectionMatrix();

    this.camera.position.copy(this.currentPos);
    this.camera.lookAt(this.currentLook);
  }

  updateChase(
    dt: number,
    targetPos: THREE.Vector3,
    heading: number,
    speedMs: number,
    isBoosting = false,
    vx = 0,
    vz = 0
  ): void {
    const speedRatio = Math.min(1, Math.abs(speedMs) / 48);

    // Subtle suspension road ripple + turbo jitter
    this.bobPhase += dt * (4.8 + speedRatio * 14.0 + (isBoosting ? 8.0 : 0));
    const bobY = Math.sin(this.bobPhase) * (0.04 * speedRatio + (isBoosting ? 0.025 : 0));

    // HOOD CAM view
    if (this.viewMode === 'HOOD') {
      const sinH = Math.sin(heading);
      const cosH = Math.cos(heading);
      const targetFov = Math.min(84, 62 + speedRatio * 12 + (isBoosting ? 10 : 0));
      this.currentFov += (targetFov - this.currentFov) * (1 - Math.exp(-8 * dt));
      if (Math.abs(this.camera.fov - this.currentFov) > 0.02) {
        this.camera.fov = this.currentFov;
        this.camera.updateProjectionMatrix();
      }
      let sx = 0;
      let sy = 0;
      if (this.shakeTrauma > 0.001 || isBoosting) {
        const mag = this.shakeTrauma * this.shakeTrauma * 0.25 + (isBoosting ? 0.022 : 0);
        sx = (Math.random() * 2 - 1) * mag;
        sy = (Math.random() * 2 - 1) * mag;
        this.shakeTrauma = Math.max(0, this.shakeTrauma - dt * 2.8);
      }
      this.camera.position.set(
        targetPos.x + sinH * 1.15 + sx,
        targetPos.y + 1.32 + bobY * 0.4 + sy,
        targetPos.z + cosH * 1.15
      );
      this.camera.lookAt(
        targetPos.x + sinH * 24,
        targetPos.y + 1.12,
        targetPos.z + cosH * 24
      );
      return;
    }

    // Blend chase heading smoothly toward actual travel velocity when moving fast (cinematic drift swing!)
    let targetAngle = heading;
    const velSpeed = Math.hypot(vx, vz);
    if (velSpeed > 8.5) {
      const velAngle = Math.atan2(vx, vz);
      const forwardDot = Math.sin(heading) * (vx / velSpeed) + Math.cos(heading) * (vz / velSpeed);
      if (forwardDot > 0.25) {
        const velDiff = normalizeAngle(velAngle - heading);
        targetAngle = heading + velDiff * 0.48;
      }
    }
    const diff = normalizeAngle(targetAngle - this.chaseHeading);
    const headingRate = 1 - Math.exp((isBoosting ? -7.2 : -5.8) * dt);
    this.chaseHeading += diff * headingRate;

    const sinH = Math.sin(this.chaseHeading);
    const cosH = Math.cos(this.chaseHeading);

    const isClose = this.viewMode === 'CHASE_CLOSE';
    const followDist = (isClose ? 7.3 : 10.2) + speedRatio * (isClose ? 1.9 : 2.1) + (isBoosting ? 0.7 : 0);
    const followHeight = (isClose ? 2.85 : 4.25) + speedRatio * 0.25 + bobY;

    const desiredPosX = targetPos.x - sinH * followDist;
    const desiredPosY = targetPos.y + followHeight;
    const desiredPosZ = targetPos.z - cosH * followDist;

    const posBlend = 1 - Math.exp(-9.5 * dt);
    this.currentPos.x += (desiredPosX - this.currentPos.x) * posBlend;
    this.currentPos.y += (desiredPosY - this.currentPos.y) * posBlend;
    this.currentPos.z += (desiredPosZ - this.currentPos.z) * posBlend;

    const lookAhead = 6.8 + speedRatio * 4.6 + (isBoosting ? 2.0 : 0);
    const desiredLookX = targetPos.x + Math.sin(heading) * lookAhead;
    const desiredLookY = targetPos.y + (isClose ? 1.2 : 1.45);
    const desiredLookZ = targetPos.z + Math.cos(heading) * lookAhead;

    const lookBlend = 1 - Math.exp(-11.5 * dt);
    this.currentLook.x += (desiredLookX - this.currentLook.x) * lookBlend;
    this.currentLook.y += (desiredLookY - this.currentLook.y) * lookBlend;
    this.currentLook.z += (desiredLookZ - this.currentLook.z) * lookBlend;

    // Velocity-based FOV boost (56° -> 72°) + instant turbo kick (+10° -> 82°)
    const targetFov = Math.min(82, 56 + speedRatio * 16 + (isBoosting ? 10 : 0));
    const fovBlend = 1 - Math.exp((isBoosting ? -8.5 : -5.2) * dt);
    this.currentFov += (targetFov - this.currentFov) * fovBlend;
    if (Math.abs(this.camera.fov - this.currentFov) > 0.02) {
      this.camera.fov = this.currentFov;
      this.camera.updateProjectionMatrix();
    }

    // Damped collision screen-shake + subtle turbo vibration
    let shakeX = 0;
    let shakeY = 0;
    if (this.shakeTrauma > 0.001 || isBoosting) {
      const mag = this.shakeTrauma * this.shakeTrauma * 0.62 + (isBoosting ? 0.042 : 0);
      shakeX = (Math.random() * 2 - 1) * mag;
      shakeY = (Math.random() * 2 - 1) * mag;
      this.shakeTrauma = Math.max(0, this.shakeTrauma - dt * 2.8);
    }

    this.camera.position.set(
      this.currentPos.x + shakeX,
      this.currentPos.y + shakeY,
      this.currentPos.z
    );
    this.camera.lookAt(
      this.currentLook.x + shakeX * 0.45,
      this.currentLook.y + shakeY * 0.45,
      this.currentLook.z
    );
  }
}
