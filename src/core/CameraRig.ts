import * as THREE from 'three';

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

  constructor(camera: THREE.PerspectiveCamera) {
    this.camera = camera;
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
    isBoosting = false
  ): void {
    // Gentle turn lag so drifting reveals the taxi profile
    const diff = normalizeAngle(heading - this.chaseHeading);
    const headingRate = 1 - Math.exp((isBoosting ? -6.2 : -5.0) * dt);
    this.chaseHeading += diff * headingRate;

    const sinH = Math.sin(this.chaseHeading);
    const cosH = Math.cos(this.chaseHeading);
    const speedRatio = Math.min(1, Math.abs(speedMs) / 38);

    // Subtle suspension road ripple + turbo jitter
    this.bobPhase += dt * (4.6 + speedRatio * 14.0 + (isBoosting ? 8.0 : 0));
    const bobY = Math.sin(this.bobPhase) * (0.045 * speedRatio + (isBoosting ? 0.03 : 0));

    const followDist = 9.6 + speedRatio * 2.4 + (isBoosting ? 0.9 : 0);
    const followHeight = 4.55 + speedRatio * 0.4 + bobY;

    const desiredPosX = targetPos.x - sinH * followDist;
    const desiredPosY = targetPos.y + followHeight;
    const desiredPosZ = targetPos.z - cosH * followDist;

    const posBlend = 1 - Math.exp(-8.5 * dt);
    this.currentPos.x += (desiredPosX - this.currentPos.x) * posBlend;
    this.currentPos.y += (desiredPosY - this.currentPos.y) * posBlend;
    this.currentPos.z += (desiredPosZ - this.currentPos.z) * posBlend;

    const lookAhead = 6.5 + speedRatio * 4.2 + (isBoosting ? 2.0 : 0);
    const desiredLookX = targetPos.x + Math.sin(heading) * lookAhead;
    const desiredLookY = targetPos.y + 1.4;
    const desiredLookZ = targetPos.z + Math.cos(heading) * lookAhead;

    const lookBlend = 1 - Math.exp(-10.5 * dt);
    this.currentLook.x += (desiredLookX - this.currentLook.x) * lookBlend;
    this.currentLook.y += (desiredLookY - this.currentLook.y) * lookBlend;
    this.currentLook.z += (desiredLookZ - this.currentLook.z) * lookBlend;

    // Velocity-based FOV boost (56° -> 70°) + instant turbo kick (+10° -> 80°)
    const targetFov = Math.min(80, 56 + speedRatio * 14 + (isBoosting ? 10 : 0));
    const fovBlend = 1 - Math.exp((isBoosting ? -8.5 : -5.0) * dt);
    this.currentFov += (targetFov - this.currentFov) * fovBlend;
    if (Math.abs(this.camera.fov - this.currentFov) > 0.02) {
      this.camera.fov = this.currentFov;
      this.camera.updateProjectionMatrix();
    }

    // Damped collision screen-shake + subtle turbo vibration
    let shakeX = 0;
    let shakeY = 0;
    if (this.shakeTrauma > 0.001 || isBoosting) {
      const mag = this.shakeTrauma * this.shakeTrauma * 0.65 + (isBoosting ? 0.045 : 0);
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
