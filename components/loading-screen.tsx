"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (typeof window !== "undefined") {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "manual"
      }
      window.scrollTo(0, 0)
    }

    const timer = setTimeout(() => {
      setIsLoading(false)
      if (typeof window !== "undefined") {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" })
      }
    }, 2500)

    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence
      onExitComplete={() => {
        if (typeof window !== "undefined") {
          window.scrollTo({ top: 0, left: 0, behavior: "instant" })
        }
      }}
    >
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black"
        >
          <div className="relative flex flex-col items-center">
            {/* Pulsing Code Brackets */}
            <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="mb-8 flex items-center justify-center"
            >
                <motion.span 
                    animate={{ x: [-10, 0, -10] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                    className="text-4xl sm:text-6xl font-bold text-white mr-2 font-mono"
                >
                    &lt;
                </motion.span>
                <motion.span 
                    animate={{ x: [10, 0, 10] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                    className="text-4xl sm:text-6xl font-bold text-white ml-2 font-mono"
                >
                    /&gt;
                </motion.span>
            </motion.div>
            
            {/* Name Reveal */}
            <div className="overflow-hidden">
                <motion.h1
                initial={{ y: 100 }}
                animate={{ y: 0 }}
                transition={{ delay: 0.5, duration: 0.8, type: "spring" }}
                className="text-3xl sm:text-5xl font-bold tracking-tight"
                >
                <span className="text-white/60">Atul </span>
                <span className="text-white">Krishna</span>
                </motion.h1>
            </div>
            
            {/* Loading Bar */}
            <motion.div 
                initial={{ width: 0 }}
                animate={{ width: 180 }}
                transition={{ delay: 1, duration: 1.5, ease: "easeInOut" }}
                className="h-0.5 bg-white mt-6 rounded-full"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
