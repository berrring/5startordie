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
  private chaseHeading = Math.PI / 2;
  private currentPos = new THREE.Vector3(-18, 4.5, 8);
  private currentLook = new THREE.Vector3(0, 2.0, -4);
  private currentFov = 54;
  private orbitAngle = 0.72;
  private chillPhase = 0;
  public viewMode: CameraViewMode = 'CHASE_CLOSE';

  constructor(camera: THREE.PerspectiveCamera) {
    this.camera = camera;
  }

  cycleViewMode(): CameraViewMode {
    const order: CameraViewMode[] = ['CHASE_CLOSE', 'CHASE_FAR', 'HOOD'];
    this.viewMode = order[(order.indexOf(this.viewMode) + 1) % order.length];
    return this.viewMode;
  }

  snapBehind(targetPos: THREE.Vector3, heading: number): void {
    this.chaseHeading = heading;
    const sinH = Math.sin(heading);
    const cosH = Math.cos(heading);
    this.currentPos.set(targetPos.x - sinH * 8.4, targetPos.y + 3.1, targetPos.z - cosH * 8.4);
    this.currentLook.set(targetPos.x + sinH * 6.5, targetPos.y + 1.35, targetPos.z + cosH * 6.5);
    this.camera.position.copy(this.currentPos);
    this.camera.lookAt(this.currentLook);
  }

  updateTitleOrbit(dt: number, targetPos: THREE.Vector3): void {
    this.orbitAngle += dt * 0.085;
    const desiredPosX = targetPos.x + Math.sin(this.orbitAngle) * 11.8;
    const desiredPosZ = targetPos.z + Math.cos(this.orbitAngle) * 8.4;
    const desiredPosY = 3.15 + Math.sin(this.orbitAngle * 1.3) * 0.35;

    const blend = 1 - Math.exp(-2.2 * dt);
    this.currentPos.x += (desiredPosX - this.currentPos.x) * blend;
    this.currentPos.y += (desiredPosY - this.currentPos.y) * blend;
    this.currentPos.z += (desiredPosZ - this.currentPos.z) * blend;

    this.currentLook.x += (targetPos.x + 2.5 - this.currentLook.x) * blend;
    this.currentLook.y += (targetPos.y + 2.1 - this.currentLook.y) * blend;
    this.currentLook.z += (targetPos.z - 3.0 - this.currentLook.z) * blend;

    this.lerpFov(52, blend);
    this.camera.position.copy(this.currentPos);
    this.camera.lookAt(this.currentLook);
  }

  updateChillDrift(dt: number, targetPos: THREE.Vector3, heading: number): void {
    this.chillPhase += dt * 0.14;
    const sweep = Math.sin(this.chillPhase) * 0.85;
    const angle = heading + Math.PI + sweep;
    const dist = 8.8 + Math.sin(this.chillPhase * 0.7) * 1.6;
    const height = 2.6 + Math.cos(this.chillPhase * 0.5) * 0.65;

    const desiredPosX = targetPos.x + Math.sin(angle) * dist;
    const desiredPosZ = targetPos.z + Math.cos(angle) * dist;
    const desiredPosY = targetPos.y + height;

    const blend = 1 - Math.exp(-2.6 * dt);
    this.currentPos.x += (desiredPosX - this.currentPos.x) * blend;
    this.currentPos.y += (desiredPosY - this.currentPos.y) * blend;
    this.currentPos.z += (desiredPosZ - this.currentPos.z) * blend;

    const lookX = targetPos.x + Math.sin(heading) * 3.8;
    const lookZ = targetPos.z + Math.cos(heading) * 3.8;
    this.currentLook.x += (lookX - this.currentLook.x) * blend;
    this.currentLook.y += (targetPos.y + 1.5 - this.currentLook.y) * blend;
    this.currentLook.z += (lookZ - this.currentLook.z) * blend;

    this.lerpFov(51, blend);
    this.camera.position.copy(this.currentPos);
    this.camera.lookAt(this.currentLook);
  }

  updateBuildingFocus(
    dt: number,
    camPos: { x: number; y: number; z: number },
    camLookAt: { x: number; y: number; z: number }
  ): void {
    const blend = 1 - Math.exp(-4.0 * dt);
    this.currentPos.x += (camPos.x - this.currentPos.x) * blend;
    this.currentPos.y += (camPos.y - this.currentPos.y) * blend;
    this.currentPos.z += (camPos.z - this.currentPos.z) * blend;

    this.currentLook.x += (camLookAt.x - this.currentLook.x) * blend;
    this.currentLook.y += (camLookAt.y - this.currentLook.y) * blend;
    this.currentLook.z += (camLookAt.z - this.currentLook.z) * blend;

    this.lerpFov(50, blend);
    this.camera.position.copy(this.currentPos);
    this.camera.lookAt(this.currentLook);
  }

  updateChase(
    dt: number,
    targetPos: THREE.Vector3,
    heading: number,
    speedMs: number,
    vx = 0,
    vz = 0
  ): void {
    const speedRatio = Math.min(1, Math.abs(speedMs) / 26);

    if (this.viewMode === 'HOOD') {
      const sinH = Math.sin(heading);
      const cosH = Math.cos(heading);
      this.lerpFov(58 + speedRatio * 6, 1 - Math.exp(-6 * dt));
      this.currentPos.set(targetPos.x + sinH * 1.15, targetPos.y + 1.28, targetPos.z + cosH * 1.15);
      this.currentLook.set(targetPos.x + sinH * 22, targetPos.y + 1.18, targetPos.z + cosH * 22);
      this.camera.position.copy(this.currentPos);
      this.camera.lookAt(this.currentLook);
      return;
    }

    let targetAngle = heading;
    const velSpeed = Math.hypot(vx, vz);
    if (velSpeed > 4.5) {
      const velAngle = Math.atan2(vx, vz);
      const forwardDot = Math.sin(heading) * (vx / velSpeed) + Math.cos(heading) * (vz / velSpeed);
      if (forwardDot > 0.3) {
        targetAngle = heading + normalizeAngle(velAngle - heading) * 0.35;
      }
    }
    this.chaseHeading += normalizeAngle(targetAngle - this.chaseHeading) * (1 - Math.exp(-5.4 * dt));

    const sinH = Math.sin(this.chaseHeading);
    const cosH = Math.cos(this.chaseHeading);
    const isClose = this.viewMode === 'CHASE_CLOSE';
    const dist = (isClose ? 7.6 : 10.4) + speedRatio * 1.4;
    const height = (isClose ? 2.85 : 4.1) + speedRatio * 0.2;

    const blend = 1 - Math.exp(-7.8 * dt);
    this.currentPos.x += (targetPos.x - sinH * dist - this.currentPos.x) * blend;
    this.currentPos.y += (targetPos.y + height - this.currentPos.y) * blend;
    this.currentPos.z += (targetPos.z - cosH * dist - this.currentPos.z) * blend;

    const lookAhead = 6.2 + speedRatio * 3.0;
    const lookBlend = 1 - Math.exp(-9.5 * dt);
    this.currentLook.x += (targetPos.x + Math.sin(heading) * lookAhead - this.currentLook.x) * lookBlend;
    this.currentLook.y += (targetPos.y + 1.25 - this.currentLook.y) * lookBlend;
    this.currentLook.z += (targetPos.z + Math.cos(heading) * lookAhead - this.currentLook.z) * lookBlend;

    this.lerpFov(54 + speedRatio * 7, 1 - Math.exp(-5.0 * dt));
    this.camera.position.copy(this.currentPos);
    this.camera.lookAt(this.currentLook);
  }

  private lerpFov(target: number, blend: number): void {
    this.currentFov += (target - this.currentFov) * blend;
    if (Math.abs(this.camera.fov - this.currentFov) > 0.02) {
      this.camera.fov = this.currentFov;
      this.camera.updateProjectionMatrix();
    }
  }
}
