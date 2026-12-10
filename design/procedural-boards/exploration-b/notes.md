# Procedural wood 5–7

Pure mathematical RGB materials for the owner's rich amber/caramel/walnut direction. No photo inputs, sampled textures, AI images, grid, edge treatment, gloss, text or stones enter the exported kernels.

| Number | Key | Seed | Character |
| --- | --- | --- | --- |
| 5 | amber-silk | 572019 | Fine elongated grain with a gentle flowing S; lighter amber field. |
| 6 | caramel-cathedral | 683127 | Nested open cathedral contours in caramel, with fine lengthwise fibres. |
| 7 | curled-walnut | 794231 | Darker warm walnut with irregular S curls and tighter grain. |

## Algorithm

`materials.mjs` exports `MATERIALS`, each with `number`, `key`, `label`, `seed` and `generate(size = 1024)`. Each call returns `{data: Uint8Array, width: size, height: size, channels: 3}`. It has no imports or ambient random state. Integer hashing feeds interpolated lattice noise; three octaves provide anisotropic domain warp. The growth field varies by material: long warped linear grain, an elliptical cathedral field, or additional flowing curls. Growth frequency is modulated across the field, with different ring strength and local wear. Narrow latewood ridges, broken high-frequency fibres, elongated hashed pores and low-amplitude microvariation form a matte surface. Color is interpolated through shadow/mid/light brown triplets around the requested palette. There is no simulated directional illumination.

## Retained iterations and inspections

All three iterations retain their editable `materials.mjs`, texture-only 1024 PNGs, grid QA boards at 512, texture thumbnails at 256, and a comparable `preview.png`. Each preview was opened and visually inspected before the next iteration.

1. Initial: broad regular growth bands and dense smooth fibres. Warm range and charcoal grid read well, but equal ring spacing and sinusoidal shading looked too regular and tubular.
2. Refinement: irregular growth spacing/darkness, thinner ridges, elongated pores and broken fibres. Surface became matte and fine, but reduced ridges lost too much depth at 512 and especially at 256.
3. Final: preserve the irregular spacing and microscopic surface; restore a moderate ridge width and contrast, vary ring strength/wear, and enrich broad amber variation. This balances visible wood at thumbnail scale with a medium amber field for the charcoal grid. Full 1024 walnut was also inspected: fine strands and pores remain restrained without black swaths or glossy highlights.

`finalpreview.png` is iteration 3: columns are 5/6/7; the upper row has temporary 512 QA boards with nine horizontal and nine vertical #1C1A15 lines, and the lower row has texture-only 256 thumbnails. The exported material does not contain those lines. No stones are included because the parent owns its exact stone placement.

## Verification

Repeated 1024 calls produced identical SHA-256 hashes; all returned arrays have exactly `size * size * 3` bytes. Direct 256 calls also meet the contract. On Mini2 the final render command, including Sharp encoding and preview composition, took about 0.55–0.60 seconds per material. Node imports and PNG generation used existing Sharp; no packages were installed.

Final raw 1024 RGB SHA-256:

```text
5 57b2b0d3585b7e17617dd787fce795b2ceee2d8880e5005ea2d79dd74f504202
6 635542ad44b28a0c977ea573bcaeceababf8201e599eef01c73a56614c92dd18
7 1533b2e5ec6d09cb13bd493c24d5ba14d14c7118e6789d62012928253e29e28f
```

Independent completion review is requested from the parent against the rendered final preview. Owner taste remains open; these are candidates, not an owner selection.

## Commands

`node design/procedural-boards/exploration-b/render.mjs 3` renders the current final kernel and refreshes its iteration-3 source snapshot and final preview. Historical snapshots remain in iteration-1 and iteration-2 and can be imported directly to regenerate their RGB arrays. This renderer uses Sharp only to encode/resample mathematically generated pixels and add temporary QA lines.

Filing note:full-resolution material/board/thumbnail iteration PNGs are retained under .agent-sessions/design-1/procedural-boards/bitmap-iterations/ with original-path/hash manifest bitmap-archive.json. Compact contact previews and editable kernels remain here;render.mjs can recreate full bitmap outputs.
