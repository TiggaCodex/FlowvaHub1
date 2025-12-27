
import { motion } from 'framer-motion'

export default function ReferralCard({ referralLink }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white dark:bg-gray-900 p-6 rounded-xl shadow-md"
    >
      <h3 className="text-lg font-semibold mb-2 dark:text-white">Your Referral Link</h3>
      <p className="text-gray-600 dark:text-gray-300 mb-4 break-all">{referralLink}</p>
      <button
        onClick={() => navigator.clipboard.writeText(referralLink)}
        className="bg-primary text-white px-4 py-2 rounded hover:bg-primary/90 transition"
      >
        Copy Link
      </button>
    </motion.div>
  )
}
