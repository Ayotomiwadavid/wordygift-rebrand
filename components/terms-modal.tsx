"use client"

import { useWordyGift } from "@/context/WordyGiftContext"
import { motion, AnimatePresence } from "framer-motion"
import { X } from "lucide-react"
import { useState } from "react"

export function TermsModal() {
  const { showModal, handleModalVisibility, handleSubmit, isLoading } = useWordyGift()
  const [agreed, setAgreed] = useState(false)

  return (
    <AnimatePresence>
      {showModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            className="bg-white rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto"
          >
            <div className="sticky top-0 bg-white border-b border-gray-200 p-6 flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Terms & Conditions</h2>
              <button
                onClick={() => handleModalVisibility(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-4 text-gray-600 text-sm">
              <section>
                <h3 className="font-semibold text-gray-900 mb-2">1. Service Description</h3>
                <p>
                  WordyGift provides a 12-month subscription service delivering personalized motivational messages to
                  recipients via email and WhatsApp.
                </p>
              </section>

              <section>
                <h3 className="font-semibold text-gray-900 mb-2">2. Payment Terms</h3>
                <p>
                  A one-time payment of £5.00 grants access to the full 12-month service. No recurring charges will be
                  applied.
                </p>
              </section>

              <section>
                <h3 className="font-semibold text-gray-900 mb-2">3. Refund Policy</h3>
                <p>
                  Refunds are available within 14 days of purchase if the service has not been activated. After
                  activation, no refunds are available.
                </p>
              </section>

              <section>
                <h3 className="font-semibold text-gray-900 mb-2">4. Data Privacy</h3>
                <p>
                  We collect and process personal data in accordance with GDPR regulations. Your data will not be shared
                  with third parties without consent.
                </p>
              </section>

              <section>
                <h3 className="font-semibold text-gray-900 mb-2">5. Limitation of Liability</h3>
                <p>
                  WordyGift is provided "as is" without warranties. We are not liable for indirect or consequential
                  damages.
                </p>
              </section>
            </div>

            <div className="border-t border-gray-200 p-6 space-y-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="w-5 h-5 rounded border-gray-300 text-primary focus:ring-primary"
                />
                <span className="text-gray-700 font-medium">I agree to the Terms & Conditions</span>
              </label>

              <div className="flex gap-4">
                <button
                  onClick={() => handleModalVisibility(false)}
                  className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-all duration-300"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={!agreed || isLoading}
                  className="flex-1 px-6 py-3 bg-gradient-to-r from-primary to-primary/90 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? "Processing..." : "Complete Purchase"}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
