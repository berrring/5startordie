# Track Day 3D Car Assets — Credits & Licenses

All models in this folder are stored **locally** (no runtime hotlinking) and sourced from open-source MIT-licensed repositories.

| File | Display Name | Size | Meshes / Tris | Compression | Source | License |
| --- | --- | --- | --- | --- | --- | --- |
| `ferrari-458.glb` | Ferrari 458 Italia | 1.60 MB | 51 meshes / ~359k tris | Draco | `mrdoob/three.js` (`examples/models/gltf/ferrari.glb`) | MIT |
| `porsche-911-turbo-s.glb` | Porsche 911 Turbo S | 0.38 MB | 64 meshes / ~11.2k tris | Meshopt | `amir-warrior/porsche-911-motion-experience` (`public/models/911-turbo-s.glb`) | MIT |
| `lamborghini-aventador.glb` | Lamborghini Aventador | 12.44 MB | 86 meshes / ~216.5k tris | None | `moizahmad418/aventador-3d-configurator` (`src/static/assets/aventador/model.glb`) | MIT |
| `xiaomi-su7-max.glb` | Xiaomi SU7 Max | 5.30 MB | 46 meshes / ~84.6k tris | None | `jiaxiantao/3d-car-viewing` (`public/models/market/2024_xiaomi_su7_max.glb`) | MIT |
| `apex-gt.glb` | Aventador Track Spec | 1.74 MB | 6 meshes / ~10.3k tris | None | `akshaygadadharan/apex-loop-racing` (`public/models/car.glb`) | MIT |
| `amg-g63.glb` | Mercedes-AMG G63 | 5.53 MB | 336 meshes / ~89.1k tris | None | `jiaxiantao/3d-car-viewing` (`public/models/market/2025_mercedes-benz_g-class_amg_g_63.glb`) | MIT |

## Adding More Cars
Drop any `.glb` file into `public/models/cars/` and add an entry to `public/models/cars/manifest.json`.
The auto-loader normalizes scale, grounding (`min.y = 0`), forward alignment, wheel spin/steering nodes, clearcoat paint materials, headlights, taillights, and contact shadow decal automatically.
