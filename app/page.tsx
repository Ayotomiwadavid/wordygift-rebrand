"use client"

import { motion } from "framer-motion"
import { ArrowRight, Gift, Sparkles, Heart, Zap } from "lucide-react"
import Link from "next/link"

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" },
    },
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-white via-white to-blue-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
              <Gift className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl text-gray-900">WordyGift</span>
          </div>
          <Link
            href="/form"
            className="px-6 py-2 bg-primary text-white rounded-full font-medium hover:shadow-lg hover:shadow-primary/30 transition-all duration-300"
          >
            Get Started
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Left: Content */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div className="space-y-4">
                <motion.h1
                  className="text-5xl sm:text-6xl font-bold text-gray-900 leading-tight"
                  variants={itemVariants}
                >
                  🎁 The Birthday Gift That Lasts{" "}
                  <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                    All Year!
                  </span>
                </motion.h1>
                <motion.p className="text-xl text-gray-600 leading-relaxed" variants={itemVariants}>
                  Tired of giving the same old birthday gifts? Give something unique: a 12-month subscription of
                  personalized messages designed to inspire, motivate, and brighten their year.
                </motion.p>
              </div>

              <motion.div className="flex flex-col sm:flex-row gap-4" variants={itemVariants}>
                <Link
                  href="/form"
                  className="px-8 py-4 bg-gradient-to-r from-primary to-primary/90 text-white rounded-full font-semibold hover:shadow-xl hover:shadow-primary/40 transition-all duration-300 flex items-center justify-center gap-2 group"
                >
                  Get Started for £5
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <button className="px-8 py-4 border-2 border-secondary text-secondary rounded-full font-semibold hover:bg-secondary/5 transition-all duration-300">
                  Learn More
                </button>
              </motion.div>

              {/* Trust Indicators */}
              <motion.div className="flex flex-col gap-3 pt-4" variants={itemVariants}>
                <div className="flex items-center gap-3 text-gray-700">
                  <Sparkles className="w-5 h-5 text-secondary" />
                  <span className="font-medium">AI-Powered Personalization</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <Heart className="w-5 h-5 text-primary" />
                  <span className="font-medium">Delivered Monthly via Email & WhatsApp</span>
                </div>
                <div className="flex items-center gap-3 text-gray-700">
                  <Zap className="w-5 h-5 text-secondary" />
                  <span className="font-medium">One-Time Payment, No Subscriptions</span>
                </div>
              </motion.div>
            </motion.div>

            {/* Right: Hero Image */}
            <motion.div variants={itemVariants} className="relative h-96 lg:h-full flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-3xl blur-3xl" />
              <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
                className="relative z-10"
              >
                <img
                  src="/ai-robot-mascot-holding-glowing-gift-box-colorful.jpg"
                  alt="AI Robot with Gift"
                  className="w-full h-full object-contain drop-shadow-2xl"
                />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            {/* Left: Image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative h-96 rounded-3xl overflow-hidden shadow-2xl"
            >
              <img
                src="/person-receiving-personalized-message-on-phone-smi.jpg"
                alt="Person receiving message"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent" />
            </motion.div>

            {/* Right: Content */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900">
                Meet WordyGift – The Gift That{" "}
                <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  Keeps On Giving
                </span>
              </h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                At WordyGift, we make gifting simple and meaningful. For just £5, you can give a loved one 12 months of
                personalized motivational messages, crafted by AI to match their personality and interests.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                No stress, no delays—our gifts are instantly delivered and bring joy month after month via email or
                WhatsApp. The perfect last-minute gift that keeps on giving!
              </p>
              <Link
                href="/about"
                className="px-8 py-3 border-2 border-primary text-primary rounded-full font-semibold hover:bg-primary/5 transition-all duration-300 inline-flex items-center gap-2 group"
              >
                Explore More
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-blue-50 to-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">The 3 Easy and Simple Steps</h2>
            <p className="text-xl text-gray-600">From purchase to joy, it's that simple</p>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {/* Step 1 */}
            <motion.div variants={itemVariants} className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
              <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-primary/70 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                  <Gift className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">You Buy the Gift</h3>
                <p className="text-gray-600 leading-relaxed">
                  With a one-time £5 payment, you set up a year-long surprise for someone special. No subscriptions, no
                  hidden fees—just a thoughtful, long-lasting gift.
                </p>
                <div className="absolute top-8 right-8 text-5xl font-bold text-primary/10">01</div>
              </div>
            </motion.div>

            {/* Step 2 */}
            <motion.div variants={itemVariants} className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-primary/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
              <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                <div className="w-16 h-16 bg-gradient-to-br from-secondary to-secondary/70 rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">We Customize It</h3>
                <p className="text-gray-600 leading-relaxed">
                  Our AI crafts personalized motivational messages tailored to their name, personality, and interests,
                  ensuring each one feels meaningful and unique.
                </p>
                <div className="absolute top-8 right-8 text-5xl font-bold text-secondary/10">02</div>
              </div>
            </motion.div>

            {/* Step 3 */}
            <motion.div variants={itemVariants} className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
              <div className="relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 h-full">
                <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mb-6 shadow-lg">
                  <Heart className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">They Receive Monthly Surprises</h3>
                <p className="text-gray-600 leading-relaxed">
                  Every month, they'll get a new uplifting message delivered straight to their email or WhatsApp,
                  keeping them inspired all year round.
                </p>
                <div className="absolute top-8 right-8 text-5xl font-bold text-primary/10">03</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary via-primary/90 to-secondary">
        <motion.div
          className="max-w-4xl mx-auto text-center space-y-8"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white">Make Someone Smile All Year Round</h2>
          <p className="text-xl text-white/90 leading-relaxed">
            Give the gift of personalized inspiration. Just £5 for 12 months of joy.
          </p>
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
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                  <Gift className="w-5 h-5 text-white" />
                </div>
                <span className="font-bold text-white">WordyGift</span>
              </div>
              <p className="text-sm">The gift that keeps on giving.</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/form" className="hover:text-white transition">
                    Get Started
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-white transition">
                    About
                  </Link>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/about" className="hover:text-white transition">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#" className="hover:text-white transition">
                    Privacy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white transition">
                    Terms
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 flex flex-col sm:flex-row justify-between items-center">
            <p className="text-sm">© 2025 WordyGift. All rights reserved.</p>
            <div className="flex gap-4 mt-4 sm:mt-0">
              <a href="#" className="hover:text-white transition">
                Facebook
              </a>
              <a href="#" className="hover:text-white transition">
                Instagram
              </a>
              <a href="#" className="hover:text-white transition">
                Twitter
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
