import { motion } from 'motion/react'

// 4 characters, 3 images: elf ke liye abhi santa.jpg
const images = {
  santa: 'santa.jpg',
  snowman: 'santa1.jpg',
  reindeer: 'santa2.jpg',
  elf: 'santa.jpg',
}

export default function Buddy({ kind, size = 180 }) {
  return (
    <motion.img
      src={`/characters/${images[kind]}`}
      alt="Christmas friend"
      style={{ width: size, height: size }}
      className="rounded-full border-4 border-gold object-cover"
      animate={{ y: [0, -10, 0], rotate: [-4, 4, -4] }}
      transition={{ duration: 1.8, repeat: Infinity }}
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.85 }}
    />
  )
}