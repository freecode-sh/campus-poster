const $ = (id) => document.getElementById(id)
let palette = palettes[0],
  pin = { x: 300, y: 346 }
function lettering(id, text, limit) {
  const node = $(id)
  node.textContent = text
  node.removeAttribute('textLength')
  if (node.getComputedTextLength() > limit) {
    node.setAttribute('lengthAdjust', 'spacingAndGlyphs')
    node.setAttribute('textLength', limit)
  }
}
function updateText() {
  lettering('title', $('name').value, 544)
  lettering('sub', $('school').value.toUpperCase(), 410)
  lettering('bottom', $('line').value, 421)
  lettering('edition', 'CAMPUS 0' + ($('campus').selectedIndex + 1), 118)
  lettering('number', '1 / 1', 80)
}
function render() {
  $('paper').setAttribute('fill', palette[1])
  $('lettering').setAttribute('fill', palette[2])
  for (const button of $('colors').children)
    button.setAttribute('aria-pressed', button.title === palette[0])
  drawMap($('campus').selectedIndex, palette, $('marker').checked ? pin : null)
  updateText()
}
for (const item of palettes) {
  const button = document.createElement('button')
  button.type = 'button'
  button.title = item[0]
  button.setAttribute('aria-label', item[0])
  button.style.background =
    'linear-gradient(125deg,' + item[2] + ' 33%,' + item[3] + ' 33% 65%,' + item[4] + ' 65%)'
  button.onclick = () => {
    palette = item
    render()
  }
  $('colors').append(button)
}
$('map').onclick = (e) => {
  const point = new DOMPoint(e.clientX, e.clientY).matrixTransform(
    $('poster').getScreenCTM().inverse(),
  )
  pin = {
    x: Math.round(Math.min(546, Math.max(54, point.x))),
    y: Math.round(Math.min(613, Math.max(140, point.y))),
  }
  $('marker').checked = true
  render()
}
$('campus').onchange = () => {
  if (campuses.some((_, i) => $('campus').options[i].text === $('name').value))
    $('name').value = $('campus').value
  render()
}
$('marker').onchange = render
document.querySelector('form').oninput = updateText
document.querySelector('form').onsubmit = (e) => e.preventDefault()
document.querySelector('form').onreset = () => {
  palette = palettes[0]
  pin = { x: 300, y: 346 }
  requestAnimationFrame(render)
}
$('save').onclick = () => {
  const data = new XMLSerializer().serializeToString($('poster'))
  const link = document.createElement('a')
  link.href = URL.createObjectURL(new Blob([data], { type: 'image/svg+xml' }))
  link.download = 'campus-print.svg'
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 1500)
}
render()
