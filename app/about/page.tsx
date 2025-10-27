"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Gift, Heart, Sparkles, ArrowRight } from "lucide-react"

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-white to-blue-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
              <Gift className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl text-gray-900">WordyGift</span>
          </Link>
          <Link
            href="/form"
            className="px-6 py-2 bg-primary text-white rounded-full font-medium hover:shadow-lg hover:shadow-primary/30 transition-all duration-300"
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
            <h1 className="text-5xl sm:text-6xl font-bold text-gray-900">
              About{" "}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                WordyGift
              </span>
            </h1>
            <p className="text-xl text-gray-600">
              We believe that meaningful gifts create lasting memories and strengthen relationships.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-4xl mx-auto space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <h2 className="text-4xl font-bold text-gray-900">Our Mission</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              At WordyGift, we're on a mission to transform the way people give gifts. We believe that the most
              meaningful gifts aren't always the most expensive—they're the ones that show you truly understand and care
              about someone.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              By combining AI-powered personalization with human emotion, we've created a gift that keeps on giving
              throughout the year, delivering joy and inspiration month after month.
            </p>
          </motion.div>

          {/* Values */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16"
          >
            {[
              {
                icon: Heart,
                title: "Meaningful",
                description: "We create gifts that truly matter and strengthen relationships.",
              },
              {
                icon: Sparkles,
                title: "Personalized",
                description: "Every message is crafted specifically for the recipient.",
              },
              {
                icon: Gift,
                title: "Accessible",
                description: "Quality gifting shouldn't break the bank. Just £5 for a year of joy.",
              },
            ].map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center space-y-4"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl flex items-center justify-center mx-auto">
                  <value.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary via-primary/90 to-secondary">
        <motion.div
          className="max-w-4xl mx-auto text-center space-y-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white">Ready to Give a Meaningful Gift?</h2>
          <p className="text-xl text-white/90">Start creating the perfect gift today. Just £5 for 12 months of joy.</p>
          <Link
            href="/form"
            className="px-10 py-4 bg-white text-primary rounded-full font-bold text-lg hover:shadow-2xl hover:shadow-white/30 transition-all duration-300 inline-flex items-center gap-2 group"
          >
            Get Started for £5
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-sm">© 2025 WordyGift. All rights reserved.</p>
        </div>
      </footer>
    </main>
  )
}
