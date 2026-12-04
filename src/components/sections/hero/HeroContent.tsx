import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, FolderCode, UserRound } from "lucide-react";
import GamingLink from "../../ui/GamingLink";
import { heroContentVariants, heroItemVariants } from "./heroAnimations";

function HeroContent() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className="min-w-0"
      variants={heroContentVariants}
      initial={shouldReduceMotion ? false : "hidden"}
      animate="visible"
    >
      {/* Availability status */}
      <motion.div
        variants={heroItemVariants}
        className="
          mb-6 inline-flex items-center gap-2
          rounded-full border border-green-400/20
          bg-green-400/5 px-3 py-1.5
          font-mono text-xs text-green-400
        "
      >
        <span
          aria-hidden="true"
          className="
            size-2 rounded-full bg-green-400
            motion-safe:animate-pulse
          "
        />
        Available for opportunities
      </motion.div>

      {/* Section identifier */}
      <motion.p
        variants={heroItemVariants}
        className="font-mono text-xs tracking-widest text-secondary sm:text-sm"
      >
        00 // PLAYER INITIALIZED
      </motion.p>

      {/* Main heading */}
      <motion.h1
        id="hero-heading"
        variants={heroItemVariants}
        className="
          mt-6 font-pixel text-2xl uppercase
          leading-relaxed text-foreground
          sm:text-4xl lg:text-4xl xl:text-5xl
        "
      >
        <span className="block">Welcome,</span>

        <span
          className="
            block bg-linear-to-r
            from-primary to-secondary
            bg-clip-text text-transparent
          "
        >
          Player.
        </span>
      </motion.h1>

      {/* Developer introduction */}
      <motion.h2
        variants={heroItemVariants}
        className="
          mt-8 font-heading text-xl
          font-semibold text-foreground
          sm:text-2xl
        "
      >
        I'm <span className="text-primary">BLKSY</span>
        {" — Software Developer."}
      </motion.h2>

      {/* Description */}
      <motion.p
        variants={heroItemVariants}
        className="
          mt-4 max-w-xl text-base
          leading-relaxed text-muted sm:text-lg
        "
      >
        Developer by passion. Gamer by nature. Building modern web applications,
        solving problems and constantly unlocking new skills.
      </motion.p>

      {/* Call to action */}
      <motion.div
        variants={heroItemVariants}
        className=" mt-8 flex flex-col gap-3
                    sm:flex-row sm:flex-wrap
                    sm:items-center sm:gap-4"
      >
        <GamingLink
          href="#projects"
          variant="primary"
          size="md"
          className="font-mono text-sm uppercase tracking-wider"
        >
          <FolderCode size={18} aria-hidden="true" />
          View Projects
          <ArrowRight size={16} aria-hidden="true" />
        </GamingLink>

        <GamingLink
          href="#about"
          variant="secondary"
          size="md"
          className="font-mono text-sm uppercase tracking-wider"
        >
          <UserRound size={18} aria-hidden="true" />
          About Me
        </GamingLink>
      </motion.div>
    </motion.div>
  );
}

export default HeroContent;
