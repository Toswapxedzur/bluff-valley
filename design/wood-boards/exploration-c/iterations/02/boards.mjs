// Warm wooden board bodies only. Temporary grid belongs to render.mjs.
const face = (n, radius, base, grain, lip, paths) => `
<defs><clipPath id="c${n}"><rect x="16" y="16" width="480" height="480" rx="${radius}"/></clipPath></defs>
<rect x="16" y="24" width="480" height="480" rx="${radius}" fill="${lip}"/>
<rect x="16" y="16" width="480" height="480" rx="${radius}" fill="${base}"/>
<g clip-path="url(#c${n})" fill="${grain}">${paths}</g>`;

const flow = () => face(8, 20, '#E2C799', '#D7B886', '#B99A69', `
<path d="M44 0C82 132 12 267 57 512H80C35 277 106 137 67 0Z"/>
<path d="M126 0C176 178 96 289 148 512H175C123 299 203 180 152 0Z"/>
<path d="M252 0C204 154 309 311 265 512H293C338 310 233 153 279 0Z"/>
<path d="M390 0C333 155 424 327 374 512H399C449 328 361 154 415 0Z"/>

<path fill="#E8D1AA" d="M89 0C129 168 58 307 105 512H125C79 310 147 169 108 0Z M326 0C290 180 371 304 332 512H350C389 306 309 177 345 0Z"/>`);

const rays = () => face(9, 10, '#DDC394', '#D3B582', '#B89B6E', `
<path d="M56 0C73 158 40 339 58 512H72C55 340 87 157 71 0Z M129 0C110 177 146 324 124 512H138C159 323 126 177 144 0Z M220 0C239 177 205 347 220 512H234C219 348 252 177 235 0Z M314 0C293 182 329 326 312 512H327C343 326 310 181 329 0Z M414 0C436 180 399 322 416 512H430C414 325 450 179 429 0Z"/>
<path fill="#E5CEA5" d="M0 86Q68 69 144 78Q166 82 183 80L179 90Q90 96 0 95Z M296 151Q366 130 457 145L475 152Q370 144 297 160Z M22 247Q95 226 167 243L188 252Q103 243 23 256Z M326 324Q403 305 480 320L502 329Q410 322 328 333Z M43 422Q111 405 183 418L205 427Q120 420 43 431Z"/>`);

const cathedral = () => face(10, 15, '#E0C393', '#D5B583', '#B69A6B', `
<path d="M-24 512C15 229 119 36 246 21C387 6 473 258 527 512H499C452 282 372 54 247 55C135 56 42 260 5 512Z"/>
<path d="M70 512C97 334 163 145 253 134C347 122 410 326 444 512H419C387 345 333 165 254 167C176 170 122 354 98 512Z"/>
<path d="M170 512C192 400 223 275 268 269C314 263 338 402 361 512H335C316 414 295 300 268 303C241 305 214 419 195 512Z"/>
<path fill="#E7CFA5" d="M28 512C55 283 142 81 246 72C359 62 436 285 475 512H457C421 309 347 99 247 106C154 113 80 308 48 512Z"/>
`);

export const BOARDS = [
 { number: 8, key: 'flowing-maple', label: 'Flowing maple', body: flow },
 { number: 9, key: 'quarter-sawn-honey', label: 'Quarter-sawn honey', body: rays },
 { number: 10, key: 'cathedral-ash', label: 'Cathedral ash', body: cathedral },
];
