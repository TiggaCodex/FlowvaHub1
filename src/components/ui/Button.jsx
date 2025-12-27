export default function Button({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-primary text-white px-6 py-3 rounded-xl font-semibold
      hover:scale-105 transition-transform shadow-lg"
    >
      {children}
    </button>
  )
}
