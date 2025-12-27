import { useState, useContext } from 'react'
import { motion } from 'framer-motion'
import { ThemeContext } from '../../context/ThemeContext'

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { dark, setDark } = useContext(ThemeContext)

  return (
    <nav className="fixed top-0 left-0 w-full z-50
      bg-white/80 dark:bg-gray-900/80 backdrop-blur
      border-b border-gray-200 dark:border-gray-800">

      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo */}
        <h1 className="text-xl font-bold text-primary">
          FlowvaHub
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href="#features" className="hover:text-primary transition">Features</a>
          <a href="#community" className="hover:text-primary transition">Community</a>
          <a href="#faq" className="hover:text-primary transition">FAQ</a>

          {/* Dark mode toggle */}
          <button
            onClick={() => setDark(!dark)}
            className="text-xl"
            aria-label="Toggle theme"
          >
            {dark ? '🌞' : '🌙'}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={() => setDark(!dark)}
            className="text-xl"
            aria-label="Toggle theme"
          >
            {dark ? '🌞' : '🌙'}
          </button>

          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-2xl"
            aria-label="Toggle menu"
          >
            ☰
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-white dark:bg-gray-900
            px-6 pb-4 border-t dark:border-gray-800"
        >
          <a className="block py-3 hover:text-primary transition">Features</a>
          <a className="block py-3 hover:text-primary transition">Community</a>
          <a className="block py-3 hover:text-primary transition">FAQ</a>
        </motion.div>
      )}
    </nav>
  )
}
