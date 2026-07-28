"use client";

import { motion } from "framer-motion";
import HeroIdentitySVG from "./HeroIdentitySVG";
import "./HeroIdentity.css";

export default function HeroIdentity({ profile }) {
  return (
    <motion.div
      className="heroIdentity"
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <HeroIdentitySVG profile={profile} />
    </motion.div>
  );
}
