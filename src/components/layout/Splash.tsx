import { motion } from "framer-motion";
import logo from "@/assets/logo-keyfi-alem.png";

type Props = { onDone?: () => void };

export const Splash = ({ onDone }: Props) => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.7 }}
      onAnimationComplete={() => {
        setTimeout(() => onDone?.(), 1700);
      }}
      className="fixed inset-0 z-[200] flex items-center justify-center bg-gradient-cream overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-radial-gold opacity-70" />
      <div className="absolute h-[60vmin] w-[60vmin] rounded-full bg-primary/15 blur-[120px] animate-pulse" />

      <div className="relative flex flex-col items-center">
        <motion.div
          initial={{ rotate: 0, opacity: 0 }}
          animate={{ rotate: 360, opacity: 1 }}
          transition={{ rotate: { duration: 6, repeat: Infinity, ease: "linear" }, opacity: { duration: 0.6 } }}
          className="absolute -inset-10 rounded-full border border-primary/40 border-dashed"
        />

        <motion.div
          initial={{ scale: 0.4, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="relative mb-6"
        >
          <img
            src={logo}
            alt="KEYF-İ ALEM logosu"
            className="h-32 w-32 md:h-36 md:w-36 object-contain drop-shadow-[0_6px_24px_hsl(var(--primary)/0.5)]"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-display tracking-[0.5em] text-primary text-sm md:text-base"
        >
          KEYF-İ ALEM
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="font-serif italic text-muted-foreground mt-2 text-sm"
        >
          cafe & restoran · esenyurt
        </motion.div>

        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 160 }}
          transition={{ delay: 0.5, duration: 1.4, ease: "easeInOut" }}
          className="mt-8 h-px bg-gradient-to-r from-transparent via-primary to-transparent"
        />
      </div>
    </motion.div>
  );
};
