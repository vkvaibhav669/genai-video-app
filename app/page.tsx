"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Wand2, Play, Sparkles, Layers, Zap } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white selection:bg-indigo-500/30">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-600/20 rounded-full blur-[120px] animate-pulse delay-1000" />
        <div className="absolute top-[20%] left-[20%] w-[60%] h-[60%] bg-[url('/grid.svg')] opacity-20" />
      </div>

      {/* Hero Section */}
      <div className="container mx-auto px-4 pt-20 pb-32 relative z-10">
        <div className="flex flex-col items-center text-center space-y-8 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm font-medium text-indigo-300 backdrop-blur-xl"
          >
            <Sparkles className="w-4 h-4 mr-2 text-indigo-400" />
            <span>Next-Gen AI Video Creation</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-6xl md:text-8xl font-bold tracking-tighter bg-clip-text text-transparent bg-gradient-to-b from-white via-white to-white/40"
          >
            Dream it. <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">
              Generate it.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
          >
            Unleash your creativity with our AI-powered video studio.
            Generate stunning visuals from text, edit in real-time, and share your masterpiece.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4 pt-8"
          >
            <Link href="/studio">
              <Button size="lg" className="h-14 px-8 text-lg rounded-full bg-white text-black hover:bg-white/90 transition-all hover:scale-105">
                Start Creating
                <Wand2 className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/library">
              <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-full border-white/20 hover:bg-white/10 transition-all">
                View Gallery
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </motion.div>
        </div>

        {/* Feature Cards (Abstract Representation) */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-32"
        >
          {[
            { icon: Zap, title: "Instant Generation", desc: "Turn text into video in seconds with state-of-the-art AI models." },
            { icon: Layers, title: "Browser Editor", desc: "Trim, cut, and overlay text directly in your browser using WebAssembly." },
            { icon: Play, title: "4K Quality", desc: "Export your creations in stunning high definition ready for any platform." },
          ].map((feature, i) => (
            <div key={i} className="group relative p-8 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-colors overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <feature.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Cinematic Inspiration Section */}
        <div className="mt-40">
          <motion.h2
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold text-center mb-16 bg-clip-text text-transparent bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-600"
          >
            Cinematic Inspiration
          </motion.h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                quote: "I'm gonna make him an offer he can't refuse.",
                source: "The Godfather",
                year: "1972",
                gradient: "from-red-900 to-black"
              },
              {
                quote: "No mistakes in the tango, darling, not like life.",
                source: "Scent of a Woman",
                year: "1992",
                gradient: "from-slate-900 to-slate-800"
              },
              {
                quote: "Say hello to my little friend!",
                source: "Scarface",
                year: "1983",
                gradient: "from-yellow-900/50 to-black"
              },
              {
                quote: "And, when you want something, all the universe conspires in helping you to achieve it.",
                source: "The Alchemist",
                year: "Book",
                gradient: "from-indigo-900 to-purple-900"
              },
              {
                quote: "It is written.",
                source: "Maktoob",
                year: "Book",
                gradient: "from-emerald-900 to-teal-900"
              }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative p-10 rounded-3xl overflow-hidden border border-white/10 group ${i === 3 ? 'md:col-span-2' : ''}`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.gradient} opacity-50 group-hover:opacity-70 transition-opacity duration-500`} />
                <div className="relative z-10 flex flex-col h-full justify-between min-h-[200px]">
                  <p className="text-2xl md:text-3xl font-serif italic leading-relaxed text-white/90">
                    "{item.quote}"
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-white/20 pt-4">
                    <span className="font-bold text-lg tracking-wide uppercase text-white/80">{item.source}</span>
                    <span className="text-sm font-mono text-white/50">{item.year}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
