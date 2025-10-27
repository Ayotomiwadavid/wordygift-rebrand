"use client"

import { useWordyGift } from "@/context/WordyGiftContext"
import { motion } from "framer-motion"
import { ArrowLeft, Heart } from "lucide-react"

export function FormStepThree() {
  const { handleFormStep, handleModalVisibility, isLoading } = useWordyGift()

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Review & Confirm</h2>
        <p className="text-gray-600">You're almost there! Review the details and proceed to payment.</p>
      </div>

      <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-lg p-6 space-y-4">
        <div className="flex items-start gap-4">
          <Heart className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
          <div>
            <h3 className="font-semibold text-gray-900">Your Gift</h3>
            <p className="text-gray-600 text-sm">12 months of personalized motivational messages</p>
            <p className="text-primary font-bold text-lg mt-2">£5.00</p>
          </div>
        </div>
      </div>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600">Subtotal</span>
          <span className="font-medium">£5.00</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600">Processing Fee</span>
          <span className="font-medium">£0.00</span>
        </div>
        <div className="border-t border-gray-200 pt-3 flex justify-between">
          <span className="font-semibold text-gray-900">Total</span>
          <span className="font-bold text-primary text-lg">£5.00</span>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-700">
        <p>By proceeding, you agree to our Terms & Conditions. Your payment will be processed securely via Stripe.</p>
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => handleFormStep(2)}
          className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all duration-300 flex items-center justify-center gap-2"
        >
          <ArrowLeft className="w-5 h-5" />
          Back
        </button>
        <button
          onClick={() => handleModalVisibility(true)}
          disabled={isLoading}
          className="flex-1 px-6 py-3 bg-gradient-to-r from-primary to-primary/90 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? "Processing..." : "Proceed to Payment"}
        </button>
      </div>
    </motion.div>
  )
}
