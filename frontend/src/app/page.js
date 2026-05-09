"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

// Imaginary Coaching and Schools for the ticker
const institutions = [
  "Delhi Public School", "Apex Classes", "Resonance Institute", 
  "Aakash Educational", "Allen Career", "Bansal Classes", 
  "Narayana Group", "Vidya Mandir", "FIITJEE"
];
// Duplicate array for seamless infinite scroll
const tickerItems = [...institutions, ...institutions];

export default function Home() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <div className="min-h-screen bg-[#fafafa] text-gray-900 font-sans selection:bg-orange-200 overflow-x-hidden">
      
      {/* 1. TOP NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#fafafa]/80 backdrop-blur-md border-b border-gray-200 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2 font-black text-xl tracking-tighter text-gray-900">
            <div className="w-4 h-4 bg-[#f26202] rounded-sm"></div>
            AI Answer Checker
          </div>
          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            <Link href="#" className="hover:text-gray-900 transition">Products</Link>
            <Link href="#" className="hover:text-gray-900 transition">For Work</Link>
            <Link href="#" className="hover:text-gray-900 transition">Resources</Link>
            <Link href="#" className="hover:text-gray-900 transition">Pricing</Link>
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm font-medium">
          <Link href="/login" className="hidden sm:block text-gray-600 hover:text-gray-900 transition">
            Log in
          </Link>
          <Link href="/register" className="bg-[#f26202] text-white px-4 py-2 rounded-md hover:bg-[#d95802] transition shadow-sm">
            Create account
          </Link>
        </div>
      </nav>

      {/* Background Grid Pattern */}
      <div className="fixed inset-0 bg-grid-pattern -z-20 pointer-events-none opacity-40"></div>

      <main className="pt-32 pb-20 flex flex-col items-center justify-center">
        
        {/* 2. HERO SECTION (No floating, just clean entry) */}
        <div className="w-full max-w-5xl px-6 flex flex-col items-center z-10 text-center mb-24">
          
          <motion.div initial="hidden" animate="visible" variants={fadeUp} className="mb-6">
            <h1 className="text-6xl md:text-8xl font-black tracking-tight text-gray-900 leading-tight">
              Grade papers with <br />
              <span className="text-gradient-orange">Superhuman Speed.</span>
            </h1>
          </motion.div>

          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ delay: 0.2 }}>
            <p className="text-xl md:text-2xl text-gray-500 max-w-3xl font-medium leading-relaxed mb-12">
              Upload your question paper and student sheets. Our fine-tuned AI models handle the grading with absolute precision and generate detailed feedback instantly.
            </p>
          </motion.div>

          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ delay: 0.4 }} className="flex flex-col sm:flex-row gap-4 items-center">
            <Link href="/dashboard">
              <button className="bg-[#f26202] text-white px-8 py-4 rounded-lg font-bold text-lg hover:scale-105 transition-all shadow-[0_10px_20px_rgba(242,98,2,0.2)]">
                Start Grading Now
              </button>
            </Link>
            <Link href="/register">
              <button className="bg-white text-gray-800 border border-gray-200 px-8 py-4 rounded-lg font-bold text-lg hover:border-[#f26202] hover:text-[#f26202] transition-all shadow-sm">
                View Documentation
              </button>
            </Link>
          </motion.div>
        </div>

        {/* 3. LOGO TICKER (Animated Infinite Scroll with Indian Schools) */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="w-full mb-32 overflow-hidden">
          <p className="text-center text-sm font-semibold text-gray-400 mb-8 tracking-widest uppercase">Trusted by modern institutions</p>
          
          {/* Marquee Container */}
          <div className="relative flex w-full max-w-7xl mx-auto overflow-hidden">
            {/* Fade overlays for edges */}
            <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#fafafa] to-transparent z-10"></div>
            <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#fafafa] to-transparent z-10"></div>
            
            <motion.div 
              className="flex whitespace-nowrap items-center gap-16"
              animate={{ x: [0, -2000] }} // Adjust depending on content width
              transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
            >
              {tickerItems.map((name, idx) => (
                <span key={idx} className="text-2xl font-black text-gray-300 uppercase tracking-tight">
                  {name}
                </span>
              ))}
            </motion.div>
          </div>
        </motion.div>

        {/* 4. START WITH AN IDEA SECTION */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="w-full max-w-6xl px-6 mb-32">
          <h2 className="text-3xl font-bold mb-8 text-gray-900">Start with an idea</h2>
          
          <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
            <button className="px-4 py-2 bg-gray-100 rounded-full text-sm font-semibold text-gray-800">AI Checking</button>
            <button className="px-4 py-2 text-sm font-semibold text-gray-500 hover:text-gray-800 transition">Detailed Reports</button>
            <button className="px-4 py-2 text-sm font-semibold text-gray-500 hover:text-gray-800 transition">Student Portal</button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Card 1: Scanner Animation */}
            <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition group cursor-pointer">
              <div className="h-40 bg-gray-50 rounded-lg border border-gray-100 mb-6 p-4 flex flex-col justify-end relative overflow-hidden">
                <div className="w-3/4 h-3 bg-gray-200 rounded mb-2"></div>
                <div className="w-1/2 h-3 bg-gray-200 rounded"></div>
                {/* Animated AI Scanner Line */}
                <motion.div 
                  animate={{ top: ["-10%", "110%", "-10%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute left-0 right-0 h-16 bg-gradient-to-b from-transparent to-orange-500/20 border-b-2 border-[#f26202] opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">Smart Vision</h3>
              <p className="text-sm font-semibold text-[#f26202]">AI Vision Engine</p>
            </div>

            {/* Card 2: Pulsing Badge Animation */}
            <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition">
              <div className="h-40 bg-gray-50 rounded-lg border border-gray-100 mb-6 p-4 flex items-center justify-center relative">
                <div className="w-full h-1/2 border-t-2 border-b-2 border-dashed border-gray-200"></div>
                {/* Pulsing Label */}
                <motion.div 
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="absolute px-4 py-2 bg-[#f26202] text-white text-xs font-bold rounded shadow-lg"
                >
                  100% Accurate
                </motion.div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">Strict Grading</h3>
              <p className="text-sm font-semibold text-[#f26202]">Core Model</p>
            </div>

            {/* Card 3: Growing Bar Chart Animation */}
            <div className="bg-white border border-gray-100 rounded-xl p-6 shadow-sm hover:shadow-md transition">
              <div className="h-40 bg-gray-50 rounded-lg border border-gray-100 mb-6 p-4 flex gap-3 items-end justify-center pb-6">
                {/* Animated Bars */}
                <motion.div initial={{ height: 0 }} whileInView={{ height: "40px" }} transition={{ duration: 1, delay: 0.1 }} viewport={{ once: true }} className="w-8 bg-green-200 rounded-t"></motion.div>
                <motion.div initial={{ height: 0 }} whileInView={{ height: "80px" }} transition={{ duration: 1, delay: 0.3 }} viewport={{ once: true }} className="w-8 bg-orange-200 rounded-t"></motion.div>
                <motion.div initial={{ height: 0 }} whileInView={{ height: "60px" }} transition={{ duration: 1, delay: 0.5 }} viewport={{ once: true }} className="w-8 bg-blue-200 rounded-t"></motion.div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-1">Deep Analytics</h3>
              <p className="text-sm font-semibold text-[#f26202]">Reporting</p>
            </div>

          </div>
        </motion.div>

        {/* 5. BUILD SMARTER SECTION */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="w-full max-w-6xl px-6 mb-32">
          <h2 className="text-3xl font-bold mb-10 text-center text-gray-900">Grade smarter, finish faster</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Left Box: Terminal typing effect */}
            <div className="col-span-1 md:col-span-2 bg-gray-900 text-white rounded-2xl p-8 relative overflow-hidden shadow-xl">
              <h3 className="text-2xl font-bold mb-4">Complete Automation Workflow</h3>
              <p className="text-gray-400 max-w-md">Set up your answer key once, drop 100 sheets, and let our agents sequence the grading seamlessly.</p>
              
              <div className="mt-8 bg-[#111827] p-5 rounded-lg font-mono text-sm text-green-400 border border-gray-700 min-h-[160px] flex flex-col justify-center">
                <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0, delay: 0.5 }} viewport={{ once: true }}>{`> Uploading 50 PDF files...`}</motion.p>
                <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0, delay: 1.5 }} viewport={{ once: true }}>{`> Initializing Groq LPU models...`}</motion.p>
                <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0, delay: 2.5 }} viewport={{ once: true }}>{`> Extracting handwritten text... DONE`}</motion.p>
                
                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0, delay: 3.5 }} viewport={{ once: true }} className="text-white mt-4 flex items-center gap-2 font-bold">
                  Grading completed in 4.2 seconds.
                  {/* Blinking Terminal Cursor */}
                  <motion.span animate={{ opacity: [1, 0, 1] }} transition={{ repeat: Infinity, duration: 0.8 }} className="w-2.5 h-4 bg-[#f26202] inline-block"></motion.span>
                </motion.div>
              </div>
            </div>

            {/* Right Box: SOC 2 with pulsing animations */}
            <div className="col-span-1 bg-white border border-gray-200 rounded-2xl p-8 shadow-sm flex flex-col justify-between">
               <div>
                  <h3 className="text-xl font-bold mb-2">SOC 2 Compliant</h3>
                  <p className="text-sm text-gray-500">Your institution's data and student records are heavily encrypted and secure.</p>
               </div>
               <div className="mt-8 flex flex-col gap-4">
                  {/* Ping Animation Item 1 */}
                  <div className="flex items-center gap-3">
                    <span className="relative flex h-3.5 w-3.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-green-500"></span>
                    </span>
                    <span className="text-sm font-bold text-gray-800">Privacy First</span>
                  </div>
                  {/* Ping Animation Item 2 */}
                  <div className="flex items-center gap-3">
                    <span className="relative flex h-3.5 w-3.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-green-500"></span>
                    </span>
                    <span className="text-sm font-bold text-gray-800">Data Purge</span>
                  </div>
               </div>
            </div>

          </div>
        </motion.div>

        {/* 6. TESTIMONIALS SECTION */}
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="w-full max-w-6xl px-6 mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <p className="text-gray-600 mb-6 font-medium">"Our collaboration democratizes paper checking. What used to take teachers a full weekend now takes 45 minutes. It's a lifesaver."</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                <div>
                  <p className="font-bold text-sm text-gray-900">Dr. Sharma</p>
                  <p className="text-xs text-gray-500">Principal, DPS</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <p className="text-gray-600 mb-6 font-medium">"I can honestly say that if it weren't for this AI tool, our coaching institute would need to hire 10 more staff members just for grading."</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                <div>
                  <p className="font-bold text-sm text-gray-900">Ankit Verma</p>
                  <p className="text-xs text-gray-500">Director, Apex Classes</p>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
              <p className="text-gray-600 mb-6 font-medium">"The accuracy is mind-blowing. It reads cursive handwriting better than I do, and the line-by-line feedback is invaluable for students."</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                <div>
                  <p className="font-bold text-sm text-gray-900">Priya K.</p>
                  <p className="text-xs text-gray-500">HOD English</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

      </main>
    </div>
  );
}