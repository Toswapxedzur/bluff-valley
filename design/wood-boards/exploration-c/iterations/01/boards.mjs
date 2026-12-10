// Warm wooden board bodies only. Temporary grid belongs to render.mjs.
const face = (n, radius, base, grain, lip, paths) => `
<defs><clipPath id="c${n}"><rect x="16" y="16" width="480" height="480" rx="${radius}"/></clipPath></defs>
<rect x="16" y="24" width="480" height="480" rx="${radius}" fill="${lip}"/>
<rect x="16" y="16" width="480" height="480" rx="${radius}" fill="${base}"/>
<g clip-path="url(#c${n})" fill="${grain}">${paths}</g>`;

const flow = () => face(8, 20, '#E0BE85', '#CFA96F', '#B99460', `
<path d="M44 0C82 132 12 267 57 512H80C35 277 106 137 67 0Z"/>
<path d="M126 0C176 178 96 289 148 512H175C123 299 203 180 152 0Z"/>
<path d="M252 0C204 154 309 311 265 512H293C338 310 233 153 279 0Z"/>
<path d="M390 0C333 155 424 327 374 512H399C449 328 361 154 415 0Z"/>
<path d="M471 0C430 179 498 326 460 512H479C516 327 450 175 492 0Z"/>
<path fill="#E8CB9A" d="M89 0C129 168 58 307 105 512H125C79 310 147 169 108 0Z M326 0C290 180 371 304 332 512H350C389 306 309 177 345 0Z"/>`);

const rays = () => face(9, 10, '#DDC08C', '#CDAA72', '#B7935F', `
<path d="M56 0C73 158 40 339 58 512H72C55 340 87 157 71 0Z M129 0C110 177 146 324 124 512H138C159 323 126 177 144 0Z M220 0C239 177 205 347 220 512H234C219 348 252 177 235 0Z M314 0C293 182 329 326 312 512H327C343 326 310 181 329 0Z M414 0C436 180 399 322 416 512H430C414 325 450 179 429 0Z"/>
<path fill="#E8CFA0" d="M0 84Q94 61 194 79Q244 88 264 82L263 94Q141 109 0 98Z M222 141Q363 112 512 139V152Q352 132 222 153Z M0 234Q146 207 290 236L288 248Q143 228 0 247Z M250 301Q377 278 512 296V308Q372 295 250 314Z M0 407Q118 384 232 403L229 416Q113 402 0 420Z M300 455Q404 435 512 450V464Q398 451 300 468Z"/>`);

const cathedral = () => face(10, 15, '#DABD84', '#CAA56B', '#AF8A56', `
<path d="M20 512C35 245 130 34 249 27C378 19 468 235 490 512H465C443 265 366 60 251 62C143 65 63 275 47 512Z"/>
<path d="M91 512C101 319 161 144 248 132C341 119 409 315 421 512H395C382 333 328 165 250 166C178 168 128 341 119 512Z"/>
<path d="M168 512C178 382 207 261 251 256C298 251 333 378 345 512H319C307 396 282 289 253 290C226 292 202 402 195 512Z"/>
<path fill="#E4C998" d="M57 512C68 269 146 83 251 78C359 72 437 270 450 512H432C418 287 348 104 251 110C158 116 89 292 78 512Z"/>`);

export const BOARDS = [
 { number: 8, key: 'flowing-maple', label: 'Flowing maple', body: flow },
 { number: 9, key: 'quarter-sawn-honey', label: 'Quarter-sawn honey', body: rays },
 { number: 10, key: 'cathedral-ash', label: 'Cathedral ash', body: cathedral },
];
