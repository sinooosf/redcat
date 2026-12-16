// Both layouts are measured from the supplied reference design.
// Units are "design pixels": 1 unit = 100cqw / W of the composition.
// Desktop reference is 955 units wide, mobile reference is 266 units wide.

export const desktop = {
  name: 'desktop', W: 955, H: 870, footerTop: 860, footerH: 274,
  logo: { x: 67, y: 12, w: 36 }, wordmark: { x: 109, y: 15, fs: 21 },
  h1: { x: 62, y: 79, fs: 50.5 }, sub: { x: 62, y: 187, fs: 16.5 },
  btn: { x: 65, y: 241, w: 133, h: 30, fs: 12.5 },
  hero: { x: 391, y: 24, w: 400 },
  floats: [
    { key: 'orders', label: 'Live Orders', icon: 'bars', x: 797, y: 62, w: 125, h: 48, rot: -6, fs: 12 },
    { key: 'sales', label: 'Sales Reports', icon: 'bars', x: 808, y: 124, w: 120, h: 47, rot: -5, fs: 12 },
    { key: 'menu', label: 'Menu Editor', icon: 'fork', x: 797, y: 188, w: 117, h: 42, rot: -5, fs: 12 },
  ],
  sparkles: [{ x: 446, y: 52, s: 20 }, { x: 905, y: 22, s: 15 }, { x: 905, y: 506, s: 15 }],
  table: {
    chip: { x: 34, y: 334, h: 26, fs: 11.5 }, title: { x: 39, y: 369, fs: 19.5 },
    desc: { x: 39, y: 399, fs: 12.5 }, media: { x: 226, y: 304, w: 244, h: 166, r: 36 },
  },
  home: {
    chip: { x: 521, y: 334, h: 26, fs: 11.5 }, title: { x: 528, y: 369, fs: 22 },
    desc: { x: 528, y: 420, fs: 12.5 }, media: { x: 707, y: 300, w: 230, h: 162, r: 40 },
  },
  dash: {
    chip: { x: 32, y: 517, h: 26, fs: 11.5 }, title: { x: 37, y: 552, fs: 22 },
    desc: { x: 37, y: 609, fs: 12.5 }, media: { x: 245, y: 488, w: 340 },
  },
  menu: {
    chip: { x: 609, y: 539, h: 26, fs: 11.5 }, title: { x: 614, y: 572, fs: 22 },
    desc: { x: 614, y: 626, fs: 12 },
    cards: [
      { key: 'call', x: 757, y: 537, w: 90, h: 72 }, { key: 'chat', x: 851, y: 537, w: 90, h: 72 },
      { key: 'edit', x: 757, y: 612, w: 90, h: 72 }, { key: 'live', x: 851, y: 612, w: 90, h: 72 },
    ],
    cardFs: 11.5, iconPx: 26,
  },
  contact: {
    chip: { x: 34, y: 729, h: 26, fs: 11.5 }, title: { x: 37, y: 764, fs: 25 },
    desc: { x: 38, y: 829, fs: 13 }, form: { x: 225, y: 731, w: 289, pad: 10, gap: 6, fieldH: 27, tallH: 50, btnH: 28, fs: 11 },
  },
  ba: {
    chip: { x: 554, y: 736, h: 26, fs: 11.5 }, title: { x: 559, y: 771, fs: 21 },
    sub: { x: 559, y: 831, fs: 12.5, red: true }, media: { x: 715, y: 729, w: 207, h: 150, r: 20 },
    before: { x: 12, y: 8, w: 60, h: 22, fs: 11.5 }, after: { x: 132, y: 8, w: 58, h: 22, fs: 11.5 }, knob: 28,
  },
  footer: {
    word: { x: 492, y: 120, w: 413, fs: 96 }, copy: { x: 55, y: 224, fs: 12 },
    contact: { x: 492, y: 228, fs: 11.5, icon: 15, gap: 20, column: false },
  },
  decor: [
    { k: 'cloud', x: 835, y: -8, w: 150, o: 0.8, dur: 9 },
    { k: 'cloud', x: -75, y: 380, w: 140, o: 0.5, dur: 10, dly: -3 },
    { k: 'cloud', x: 640, y: 440, w: 170, o: 0.5, dur: 11, dly: -5 },
    { k: 'cloud', x: 520, y: 660, w: 150, o: 0.45, dur: 9, dly: -2 },
    { k: 'blob', x: 886, y: 468, w: 52, dur: 7, amp: 9, rot: -8 },
    { k: 'blob', x: -2, y: 676, w: 36, dur: 8.5, amp: 7, rot: 12, dly: -2, flip: true },
    { k: 's1', x: 640, y: 304, w: 22, dur: 6, amp: 7 },
    { k: 's2', x: 190, y: 296, w: 19, dur: 7, amp: 6, dly: -2 },
    { k: 's3', x: 598, y: 498, w: 14, dur: 5.5, amp: 5, dly: -1 },
    { k: 's4', x: 204, y: 690, w: 12, dur: 6.5, amp: 5, dly: -3 },
    { k: 's5', x: 531, y: 712, w: 10, dur: 5, amp: 4, dly: -4 },
  ],
  line: 'M 372,214 C 338,240 350,274 394,281 C 480,296 640,302 790,284 C 835,276 790,296 725,300 C 690,310 694,360 690,400 C 688,450 650,490 560,487 C 470,484 380,494 300,484 C 250,478 236,522 244,562 C 250,612 262,664 330,690 C 420,714 540,718 600,702 C 650,692 545,716 536,760 C 530,800 540,840 536,890',
  blobs: [
    { x: 140, y: 40, w: 880, h: 560, c: '#fcd2d0', o: 0.95, b: 34 },
    { x: 610, y: 190, w: 760, h: 200, c: '#fbd2d0', o: 0.75, b: 30 },
    { x: 20, y: 300, w: 220, h: 170, c: '#f9c6c4', o: 0.85, b: 22 },
    { x: 690, y: 560, w: 640, h: 440, c: '#fde1df', o: 0.9, b: 40 },
    { x: 410, y: 600, w: 640, h: 220, c: '#fbd3d1', o: 0.8, b: 34 },
    { x: 470, y: 790, w: 760, h: 220, c: '#fdeceb', o: 0.9, b: 30 },
  ],
};

export const mobile = {
  name: 'mobile', W: 266, H: 1002, footerTop: 992, footerH: 165,
  logo: { x: 114, y: 17, w: 39 }, wordmark: null,
  h1: { x: 12, y: 60, fs: 27 }, sub: { x: 12, y: 119, fs: 11 },
  btn: { x: 10, y: 161, w: 118, h: 30, fs: 11 },
  hero: { x: 79, y: 186, w: 154 },
  floats: [],
  sparkles: [{ x: 244, y: 232, s: 12 }],
  table: {
    chip: { x: 11, y: 308, h: 22, fs: 9.8 }, title: { x: 15, y: 333, fs: 14.6 },
    desc: { x: 15, y: 354, fs: 10.5 }, media: { x: 160, y: 309, w: 93, h: 81, r: 18 },
  },
  home: {
    chip: { x: 11, y: 413, h: 22, fs: 9.8 }, title: { x: 15, y: 441, fs: 16.4 },
    desc: { x: 15, y: 476, fs: 10.5 }, media: { x: 160, y: 417, w: 94, h: 90, r: 18 },
  },
  dash: {
    chip: { x: 11, y: 529, h: 22, fs: 9.8 }, title: { x: 15, y: 556, fs: 16.4 },
    desc: { x: 15, y: 594, fs: 10.5 }, media: { x: 126, y: 527, w: 136 },
  },
  menu: {
    chip: { x: 12, y: 647, h: 22, fs: 9.8 }, title: { x: 17, y: 674, fs: 16.4 },
    desc: { x: 17, y: 712, fs: 10.5, dark: true },
    cards: [
      { key: 'call', x: 140, y: 648, w: 56, h: 48 }, { key: 'chat', x: 198, y: 648, w: 54, h: 48 },
      { key: 'edit', x: 140, y: 699, w: 56, h: 48 }, { key: 'live', x: 198, y: 699, w: 54, h: 48 },
    ],
    cardFs: 7.5, iconPx: 15,
  },
  contact: {
    chip: { x: 12, y: 773, h: 22, fs: 9.8 }, title: { x: 17, y: 800, fs: 16 },
    desc: { x: 17, y: 820, fs: 10.5, dark: true }, form: { x: 18, y: 842, w: 237, pad: 3.5, gap: 3, fieldH: 24, tallH: 28, btnH: 23, fs: 8.5 },
  },
  ba: {
    chip: { x: 12, y: 948, h: 20, fs: 9.8 }, title: { x: 18, y: 973, fs: 14.4 },
    sub: { x: 18, y: 1006, fs: 9.5, dark: true }, media: { x: 155, y: 952, w: 101, h: 74, r: 12 },
    before: { x: 6, y: 5, w: 32, h: 12, fs: 6 }, after: { x: 62, y: 5, w: 30, h: 12, fs: 6 }, knob: 14,
  },
  footer: {
    word: { x: 48, y: 50, w: 180, fs: 40 }, copy: { x: 68, y: 153, fs: 7.6 },
    contact: { x: 60, y: 92, fs: 9, icon: 12, gap: 5, column: true },
  },
  decor: [
    { k: 'cloud', x: 190, y: 4, w: 70, o: 0.9, dur: 9 },
    { k: 'cloud', x: 205, y: 288, w: 62, o: 0.5, dur: 10, dly: -3 },
    { k: 'cloud', x: 175, y: 650, w: 80, o: 0.4, dur: 11, dly: -4 },
    { k: 'cloud', x: 208, y: 530, w: 60, o: 0.45, dur: 9, dly: -2 },
    { k: 'blob', x: 228, y: 24, w: 24, dur: 7, amp: 5, rot: -8 },
    { k: 'blob', x: 232, y: 772, w: 20, dur: 8, amp: 4, rot: 10, flip: true },
    { k: 's1', x: 20, y: 204, w: 11, dur: 6, amp: 4 },
    { k: 's2', x: 132, y: 295, w: 8, dur: 7, amp: 3, dly: -2 },
    { k: 's3', x: 4, y: 506, w: 7, dur: 5.5, amp: 3, dly: -1 },
    { k: 's4', x: 128, y: 633, w: 6, dur: 6.5, amp: 3, dly: -3 },
    { k: 's5', x: 244, y: 520, w: 6, dur: 5, amp: 3, dly: -4 },
  ],
  line: 'M 70,214 C 40,236 46,262 86,268 C 150,278 210,264 246,246 C 266,238 252,288 200,298 C 160,306 152,330 154,360 C 156,395 148,410 150,440 C 152,480 140,500 142,528 C 144,570 146,610 160,632 C 200,642 262,628 262,670 C 264,720 262,770 262,830 C 262,900 264,950 262,990',
  blobs: [
    { x: -20, y: 20, w: 330, h: 230, c: '#fcd2d0', o: 0.95, b: 22 },
    { x: 110, y: 110, w: 230, h: 120, c: '#f9c6c4', o: 0.8, b: 18 },
    { x: -40, y: 300, w: 180, h: 200, c: '#fde3e1', o: 0.9, b: 20 },
    { x: 120, y: 560, w: 260, h: 220, c: '#fde1df', o: 0.9, b: 22 },
    { x: 20, y: 820, w: 300, h: 160, c: '#fdeceb', o: 0.9, b: 20 },
  ],
};
