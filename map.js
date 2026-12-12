// Each campus has a street angle and a different body of water.
const campuses = [
  { angle: -17, water: 'M-140 447 Q80 343 211 450 T448 455 T770 365', width: 67 },
  { angle: 28, water: 'M-160 600 Q252 676 409 487 T530 233 T770 -50 L900 1100 H-160Z', width: 12 },
  {
    angle: 9,
    water: 'M-130 110 C320 -70 174 105 339 122 S510 72 650 122 L750 -300 H-130Z',
    width: 25,
  },
]
const palettes = [
  ['Riviera', '#fff6df', '#142e39', '#087ab2', '#99c277', '#f45a32'],
  ['Marigold', '#ffedc5', '#521f25', '#e06637', '#f9b73e', '#1c6481'],
  ['Midnight', '#172842', '#f8e4ca', '#356d90', '#297066', '#ff8372'],
  ['Graphite', '#faf7ed', '#262628', '#90989d', '#c6c4bd', '#be2828'],
]
function drawMap(index, palette, pin) {
  const [, paper, ink, blue, green, red] = palette
  const { angle, water, width } = campuses[index]
  const map = document.querySelector('#map')
  map.replaceChildren()
  function shape(parent, tag, attributes) {
    const el = document.createElementNS('http://www.w3.org/2000/svg', tag)
    for (const [key, value] of Object.entries(attributes)) el.setAttribute(key, value)
    parent.append(el)
    return el
  }
  function rect(x, y, width, height, fill, rx = 0) {
    shape(city, 'rect', { x, y, width, height, fill, rx })
  }
  function road(d, stroke, size, fill = 'none') {
    shape(city, 'path', { d, stroke, 'stroke-width': size, fill })
  }
  const city = shape(map, 'g', {
    transform: 'translate(300 346) rotate(' + angle + ') translate(-300 -300)',
  })
  rect(-200, -200, 1000, 1000, paper)
  // Seeded footprints keep the geography fixed when changing inks.
  let state = index + 37
  function random() {
    state = (state * 16807) % 2147483647
    return state / 2147483647
  }
  for (let x = -180; x < 780; x += 80)
    for (let y = -180; y < 780; y += 60) {
      if (x >= 140 && x < 460 && y >= 180 && y < 420) continue
      if (random() < 0.11) {
        rect(x + 3, y + 3, 70, 50, green, 3)
        for (let j = 0; j < 7; j++)
          shape(city, 'circle', {
            cx: x + random() * 56 + 10,
            cy: y + random() * 36 + 10,
            r: 4,
            fill: ink,
          })
        continue
      }
      for (let col = 0; col < 4; col++)
        for (let row = 0; row < 3; row++) {
          const a = x + 4 + col * 18,
            b = y + 4 + row * 17
          if (random() < 0.08) continue
          rect(a, b, Math.floor(random() * 6) + 9, Math.floor(random() * 5) + 9, ink)
          if (random() < 0.4) rect(a + 8, b + 7, 7, 7, paper)
        }
    }
  rect(140, 180, 320, 240, green)
  for (let x = 145; x < 460; x += 78) rect(x, 180, 6, 240, paper)
  for (let y = 185; y < 420; y += 56) rect(140, y, 320, 6, paper)
  road('M145 185L457 410M145 410L457 185', paper, 5)
  rect(247, 249, 106, 94, ink)
  rect(257, 259, 86, 74, paper)
  rect(264, 266, 72, 60, green)
  road('M264 266L336 326M264 326L336 266', paper, 4)
  for (const x of [164, 398])
    for (const y of [205, 263, 320, 372]) {
      rect(x, y, 40, 23, ink)
      rect(x + 9, y + 11, 22, 13, green)
    }
  for (const x of [243, 282, 321]) for (const y of [203, 365]) rect(x, y, 32, 29, ink)
  for (const y of [194, 403])
    for (let x = 155; x < 450; x += 15) shape(city, 'circle', { cx: x, cy: y, r: 3, fill: ink })
  road(water, paper, width + 20, index ? paper : 'none')
  road(water, blue, width, index ? blue : 'none')
  for (const x of [137, 460]) {
    const d = 'M' + x + ' -150V800'
    road(d, paper, 10)
    road(d, ink, 2)
  }
  road('M-160 680L128 175L630 -100', paper, 13)
  road('M-160 680L128 175L630 -100', ink, 2)
  if (pin) {
    const marker = shape(map, 'g', { transform: 'translate(' + pin.x + ' ' + pin.y + ')' })
    shape(marker, 'path', {
      d: 'M0 0Q-23 -25 -23 -39A23 23 0 1 1 23 -39Q23 -25 0 0',
      fill: red,
      stroke: paper,
      'stroke-width': 3,
    })
    shape(marker, 'circle', { cx: 0, cy: -39, r: 8, fill: paper })
  }
}
