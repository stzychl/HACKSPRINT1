window.FILM = {
  duration: 88.2,
  accent: "#2563eb",
  musicGain: -16,
  stations: [
    {
      t: 0.0,
      x: 2200,
      y: 2000,
      zoom: 1.0,
      flight: 0,
      push: 1.04,
      dx: 6,
      dy: 3,
      items: [
        { type: "label", text: "STOPPED · CELL 04", x: 1830, y: 1490, at: 0.1, rot: -2, size: 22 },
        { type: "cutout", src: "assets/img/robot_solid.png", x: 1880, y: 1580, w: 560, h: 560, at: 0.25, rot: -1 },
        { type: "marker", kind: "slash", x: 1960, y: 1780, w: 380, h: 140, at: 0.96, rot: -4 },
        { type: "cutout", src: "assets/img/manual_pdf.png", x: 2250, y: 1930, w: 340, h: 340, at: 6.96, rot: 4 },
        { type: "hand", text: "500 pages?", x: 1890, y: 2180, size: 68, at: 7.6, rot: -5 }
      ]
    },
    {
      t: 9.4,
      x: 3700,
      y: 2120,
      zoom: 1.02,
      flight: 0.9,
      hop: 0.18,
      push: 1.05,
      items: [
        { type: "cutout", src: "assets/img/robot_xray.png", x: 3380, y: 1650, w: 620, h: 620, at: 9.8, rot: 1 },
        { type: "marker", kind: "ring", x: 3535, y: 1845, w: 295, h: 245, at: 10.64 },
        { type: "text", text: "NOW YOU CAN", x: 3440, y: 2300, size: 64, at: 11.44, rot: -1 }
      ]
    },
    {
      t: 12.6,
      x: 5200,
      y: 1820,
      zoom: 0.96,
      flight: 0.9,
      hop: 0.2,
      items: [
        { type: "card", num: "01", title: "ROBOVIZ AR", wide: true, x: 4800, y: 1350, at: 12.96, rot: -1 },
        { type: "label", text: "ABB IRB 2600 · 150 PARTS", x: 4810, y: 1595, at: 15.84, size: 22, rot: 1 },
        { type: "marker", kind: "underline", x: 4815, y: 1705, w: 365, h: 28, at: 18.4 },
        { type: "cutout", src: "assets/img/gear_bearing.png", x: 4940, y: 1720, w: 500, h: 500, at: 22.16, rot: 2 },
        { type: "note", text: "true axis\nkinematics", color: "yellow", x: 4810, y: 2145, at: 26.0, rot: -4, size: 42 }
      ]
    },
    {
      t: 28.0,
      x: 6650,
      y: 2580,
      zoom: 0.98,
      flight: 0.9,
      hop: 0.18,
      items: [
        {
          type: "page",
          title: "J5_wrist_oring",
          lines: [
            "AXIS      J5 · Y (global)",
            "BASIS     Manual 3HAC035504",
            "FASTENER  5 x M8x20 + washers",
            "MATERIAL  Rubber_Black"
          ],
          w: 620,
          h: 410,
          size: 24,
          lh: 46,
          x: 6340,
          y: 2295,
          at: 28.2,
          rot: -1
        },
        { type: "box", x: 6365, y: 2450, w: 570, h: 195, tag: "SPEC", at: 31.52 },
        { type: "label", text: "ONE BROWSER TAB", x: 6440, y: 2765, at: 35.2, size: 24, rot: 1 },
        {
          type: "cursor",
          name: "Tech",
          x: 6300,
          y: 2300,
          at: 28.1,
          path: [
            [28.16, 6860, 2620],
            [29.6, 6630, 2495],
            [31.52, 6690, 2540],
            [33.36, 6660, 2610]
          ],
          clicks: [28.4, 31.6, 33.4]
        }
      ]
    },
    {
      t: 36.4,
      x: 5200,
      y: 3460,
      zoom: 1.0,
      flight: 0.9,
      hop: 0.2,
      items: [
        { type: "card", num: "02", title: "J5 FAULT LAB", wide: true, x: 4800, y: 2970, at: 36.56, rot: 1 },
        { type: "print", src: "assets/img/wrist_oil.png", w: 580, h: 435, caption: "wrist O-ring oil weep", x: 4910, y: 3185, at: 38.24, rot: -2 },
        { type: "marker", kind: "ring2", x: 5110, y: 3320, w: 190, h: 190, at: 39.44 },
        { type: "hand", text: "prove root cause", x: 4930, y: 3685, size: 64, at: 42.8, rot: -3 }
      ]
    },
    {
      t: 44.3,
      x: 3680,
      y: 3820,
      zoom: 1.02,
      flight: 0.9,
      hop: 0.18,
      items: [
        { type: "card", num: "03", title: "CROSS ORDER", wide: true, x: 3280, y: 3310, at: 44.48, rot: -1 },
        { type: "cutout", src: "assets/img/wrist_bolts.png", x: 3410, y: 3500, w: 520, h: 520, at: 45.28, rot: 2 },
        { type: "marker", kind: "ring3", x: 3590, y: 3510, w: 185, h: 175, at: 46.24 },
        { type: "note", text: "5× M8×20\none vanishes", color: "pink", x: 3240, y: 3930, at: 48.56, rot: -4, size: 38 },
        { type: "marker", kind: "arrow", x: 3650, y: 3660, w: 180, h: 180, at: 51.28, rot: 35 }
      ]
    },
    {
      t: 52.6,
      x: 2140,
      y: 3640,
      zoom: 1.0,
      flight: 0.9,
      hop: 0.18,
      items: [
        {
          type: "page",
          title: "FOUND INSIDE",
          lines: [
            "• 5× conical washers",
            "• Failed wrist O-ring",
            "• Pitted J5 bearing"
          ],
          w: 580,
          h: 350,
          size: 27,
          lh: 48,
          x: 1850,
          y: 3140,
          at: 52.96,
          rot: 1
        },
        { type: "cutout", src: "assets/img/gear_bearing.png", x: 1930, y: 3510, w: 430, h: 430, at: 55.47, rot: -2 },
        { type: "hand", text: "one screw at a time", x: 1880, y: 3955, size: 60, at: 61.71, rot: -2 },
        { type: "marker", kind: "under2", x: 1890, y: 4030, w: 440, h: 28, at: 62.03 }
      ]
    },
    {
      t: 63.1,
      x: 680,
      y: 2860,
      zoom: 0.96,
      flight: 0.9,
      hop: 0.2,
      items: [
        { type: "card", num: "04", title: "REAL WORLD", wide: true, x: 300, y: 2330, at: 63.55, rot: -1 },
        { type: "print", src: "assets/img/ar_tablet.png", w: 560, h: 420, caption: "AR Camera + Measure", x: 370, y: 2530, at: 65.31, rot: -2 },
        { type: "label", text: "MEASURE · TRUE METERS", x: 340, y: 3005, at: 70.19, size: 20, rot: 1 },
        { type: "cutout", src: "assets/img/vr_headset.png", x: 740, y: 2970, w: 320, h: 250, at: 72.35, rot: 4 },
        { type: "hand", text: "1:1 scale", x: 370, y: 3110, size: 62, at: 74.51, rot: -3 }
      ]
    },
    {
      t: 76.0,
      x: 3650,
      y: 2450,
      zoom: 0.145,
      flight: 1.0,
      hop: 0.24,
      push: 1.02,
      items: []
    },
    {
      t: 80.2,
      x: 2200,
      y: 180,
      zoom: 1.0,
      flight: 0.9,
      hop: 0.22,
      push: 1.03,
      items: [
        {
          type: "page",
          title: "WHY ROBOVIZ AR",
          lines: [
            "• One browser tab",
            "• Zero backend",
            "• 150 real internal parts",
            "• 7 guided fault labs"
          ],
          w: 600,
          h: 390,
          size: 26,
          lh: 46,
          x: 1900,
          y: -195,
          at: 80.43,
          rot: -1
        },
        { type: "stamp", text: "INSIDE\nOUT", w: 360, h: 170, size: 58, color: "red", x: 2020, y: 250, at: 82.35, rot: -7 },
        { type: "text", text: "ROBOVIZ AR", x: 1930, y: 475, size: 80, at: 83.87, rot: 0 }
      ]
    }
  ]
};
