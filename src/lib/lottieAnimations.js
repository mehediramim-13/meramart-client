/**
 * Original lightweight spec-compliant Lottie 5.7 JSON animations created for
 * MeraMart states (empty basket pulse + accent orb, and verified payment ring).
 */
const IDENTITY_TRANSFORM = {
  ty: "tr",
  p: { a: 0, k: [0, 0] },
  a: { a: 0, k: [0, 0] },
  s: { a: 0, k: [100, 100] },
  r: { a: 0, k: 0 },
  o: { a: 0, k: 100 },
  sk: { a: 0, k: 0 },
  sa: { a: 0, k: 0 },
};

export const emptyBasketLottie = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 90,
  w: 160,
  h: 160,
  nm: "MeraMart Empty",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "SoftRing",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [80, 80, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            {
              t: 0,
              s: [92, 92, 100],
              i: { x: [0.42, 0.42, 0.42], y: [1, 1, 1] },
              o: { x: [0.58, 0.58, 0.58], y: [0, 0, 0] },
            },
            {
              t: 45,
              s: [106, 106, 100],
              i: { x: [0.42, 0.42, 0.42], y: [1, 1, 1] },
              o: { x: [0.58, 0.58, 0.58], y: [0, 0, 0] },
            },
            { t: 90, s: [92, 92, 100] },
          ],
        },
      },
      ao: 0,
      shapes: [
        {
          ty: "gr",
          nm: "RingGroup",
          it: [
            {
              ty: "el",
              d: 1,
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [112, 112] },
              nm: "OuterCircle",
            },
            {
              ty: "st",
              c: { a: 0, k: [0.078, 0.325, 0.176, 1] },
              o: { a: 0, k: 24 },
              w: { a: 0, k: 3 },
              lc: 2,
              lj: 2,
              nm: "RingStroke",
            },
            {
              ty: "fl",
              c: { a: 0, k: [0.078, 0.325, 0.176, 1] },
              o: { a: 0, k: 10 },
              r: 1,
              nm: "RingFill",
            },
            IDENTITY_TRANSFORM,
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
      bm: 0,
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: "AccentDot",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: {
          a: 1,
          k: [
            {
              t: 0,
              s: [122, 42, 0],
              i: { x: 0.42, y: 1 },
              o: { x: 0.58, y: 0 },
            },
            {
              t: 45,
              s: [122, 32, 0],
              i: { x: 0.42, y: 1 },
              o: { x: 0.58, y: 0 },
            },
            { t: 90, s: [122, 42, 0] },
          ],
        },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      ao: 0,
      shapes: [
        {
          ty: "gr",
          nm: "DotGroup",
          it: [
            {
              ty: "el",
              d: 1,
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [16, 16] },
              nm: "Dot",
            },
            {
              ty: "fl",
              c: { a: 0, k: [0.976, 0.451, 0.086, 1] },
              o: { a: 0, k: 100 },
              r: 1,
              nm: "DotFill",
            },
            IDENTITY_TRANSFORM,
          ],
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
      bm: 0,
    },
  ],
};

export const successCheckLottie = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 60,
  w: 160,
  h: 160,
  nm: "MeraMart Success",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "PulseRing",
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [70], i: { x: [0.2], y: [1] }, o: { x: [0.8], y: [0] } },
            { t: 55, s: [0] },
          ],
        },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [80, 80, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            {
              t: 0,
              s: [70, 70, 100],
              i: { x: [0.2, 0.2, 0.2], y: [1, 1, 1] },
              o: { x: [0.8, 0.8, 0.8], y: [0, 0, 0] },
            },
            { t: 55, s: [132, 132, 100] },
          ],
        },
      },
      ao: 0,
      shapes: [
        {
          ty: "gr",
          nm: "PulseGroup",
          it: [
            {
              ty: "el",
              d: 1,
              p: { a: 0, k: [0, 0] },
              s: { a: 0, k: [96, 96] },
              nm: "OuterRing",
            },
            {
              ty: "st",
              c: { a: 0, k: [0.082, 0.502, 0.239, 1] },
              o: { a: 0, k: 100 },
              w: { a: 0, k: 4 },
              lc: 2,
              lj: 2,
              nm: "Stroke",
            },
            IDENTITY_TRANSFORM,
          ],
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
      bm: 0,
    },
  ],
};
