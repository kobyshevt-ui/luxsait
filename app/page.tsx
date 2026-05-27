
"use client";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div style={{padding:60}}>
      <motion.h1
        initial={{opacity:0, y:40}}
        animate={{opacity:1, y:0}}
        transition={{duration:0.8}}
        style={{fontSize:60}}
      >
        Luxury Dining Experience
      </motion.h1>

      <motion.p
        initial={{opacity:0}}
        animate={{opacity:1}}
        transition={{delay:0.3}}
      >
        Art of taste, redefined.
      </motion.p>

      <a href="/booking">Book now</a>
    </div>
  );
}
