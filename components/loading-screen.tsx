"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"

export function LoadingScreen() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Simulate loading time or wait for resources
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2500)

    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background"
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
                    className="text-4xl sm:text-6xl font-bold text-[#778da9] mr-2"
                >
                    &lt;
                </motion.span>
                <motion.span 
                    animate={{ x: [10, 0, 10] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                    className="text-4xl sm:text-6xl font-bold text-[#778da9] ml-2"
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
                className="text-3xl sm:text-5xl font-bold tracking-tighter"
                >
                <span className="text-foreground">Atul </span>
                <span className="text-[#415a77]">Krishna</span>
                </motion.h1>
            </div>
            
            {/* Loading Bar */}
            <motion.div 
                initial={{ width: 0 }}
                animate={{ width: 200 }}
                transition={{ delay: 1, duration: 1.5, ease: "easeInOut" }}
                className="h-1 bg-[#778da9] mt-4 rounded-full"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
