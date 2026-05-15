import { motion } from "motion/react";
import { THEMES } from "../constants";

export const Logo = ({ w = 180, theme = 'dark' }: { w?: number; theme?: 'dark' | 'light' }) => {
  const currentTheme = THEMES[theme];
  const textColor = currentTheme.text;
  const bg = theme === 'light' ? '#080B14' : currentTheme.bg; // Keep icon bg dark for contrast
  
  return (
    <svg width={w} height={w * 52 / 180} viewBox="0 0 180 52" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="52" height="52" rx="10" fill={bg} />
      <rect x="10" y="10" width="32" height="8" rx="2" fill={currentTheme.emerald} />
      <rect x="27" y="20" width="10" height="8" rx="1.5" fill={currentTheme.emerald} opacity=".7" />
      <rect x="18" y="30" width="10" height="8" rx="1.5" fill={currentTheme.copper} opacity=".85" />
      <rect x="10" y="34" width="32" height="8" rx="2" fill={currentTheme.emerald} />
      
      <motion.text 
        x="62" 
        y="22" 
        fontFamily="Inter, sans-serif" 
        fontWeight="800" 
        fontSize="18" 
        letterSpacing="1.5" 
        fill={textColor}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        ZEDBOT
      </motion.text>

      <motion.text 
        x="62" 
        y="38" 
        fontFamily="Inter, sans-serif" 
        fontWeight="400" 
        fontSize="10" 
        letterSpacing="4" 
        fill={currentTheme.emerald}
        animate={{ 
          scale: [1, 1.02, 1],
        }}
        transition={{ 
          duration: 3, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        style={{ transformOrigin: "62px 38px" }}
      >
        STUDIOS
      </motion.text>
    </svg>
  );
};
