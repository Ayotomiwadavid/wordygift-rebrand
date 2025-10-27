"use client"

import { useWordyGift } from "@/context/WordyGiftContext"
import { FormStepOne } from "@/components/form-step-one"
import { FormStepTwo } from "@/components/form-step-two"
import { FormStepThree } from "@/components/form-step-three"
import { TermsModal } from "@/components/terms-modal"
import { motion } from "framer-motion"
import Link from "next/link"
import { Gift } from "lucide-react"

export default function FormPage() {
  const { currentStep, resetForm } = useWordyGift()

  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-white to-blue-50">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
              <Gift className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl text-gray-900">WordyGift</span>
          </Link>
          <button onClick={resetForm} className="text-sm text-gray-600 hover:text-gray-900 transition">
            Start Over
          </button>
        </div>
      </header>

      {/* Form Container */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          {/* Progress Indicator */}
          <div className="mb-12">
            <div className="flex items-center justify-between mb-4">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center flex-1">
                  <motion.div
                    animate={{
                      backgroundColor: currentStep >= step ? "rgb(209, 63, 139)" : "rgb(229, 231, 235)",
                    }}
                    className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
                  >
                    {step}
                  </motion.div>
                  {step < 3 && (
                    <motion.div
                      animate={{
                        backgroundColor: currentStep > step ? "rgb(209, 63, 139)" : "rgb(229, 231, 235)",
                      }}
                      className="flex-1 h-1 mx-2"
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="flex justify-between text-xs text-gray-600">
              <span>Your Details</span>
              <span>Recipient Info</span>
              <span>Review & Pay</span>
            </div>
          </div>

          {/* Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl shadow-lg p-8"
          >
            {currentStep === 1 && <FormStepOne />}
            {currentStep === 2 && <FormStepTwo />}
            {currentStep === 3 && <FormStepThree />}
          </motion.div>

          {/* Trust Badges */}
          <div className="mt-8 flex justify-center gap-6 text-sm text-gray-600">
            <div className="flex items-center gap-2">
              <span>🔒</span>
              <span>Secure Payment</span>
            </div>
            <div className="flex items-center gap-2">
              <span>✓</span>
              <span>No Hidden Fees</span>
            </div>
            <div className="flex items-center gap-2">
              <span>⚡</span>
              <span>Instant Delivery</span>
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      <TermsModal />
    </main>
  )
}
