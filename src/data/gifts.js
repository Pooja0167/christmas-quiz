export const gifts = [
  { min: 10, emoji: '🏆', title: 'Christmas Champion Certificate', msg: 'Perfect score! Santa is impressed.' },
  { min: 8, emoji: '🎁', title: 'Surprise Gift', msg: 'A virtual hot chocolate with extra marshmallows!' },
  { min: 6, emoji: '📜', title: 'Digital Christmas Certificate', msg: 'Great work, little elf!' },
  { min: 4, emoji: '🖼️', title: 'Christmas Wallpaper', msg: 'A festive wallpaper for your phone.' },
  { min: 0, emoji: '💌', title: 'Christmas Greeting Card', msg: 'Merry Christmas! Thanks for playing.' },
]

export const getGift = (score) => gifts.find((g) => score >= g.min)