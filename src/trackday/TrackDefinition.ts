export type TrackDayLightingId =
  | 'wet_night'
  | 'golden_hour'
  | 'blue_hour'
  | 'overcast_wet';

export interface TrackDefinition {
  id: string;
  name: string;
  subtitle: string;
  roadWidth: number;
  sampleCount: number;
  controlPoints: Array<[number, number, number]>;
  tunnel: { uStart: number; uEnd: number };
  sectors: [number, number]; // normalized u positions for Sector 1 & Sector 2 arches
  observationDeckU: number;
  vendingUs: number[];
  defaultLighting: TrackDayLightingId;
}

/**
 * Flagship circuit: Hakone Mountain Touge & Harbor Tunnel
 * Sweeping closed 3D elevation loop (~1.65 km) with mountain climb,
 * canyon S-curves, hairpin observation deck overlooking a city skyline,
 * downhill switchbacks, fast cliffside straight, and an illuminated concrete tunnel.
 */
export const HAKONE_TOUGE_DEF: TrackDefinition = {
  id: 'hakone_touge',
  name: 'Hakone Mountain Touge',
  subtitle: 'Canyon pass · Observation hairpin · Illuminated highway tunnel',
  roadWidth: 14.2,
  sampleCount: 380,
  controlPoints: [
    // Start/finish straight heading +Z along the western mid-shelf (y = 12)
    [-168, 12.0, -68],
    [-168, 12.0, 16],
    [-166, 12.6, 100],
    // Uphill sweeping right into fast canyon S-curves
    [-142, 14.8, 182],
    [-68, 17.8, 224],
    [22, 20.5, 208],
    [104, 22.8, 222],
    [186, 24.4, 176],
    // Hairpin ridge & Observation Deck overlooking the valley skyline
    [224, 25.0, 94],
    [186, 24.6, 22],
    [228, 24.0, -54],
    [214, 21.8, -138],
    // Downhill technical Hakone S-curves back west
    [152, 18.0, -196],
    [76, 14.2, -166],
    [12, 10.4, -214],
    [-72, 7.6, -228],
    // Illuminated concrete highway tunnel sweeping uphill to the start straight
    [-144, 9.0, -198],
    [-174, 10.8, -138],
  ],
  tunnel: { uStart: 0.74, uEnd: 0.89 },
  sectors: [0.33, 0.66],
  observationDeckU: 0.39,
  vendingUs: [0.06, 0.38, 0.60, 0.92],
  defaultLighting: 'wet_night',
};

export const TRACK_DAY_TRACKS: TrackDefinition[] = [HAKONE_TOUGE_DEF];
