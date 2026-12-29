export interface DriveInput {
  throttle: number;
  brake: number;
  steer: number; // +1 = left (A / ArrowLeft), -1 = right (D / ArrowRight)
  handbrake: boolean;
}

export class InputManager {
  private keys = new Set<string>();
  private keyPressHandlers = new Map<string, Set<() => void>>();
  private drivingEnabled = true;
  private disposed = false;

  private readonly onKeyDownBound = (e: KeyboardEvent) => this.handleKeyDown(e);
  private readonly onKeyUpBound = (e: KeyboardEvent) => this.handleKeyUp(e);
  private readonly onBlurBound = () => this.keys.clear();

  constructor() {
    window.addEventListener('keydown', this.onKeyDownBound);
    window.addEventListener('keyup', this.onKeyUpBound);
    window.addEventListener('blur', this.onBlurBound);
  }

  setDrivingEnabled(enabled: boolean): void {
    this.drivingEnabled = enabled;
    if (!enabled) {
      this.keys.clear();
    }
  }

  onKeyPress(code: string, callback: () => void): () => void {
    let set = this.keyPressHandlers.get(code);
    if (!set) {
      set = new Set();
      this.keyPressHandlers.set(code, set);
    }
    set.add(callback);
    return () => {
      const target = this.keyPressHandlers.get(code);
      if (!target) return;
      target.delete(callback);
      if (target.size === 0) this.keyPressHandlers.delete(code);
    };
  }

  getDriveInput(): DriveInput {
    if (!this.drivingEnabled) {
      return { throttle: 0, brake: 0, steer: 0, handbrake: false };
    }
    const forward = this.keys.has('KeyW') || this.keys.has('ArrowUp') ? 1 : 0;
    const backward = this.keys.has('KeyS') || this.keys.has('ArrowDown') ? 1 : 0;
    const left = this.keys.has('KeyA') || this.keys.has('ArrowLeft') ? 1 : 0;
    const right = this.keys.has('KeyD') || this.keys.has('ArrowRight') ? 1 : 0;
    const handbrake = this.keys.has('Space');
    return {
      throttle: forward,
      brake: backward,
      steer: left - right,
      handbrake,
    };
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    window.removeEventListener('keydown', this.onKeyDownBound);
    window.removeEventListener('keyup', this.onKeyUpBound);
    window.removeEventListener('blur', this.onBlurBound);
  }

  private handleKeyDown(e: KeyboardEvent): void {
    const target = e.target as HTMLElement | null;
    const isEditing =
      Boolean(target) &&
      (target!.tagName === 'INPUT' ||
        target!.tagName === 'TEXTAREA' ||
        target!.tagName === 'SELECT' ||
        target!.isContentEditable);

    // Always allow Escape to trigger universal navigation/close handlers
    if (e.code === 'Escape' && !e.repeat) {
      if (isEditing && target instanceof HTMLElement) {
        target.blur();
      }
      const handlers = this.keyPressHandlers.get('Escape');
      if (handlers) {
        for (const cb of Array.from(handlers)) cb();
      }
      return;
    }

    if (isEditing) return;

    if (
      this.drivingEnabled &&
      (e.code === 'Space' ||
        e.code === 'ArrowUp' ||
        e.code === 'ArrowDown' ||
        e.code === 'ArrowLeft' ||
        e.code === 'ArrowRight')
    ) {
      e.preventDefault();
    }

    this.keys.add(e.code);

    if (!e.repeat) {
      const handlers = this.keyPressHandlers.get(e.code);
      if (handlers) {
        for (const cb of Array.from(handlers)) cb();
      }
    }
  }

  private handleKeyUp(e: KeyboardEvent): void {
    this.keys.delete(e.code);
  }
}
