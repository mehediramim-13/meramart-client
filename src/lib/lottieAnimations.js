/**
 * Original lightweight Lottie JSON animations created for MeraMart states
 * (empty basket, order success pulse, and compass/404).
 */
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
      nm: "Orb",
      sr: 1,
      ks: {
        o: { a: 0, k: 18 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [80, 82, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [94, 94, 100], e: [104, 104, 100] },
            { t: 45, s: [104, 104, 100], e: [94, 94, 100] },
            { t: 90, s: [94, 94, 100] },
          ],
        },
      },
      shapes: [
        {
          ty: "el",
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [118, 118] },
          nm: "Circle",
        },
        {
          ty: "fl",
          c: { a: 0, k: [0.078, 0.325, 0.176, 1] },
          o: { a: 0, k: 100 },
          nm: "Fill",
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: "AccentDot",
      sr: 1,
      ks: {
        o: { a: 0, k: 95 },
        r: { a: 0, k: 0 },
        p: {
          a: 1,
          k: [
            { t: 0, s: [118, 44, 0], e: [118, 36, 0] },
            { t: 45, s: [118, 36, 0], e: [118, 44, 0] },
            { t: 90, s: [118, 44, 0] },
          ],
        },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      shapes: [
        {
          ty: "el",
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [18, 18] },
          nm: "LeafDot",
        },
        {
          ty: "fl",
          c: { a: 0, k: [0.976, 0.451, 0.086, 1] },
          o: { a: 0, k: 100 },
          nm: "Fill",
        },
      ],
      ip: 0,
      op: 90,
      st: 0,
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
      nm: "Ring",
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [50], e: [0] },
            { t: 55, s: [0] },
          ],
        },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [80, 80, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [70, 70, 100], e: [130, 130, 100] },
            { t: 55, s: [130, 130, 100] },
          ],
        },
      },
      shapes: [
        {
          ty: "el",
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [100, 100] },
          nm: "OuterRing",
        },
        {
          ty: "st",
          c: { a: 0, k: [0.082, 0.502, 0.239, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 5 },
          nm: "Stroke",
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: "Badge",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [80, 80, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [60, 60, 100], e: [106, 106, 100] },
            { t: 18, s: [106, 106, 100], e: [100, 100, 100] },
            { t: 28, s: [100, 100, 100] },
          ],
        },
      },
      shapes: [
        {
          ty: "el",
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [92, 92] },
          nm: "BadgeCircle",
        },
        {
          ty: "fl",
          c: { a: 0, k: [0.078, 0.325, 0.176, 1] },
          o: { a: 0, k: 100 },
          nm: "Fill",
        },
      ],
      ip: 0,
      op: 60,
      st: 0,
    },
  ],
};
