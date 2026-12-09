# Chris Aguilar joker references

Owner requested the three existing jokers before designing custom joker cards. These are source references, not new Bluff Valley designs or runtime integration.

- j01.svg/j02.svg/j03.svg:unchanged source SVGs from the color-happy edition of Chris Aguilar’s Vector Playing Cards3.0, obtained from public mirror lemehmet/playing-cards at pinned revisionbf4b86916153bbd4b57bd1840e248b30ca37f8f8.1 is the standing jester;2 black/white jester face;3 coloured jester face.
- j01.png/j02.png/j03.png:300px-wide renderings.
- three-jokers.png:numbered side-by-side reference sheet; original artwork unchanged.
- render.mjs:Sharp rasterization/presentation script. Run node design/joker-reference/render.mjs from checkout root.
- source.json:author, original/mirror URLs, pinned file URLs, SHA256 hashes and dimensions.
- license.txt:source-provided attribution/license notice. Chris Aguilar, copyright2011/2019, LGPL3.0; original project https://totalnonsense.com/open-source-vector-playing-cards/.

Our local static/deck-parts/LICENSE.txt identifies this same artwork collection as the origin of the existing ranks/suits/court figures. This mirror’s color-happy edition is stated explicitly; no claim that it is the exact original downloaded archive. The author page advertises52 faces plus3 jokers. Main-site download currently exposes an unlock link; no access bypass used. Public mirror supplies all3.

Card-size example:show-card-sizes.mjs renders King of hearts through the current composer and Card.svelte selection logic at representative42/82/108px widths. card-size-example.svg/png shows all at2× for inspection. Current code has formFor thresholds52/104 but Card.svelte selects renderSmall only for form1 and renderBoard for both larger forms. Thus only the smallest is simplified; board and large currently share full court/pip artwork. No runtime edits.
