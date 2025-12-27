export default function EmptyState({ message = "No data available" }) {
  return <p className="text-center py-10 text-gray-400">{message}</p>
}
