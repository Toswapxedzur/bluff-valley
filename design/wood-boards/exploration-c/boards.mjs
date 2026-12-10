// Warm wooden board bodies only. Temporary grid belongs to render.mjs.
const face = (n, radius, base, grain, lip, paths) => `
<defs><clipPath id="c${n}"><rect x="16" y="16" width="480" height="480" rx="${radius}"/></clipPath></defs>
<rect x="16" y="24" width="480" height="480" rx="${radius}" fill="${lip}"/>
<rect x="16" y="16" width="480" height="480" rx="${radius}" fill="${base}"/>
<g clip-path="url(#c${n})" fill="${grain}">${paths}</g>`;

const flow = () => face(8, 20, '#E2C799', '#DAC092', '#B99A69', `
<path d="M44 0C82 132 12 267 57 512H80C35 277 106 137 67 0Z"/>
<path d="M134 0C162 147 105 316 150 512H168C126 318 181 149 155 0Z"/>
<path d="M252 0C218 157 301 318 265 512H290C327 320 245 155 276 0Z"/>
<path d="M390 0C333 155 424 327 374 512H399C449 328 361 154 415 0Z"/>

<path fill="#E7CFA5" d="M89 0C129 168 58 307 105 512H125C79 310 147 169 108 0Z M326 0C290 180 371 304 332 512H350C389 306 309 177 345 0Z"/>`);

const rays = () => face(9, 10, '#DDC394', '#D6BA88', '#B89B6E', `
<path d="M56 0C73 158 40 339 58 512H72C55 340 87 157 71 0Z M129 0C110 177 146 324 124 512H138C159 323 126 177 144 0Z M220 0C239 177 205 347 220 512H234C219 348 252 177 235 0Z M314 0C293 182 329 326 312 512H327C343 326 310 181 329 0Z M414 0C436 180 399 322 416 512H430C414 325 450 179 429 0Z"/>
<path fill="#E4CCA1" d="M0 90Q68 72 134 81Q160 85 176 82Q167 92 146 92Q71 90 0 102Z M306 173Q370 150 440 159Q461 162 472 168Q458 168 440 169Q370 165 307 183Z M12 307Q83 289 145 298Q165 301 180 307Q164 311 141 308Q80 302 12 318Z M320 423Q377 401 441 410Q462 414 475 421Q458 419 438 420Q374 418 321 433Z"/>`);

const cathedral = () => face(10, 15, '#E0C393', '#D8B989', '#B69A6B', `
<path d="M-24 512C15 229 119 36 246 21C387 6 473 258 527 512H499C452 282 372 54 247 55C135 56 42 260 5 512Z"/>
<path d="M70 512C97 334 170 137 257 141C349 145 410 326 444 512H423C391 348 335 173 258 171C181 169 122 354 98 512Z"/>
<path d="M175 512C195 404 224 286 263 278C304 270 332 400 356 512H337C315 416 290 306 265 309C238 312 215 423 198 512Z"/>
<path fill="#E4C99C" d="M28 512C55 283 142 81 246 72C359 62 436 285 475 512H457C421 309 347 99 247 106C154 113 80 308 48 512Z"/>
`);

export const BOARDS = [
 { number: 8, key: 'flowing-maple', label: 'Flowing maple', body: flow },
 { number: 9, key: 'quarter-sawn-honey', label: 'Quarter-sawn honey', body: rays },
 { number: 10, key: 'cathedral-ash', label: 'Cathedral ash', body: cathedral },
];
