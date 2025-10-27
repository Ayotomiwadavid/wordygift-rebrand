"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { CheckCircle, Gift, ArrowRight } from "lucide-react"

export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-white to-blue-50 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl w-full text-center space-y-8"
      >
        {/* Success Icon */}
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
          className="flex justify-center"
        >
          <div className="w-24 h-24 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center shadow-2xl">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
        </motion.div>

        {/* Content */}
        <div className="space-y-4">
          <h1 className="text-5xl font-bold text-gray-900">Payment Successful!</h1>
          <p className="text-xl text-gray-600">Your gift has been purchased and will be activated immediately.</p>
        </div>

        {/* Details Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl shadow-lg p-8 space-y-6"
        >
          <div className="space-y-4">
            <div className="flex items-center gap-4 p-4 bg-primary/5 rounded-lg">
              <Gift className="w-8 h-8 text-primary flex-shrink-0" />
              <div className="text-left">
                <p className="text-sm text-gray-600">Your Gift</p>
                <p className="font-semibold text-gray-900">12 Months of Personalized Messages</p>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-4 space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Delivery Method</span>
                <span className="font-medium">Email & WhatsApp</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">First Message</span>
                <span className="font-medium">Within 24 hours</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Frequency</span>
                <span className="font-medium">Monthly</span>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-700">
            <p>
              A confirmation email has been sent to your inbox. The recipient will receive their first personalized
              message within 24 hours.
            </p>
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="px-8 py-3 border-2 border-primary text-primary rounded-full font-semibold hover:bg-primary/5 transition-all duration-300"
          >
            Back to Home
          </Link>
          <Link
            href="/"
            className="px-8 py-3 bg-gradient-to-r from-primary to-primary/90 text-white rounded-full font-semibold hover:shadow-lg transition-all duration-300 flex items-center justify-center gap-2 group"
          >
            Give Another Gift
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </motion.div>
    </main>
  )
}
