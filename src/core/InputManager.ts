export interface DriveInput {
  throttle: number;
  brake: number;
  steer: number; // +1 = left (A / ArrowLeft), -1 = right (D / ArrowRight)
  handbrake: boolean;
  boost: boolean;
}

export class InputManager {
  private keys = new Set<string>();
  private keyPressHandlers = new Map<string, Set<() => void>>();
  private mouseButtons = new Set<number>();
  private mouseDeltaX = 0;
  private mouseDeltaY = 0;
  private lockedElement: HTMLElement | null = null;
  private disposed = false;

  private readonly onKeyDownBound = (e: KeyboardEvent) => this.handleKeyDown(e);
  private readonly onKeyUpBound = (e: KeyboardEvent) => this.handleKeyUp(e);
  private readonly onBlurBound = () => this.handleBlur();
  private readonly onMouseMoveBound = (e: MouseEvent) => this.handleMouseMove(e);
  private readonly onMouseDownBound = (e: MouseEvent) => this.mouseButtons.add(e.button);
  private readonly onMouseUpBound = (e: MouseEvent) => this.mouseButtons.delete(e.button);
  private readonly onPointerLockChangeBound = () => {
    this.lockedElement = document.pointerLockElement as HTMLElement | null;
  };

  constructor() {
    window.addEventListener('keydown', this.onKeyDownBound);
    window.addEventListener('keyup', this.onKeyUpBound);
    window.addEventListener('blur', this.onBlurBound);
    window.addEventListener('mousemove', this.onMouseMoveBound);
    window.addEventListener('mousedown', this.onMouseDownBound);
    window.addEventListener('mouseup', this.onMouseUpBound);
    document.addEventListener('pointerlockchange', this.onPointerLockChangeBound);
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
      if (target.size === 0) {
        this.keyPressHandlers.delete(code);
      }
    };
  }

  isKeyDown(code: string): boolean {
    return this.keys.has(code);
  }

  getDriveInput(): DriveInput {
    const forward = this.keys.has('KeyW') || this.keys.has('ArrowUp') ? 1 : 0;
    const backward = this.keys.has('KeyS') || this.keys.has('ArrowDown') ? 1 : 0;
    const left = this.keys.has('KeyA') || this.keys.has('ArrowLeft') ? 1 : 0;
    const right = this.keys.has('KeyD') || this.keys.has('ArrowRight') ? 1 : 0;
    const handbrake = this.keys.has('Space');
    const boost = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');

    return {
      throttle: forward,
      brake: backward,
      steer: left - right,
      handbrake,
      boost,
    };
  }

  // Pointer lock hooks for Act 2 shooting
  requestPointerLock(element: HTMLElement): void {
    if (document.pointerLockElement === element) return;
    if (typeof element.requestPointerLock === 'function') {
      try {
        const res = element.requestPointerLock() as unknown as Promise<void> | undefined;
        if (res && typeof res.catch === 'function') {
          res.catch(() => {
            // Pointer lock may be declined by sandboxed browsers; shooting still works safely
          });
        }
      } catch {
        // Ignore gracefully
      }
    }
  }

  exitPointerLock(): void {
    if (document.pointerLockElement && typeof document.exitPointerLock === 'function') {
      document.exitPointerLock();
    }
  }

  isPointerLocked(): boolean {
    return this.lockedElement !== null;
  }

  consumeMouseDelta(): { dx: number; dy: number } {
    const dx = this.mouseDeltaX;
    const dy = this.mouseDeltaY;
    this.mouseDeltaX = 0;
    this.mouseDeltaY = 0;
    return { dx, dy };
  }

  isMouseButtonDown(button: number): boolean {
    return this.mouseButtons.has(button);
  }

  dispose(): void {
    if (this.disposed) return;
    this.disposed = true;
    window.removeEventListener('keydown', this.onKeyDownBound);
    window.removeEventListener('keyup', this.onKeyUpBound);
    window.removeEventListener('blur', this.onBlurBound);
    window.removeEventListener('mousemove', this.onMouseMoveBound);
    window.removeEventListener('mousedown', this.onMouseDownBound);
    window.removeEventListener('mouseup', this.onMouseUpBound);
    document.removeEventListener('pointerlockchange', this.onPointerLockChangeBound);
  }

  private handleKeyDown(e: KeyboardEvent): void {
    const target = e.target as HTMLElement | null;
    if (
      target &&
      (target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.isContentEditable)
    ) {
      return;
    }

    if (
      e.code === 'Space' ||
      e.code === 'ArrowUp' ||
      e.code === 'ArrowDown' ||
      e.code === 'ArrowLeft' ||
      e.code === 'ArrowRight'
    ) {
      e.preventDefault();
    }

    this.keys.add(e.code);

    if (!e.repeat) {
      const handlers = this.keyPressHandlers.get(e.code);
      if (handlers) {
        for (const cb of Array.from(handlers)) {
          cb();
        }
      }
    }
  }

  private handleKeyUp(e: KeyboardEvent): void {
    this.keys.delete(e.code);
  }

  private handleBlur(): void {
    this.keys.clear();
    this.mouseButtons.clear();
    this.mouseDeltaX = 0;
    this.mouseDeltaY = 0;
  }

  private handleMouseMove(e: MouseEvent): void {
    if (!this.lockedElement) return;
    this.mouseDeltaX += e.movementX;
    this.mouseDeltaY += e.movementY;
  }
}
