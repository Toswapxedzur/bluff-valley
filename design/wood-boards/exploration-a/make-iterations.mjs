import fs from 'node:fs/promises';
const root = new URL('./', import.meta.url);
const phase = Number(process.argv[2] ?? 1);
const source = `// Editable wood surface concepts. 512 viewBox; no game grid in this module.
const PHASE = ${phase};
const path = (d, fill) => '<path d="'+d+'" fill="'+fill+'"/>';
function surface(number, palette, grain, { radius=14, lip=8, extra='' }={}) {
  const [base, face, light, dark] = palette;
  return '<defs><clipPath id="a'+number+'face"><rect x="16" y="16" width="480" height="480" rx="'+radius+'"/></clipPath></defs>'
    + '<rect x="16" y="'+(16+lip)+'" width="480" height="480" rx="'+radius+'" fill="'+base+'"/>'
    + '<rect x="16" y="16" width="480" height="480" rx="'+radius+'" fill="'+face+'"/>'
    + '<g clip-path="url(#a'+number+'face)">'+grain({base,face,light,dark})+extra+'</g>';
}
export const BOARDS = [
  {number:1,key:'flowing-maple',label:'Flowing maple',body:()=>surface(1,
    ['#B59A6A','#EAD5AC','#F3E3C2',PHASE===1?'#CEB47F':'#DCC596'],
    ({light,dark})=>[
      path('M-12 59 C128 20 235 102 526 57 L526 81 C265 118 137 47 -12 83Z',light),
      path('M-12 171 C157 118 263 207 526 159 L526 181 C272 231 139 148 -12 196Z',dark),
      path('M-12 293 C162 253 297 315 526 277 L526 310 C309 344 154 282 -12 320Z',light),
      path(PHASE<3?'M-12 414 C187 355 281 449 526 400 L526 431 C280 481 167 388 -12 447Z':'M-12 422 C171 371 307 448 526 411 L526 429 C302 469 166 393 -12 444Z',dark),
    ].join(''),{radius:PHASE===1?20:14,lip:PHASE===1?8:6})},
  {number:2,key:'quarter-ash',label:'Quarter-sawn ash',body:()=>surface(2,
    ['#AA9772','#E8DDBD','#F2EAD3',PHASE===1?'#C5B58C':'#D5C8A3'],
    ({light,dark})=>[
      path('M60 -12 C92 169 35 291 68 526 L88 526 C55 288 115 171 85 -12Z',light),
      path('M166 -12 C145 166 193 330 173 526 L195 526 C216 333 170 165 187 -12Z',dark),
      path('M286 -12 C319 161 259 360 292 526 L317 526 C285 361 344 162 310 -12Z',light),
      path(PHASE<3?'M412 -12 C381 180 438 329 406 526 L428 526 C460 331 406 180 434 -12Z':'M421 -12 C393 181 444 334 417 526 L431 526 C457 334 408 183 438 -12Z',dark),
    ].join(''),{radius:PHASE===1?14:8,lip:8})},
  {number:3,key:'honey-cathedral',label:'Honey cathedral',body:()=>surface(3,
    ['#AF8C4E','#E6C584','#F0D7A3',PHASE===1?'#CDA55C':'#D8B673'],
    ({light,dark})=>[
      path(PHASE<3?'M-10 500 C25 338 119 170 226 65 C281 8 386 -17 523 -7 L523 15 C385 5 290 31 243 83 C135 195 52 351 19 511Z':'M-24 526 C12 340 64 172 176 66 C214 30 239 22 256 24 C282 25 319 64 345 103 C420 217 473 365 529 526 L500 526 C453 371 400 232 328 120 C302 79 275 50 256 48 C239 45 220 52 192 79 C89 176 38 345 0 526Z',light),
      path(PHASE<3?'M93 526 C126 379 196 258 284 172 C347 108 408 84 526 85 L526 107 C416 106 359 132 299 191 C211 278 151 393 119 526Z':'M91 526 C120 392 162 267 219 193 C239 166 255 156 271 165 C335 198 388 349 428 526 L405 526 C368 365 321 224 266 191 C257 185 248 195 235 214 C179 290 143 410 116 526Z',dark),
      path(PHASE<3?'M224 526 C250 423 310 340 383 280 C429 242 473 230 526 233 L526 259 C474 257 438 271 398 302 C328 360 278 435 252 526Z':'M200 526 C214 447 232 381 255 347 C265 331 275 333 284 348 C311 392 329 451 344 526 L322 526 C310 461 294 407 272 371 C268 363 264 365 259 375 C241 411 230 461 221 526Z',light),
      ...(PHASE===1?[path('M381 526 C414 451 472 398 526 390 L526 408 C480 418 436 464 408 526Z',dark)]:[]),
    ].join(''),{radius:12,lip:PHASE===1?8:5})},
  {number:4,key:'laminated-ash',label:'Laminated ash',body:()=>surface(4,
    ['#AF976D','#E9D4A4','#F2E2BD',PHASE===1?'#CBB17B':'#DDC38E'],
    ({light,dark,face})=>[
      // Broad full-face strips express construction without seam lines.
      path('M176 16H336V496H176Z',light),
      path('M336 16H496V496H336Z',PHASE===2?'#E3CD9C':dark),
      path('M56 -12 C98 132 55 329 95 526 L117 526 C78 331 124 130 81 -12Z',dark),
      path(PHASE<3?'M228 -12 C271 144 216 334 255 526 L279 526 C240 329 296 146 253 -12Z':'M235 -12 C265 145 226 332 260 526 L279 526 C246 332 284 146 255 -12Z',face),
      path('M392 -12 C359 137 407 328 379 526 L399 526 C428 329 382 139 415 -12Z',light),
    ].join(''),{radius:PHASE===1?14:10,lip:8})},
];
`;
await fs.writeFile(new URL('iterations/0'+phase+'/boards.mjs', root), source);
