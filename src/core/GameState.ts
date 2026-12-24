export type GameActState =
  | 'MENU'
  | 'FREE_ROAM'
  | 'RACE'
  | 'TRACK_DAY'
  | 'ACT1_TAXI'
  | 'ACT2_HITMAN'
  | 'ACT3_UFO'
  | 'ACT4_GLITCH'
  | 'TRANSITION'
  | 'ENDING';

export interface GameEventMap {
  'state:change': {
    from: GameActState;
    to: GameActState;
    teaserTarget?: GameActState;
  };
  'fare:pickup': {
    fareIndex: number;
    passengerName: string;
    destinationName: string;
  };
  'fare:dialogue': {
    speaker: string;
    line: string;
    lineIndex: number;
  };
  'fare:dropoff': {
    fareIndex: number;
    payout: number;
    bonus: number;
    ratingDelta: number;
    weirdness: number;
  };
  'taxi:collision': {
    impactSpeed: number;
    point: { x: number; z: number };
    normal: { x: number; z: number };
  };
  'hud:toast': {
    text: string;
    tone?: 'info' | 'gold' | 'warn';
  };
  'audio:mute': {
    muted: boolean;
  };
  'act:restart': {
    act: GameActState;
  };
  'combo:popup': {
    label: string;
    points: number;
    combo: number;
    tone: 'gold' | 'cyan' | 'crimson';
  };
}

export interface ActController {
  readonly id: GameActState;
  enter(): void;
  update(dt: number): void;
  exit(): void;
  reset(): void;
}

type Listener<T> = (payload: T) => void;

export class EventBus<TMap extends object> {
  private listeners = new Map<keyof TMap, Set<Listener<unknown>>>();

  on<K extends keyof TMap>(event: K, listener: Listener<TMap[K]>): () => void {
    let set = this.listeners.get(event);
    if (!set) {
      set = new Set();
      this.listeners.set(event, set);
    }
    set.add(listener as Listener<unknown>);
    return () => this.off(event, listener);
  }

  once<K extends keyof TMap>(event: K, listener: Listener<TMap[K]>): () => void {
    const wrapped: Listener<TMap[K]> = (payload) => {
      this.off(event, wrapped);
      listener(payload);
    };
    return this.on(event, wrapped);
  }

  off<K extends keyof TMap>(event: K, listener: Listener<TMap[K]>): void {
    const set = this.listeners.get(event);
    if (!set) return;
    set.delete(listener as Listener<unknown>);
    if (set.size === 0) {
      this.listeners.delete(event);
    }
  }

  emit<K extends keyof TMap>(event: K, payload: TMap[K]): void {
    const set = this.listeners.get(event);
    if (!set) return;
    for (const listener of Array.from(set)) {
      (listener as Listener<TMap[K]>)(payload);
    }
  }
}

export class GameStateManager {
  readonly events = new EventBus<GameEventMap>();

  private _state: GameActState = 'MENU';
  private _activeAct: GameActState = 'ACT1_TAXI';
  private _teaserTarget: GameActState | undefined;

  public cash = 0;
  public rating = 5.0;
  public ratingTag = '';
  public ratingOverride = '';
  public faresCompleted = 0;
  public contractsCompleted = 0;
  public weirdness = 0;
  public muted = false;
  public runStartTimeMs = Date.now();
  public score = 0;
  public combo = 1;
  public comboTimer = 0;
  public readonly comboMaxTime = 4.6;
  public overdriveRemaining = 0;

  addComboScore(
    label: string,
    basePoints: number,
    tone: 'gold' | 'cyan' | 'crimson' = 'gold'
  ): number {
    this.comboTimer = this.comboMaxTime;
    const awarded = Math.round(basePoints * this.combo);
    this.score += awarded;
    this.events.emit('combo:popup', {
      label,
      points: awarded,
      combo: this.combo,
      tone,
    });
    if (this.combo < 5) {
      this.combo++;
    }
    return awarded;
  }

  tickCombo(dt: number): void {
    if (this.comboTimer > 0) {
      this.comboTimer = Math.max(0, this.comboTimer - dt);
      if (this.comboTimer <= 0) {
        this.combo = 1;
      }
    }
    if (this.overdriveRemaining > 0) {
      this.overdriveRemaining = Math.max(0, this.overdriveRemaining - dt);
    }
  }

  getElapsedSeconds(): number {
    return Math.max(1, Math.round((Date.now() - this.runStartTimeMs) / 1000));
  }

  get state(): GameActState {
    return this._state;
  }

  get activeAct(): GameActState {
    return this._activeAct;
  }

  get teaserTarget(): GameActState | undefined {
    return this._teaserTarget;
  }

  setState(next: GameActState, teaserTarget?: GameActState): void {
    const prev = this._state;
    this._state = next;
    this._teaserTarget = teaserTarget;
    if (
      next === 'FREE_ROAM' ||
      next === 'RACE' ||
      next === 'TRACK_DAY' ||
      next === 'ACT1_TAXI' ||
      next === 'ACT2_HITMAN' ||
      next === 'ACT3_UFO' ||
      next === 'ACT4_GLITCH'
    ) {
      this._activeAct = next;
    }
    this.events.emit('state:change', {
      from: prev,
      to: next,
      teaserTarget,
    });
  }

  startShift(): void {
    this.resetAct1Stats();
    this.runStartTimeMs = Date.now();
    this.setState('ACT1_TAXI');
  }

  startFreeRoam(): void {
    this.resetAct1Stats();
    this.runStartTimeMs = Date.now();
    this.setState('FREE_ROAM');
  }

  startRace(): void {
    this.resetAct1Stats();
    this.runStartTimeMs = Date.now();
    this.setState('RACE');
  }

  startTrackDay(): void {
    this.resetAct1Stats();
    this.runStartTimeMs = Date.now();
    this.setState('TRACK_DAY');
  }

  startAct(act: 'ACT1_TAXI' | 'ACT2_HITMAN' | 'ACT3_UFO' | 'ACT4_GLITCH'): void {
    this.resetAct1Stats();
    this.runStartTimeMs = Date.now();
    this.setState(act);
  }

  returnToMenu(): void {
    this.ratingOverride = '';
    this.ratingTag = '';
    this.setState('MENU');
  }

  advanceNextAct(): void {
    if (this._activeAct === 'ACT1_TAXI') {
      this.setState('ACT2_HITMAN');
      return;
    }
    if (this._activeAct === 'ACT2_HITMAN') {
      this.setState('ACT3_UFO');
      return;
    }
    if (this._activeAct === 'ACT3_UFO') {
      this.weirdness = 999;
      this.setState('ACT4_GLITCH');
      return;
    }
    if (this._activeAct === 'ACT4_GLITCH') {
      this.weirdness = 999;
      this.setState('ENDING');
      return;
    }
    this.triggerNextActTeaser();
  }

  triggerNextActTeaser(): void {
    if (this._state === 'FREE_ROAM' || this._state === 'RACE' || this._state === 'TRACK_DAY') {
      return;
    }
    if (this._activeAct === 'ACT1_TAXI' && this._state === 'ACT1_TAXI') {
      this.setState('ACT2_HITMAN');
      return;
    }
    if (this._activeAct === 'ACT2_HITMAN' && this._state === 'ACT2_HITMAN') {
      this.setState('ACT3_UFO');
      return;
    }
    if (this._activeAct === 'ACT3_UFO' && this._state === 'ACT3_UFO') {
      this.weirdness = 999;
      this.setState('ACT4_GLITCH');
      return;
    }
    if (this._activeAct === 'ACT4_GLITCH' && this._state === 'ACT4_GLITCH') {
      this.weirdness = 999;
      this.setState('ENDING');
      return;
    }
    const nextMap: Record<GameActState, GameActState> = {
      MENU: 'ACT2_HITMAN',
      FREE_ROAM: 'FREE_ROAM',
      RACE: 'RACE',
      TRACK_DAY: 'TRACK_DAY',
      ACT1_TAXI: 'ACT2_HITMAN',
      ACT2_HITMAN: 'ACT3_UFO',
      ACT3_UFO: 'ACT4_GLITCH',
      ACT4_GLITCH: 'ENDING',
      TRANSITION: 'ACT4_GLITCH',
      ENDING: 'MENU',
    };
    const target = nextMap[this._activeAct];
    if (target === 'ENDING') {
      this.weirdness = 999;
      this.setState('ENDING');
      return;
    }
    this.setState('TRANSITION', target);
  }

  restartCurrentAct(): void {
    if (this._activeAct === 'TRACK_DAY') {
      this.events.emit('act:restart', { act: 'TRACK_DAY' });
      this.setState('TRACK_DAY');
      return;
    }
    if (this._activeAct === 'RACE') {
      this.events.emit('act:restart', { act: 'RACE' });
      this.setState('RACE');
      return;
    }
    if (this._activeAct === 'FREE_ROAM') {
      this.events.emit('act:restart', { act: 'FREE_ROAM' });
      this.setState('FREE_ROAM');
      return;
    }
    if (this._activeAct === 'ACT1_TAXI') {
      this.resetAct1Stats();
      this.runStartTimeMs = Date.now();
      this.events.emit('act:restart', { act: 'ACT1_TAXI' });
      this.setState('ACT1_TAXI');
      return;
    }
    if (this._activeAct === 'ACT2_HITMAN') {
      this.contractsCompleted = 0;
      this.ratingTag = '';
      this.ratingOverride = '';
      this.events.emit('act:restart', { act: 'ACT2_HITMAN' });
      this.setState('ACT2_HITMAN');
      return;
    }
    if (this._activeAct === 'ACT3_UFO') {
      this.ratingTag = '';
      this.ratingOverride = '';
      this.events.emit('act:restart', { act: 'ACT3_UFO' });
      this.setState('ACT3_UFO');
      return;
    }
    if (this._activeAct === 'ACT4_GLITCH') {
      this.ratingTag = '';
      this.ratingOverride = '';
      this.events.emit('act:restart', { act: 'ACT4_GLITCH' });
      this.setState('ACT4_GLITCH');
      return;
    }
    this.events.emit('act:restart', { act: this._activeAct });
    this.setState(this._activeAct);
  }

  addCash(amount: number): void {
    this.cash = Math.max(0, Math.round(this.cash + amount));
  }

  adjustRating(delta: number): number {
    const prev = this.rating;
    this.rating = Math.min(5.0, Math.max(1.0, Math.round((this.rating + delta) * 100) / 100));
    return this.rating - prev;
  }

  incrementWeirdness(amount = 1): void {
    this.weirdness = Math.max(0, this.weirdness + amount);
  }

  setMuted(muted: boolean): void {
    this.muted = muted;
    this.events.emit('audio:mute', { muted });
  }

  resetAct1Stats(): void {
    this.cash = 0;
    this.rating = 5.0;
    this.ratingTag = '';
    this.ratingOverride = '';
    this.faresCompleted = 0;
    this.contractsCompleted = 0;
    this.weirdness = 0;
    this.score = 0;
    this.combo = 1;
    this.comboTimer = 0;
    this.overdriveRemaining = 0;
  }
}
