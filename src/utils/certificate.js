export function downloadGift({ name, score, gift }) {
  const tall = gift.title.includes('Wallpaper')
  const canvas = document.createElement('canvas')
  canvas.width = tall ? 1080 : 1200
  canvas.height = tall ? 1920 : 800
  const ctx = canvas.getContext('2d')
  const x = canvas.width / 2
  const y = canvas.height / 2

  ctx.fillStyle = '#0F3D2E'
  ctx.fillRect(0, 0, canvas.width, canvas.height)
  ctx.strokeStyle = '#D4AF37'
  ctx.lineWidth = 16
  ctx.strokeRect(40, 40, canvas.width - 80, canvas.height - 80)
  ctx.textAlign = 'center'

  const write = (text, dy, size, color = '#F8FAF7') => {
    ctx.fillStyle = color
    ctx.font = `bold ${size}px Georgia`
    ctx.fillText(text, x, y + dy, canvas.width - 140)
  }
  write('🎄', -220, 110)
  write(gift.title, -80, 56, '#D4AF37')
  write(name, 30, 60)
  write(gift.msg, 130, 34)
  if (!tall) write(`Score: ${score}/10`, 220, 34)

  const link = document.createElement('a')
  link.download = 'christmas-gift.png'
  link.href = canvas.toDataURL('image/png')
  link.click()
}