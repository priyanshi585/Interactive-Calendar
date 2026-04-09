import React from 'react'
import { motion } from 'framer-motion'

export default function DateCell({
  theme,
  date,
  isToday,
  isStart,
  isEnd,
  isInRange,
  isDisabled,
  isOtherMonth,
  onClick,
}) {
  const day = date.getDate()

  let variant = 'default'
  if (isStart || isEnd) variant = 'edge'
  else if (isInRange) variant = 'range'

  const base =
    'relative flex items-center justify-center select-none w-10 sm:w-10 md:w-11 h-10 sm:h-10 md:h-11 mx-auto rounded-full border transition-all duration-300 text-sm'

  const muted = isOtherMonth ? 'opacity-45' : ''
  const disabled = isDisabled
    ? 'opacity-35 cursor-not-allowed'
    : theme === 'dark'
      ? 'cursor-pointer hover:-translate-y-0.5 hover:bg-[rgba(var(--accent-rgb),0.16)] hover:border-[rgba(var(--accent-rgb),0.35)] hover:shadow-[0_0_22px_rgba(56,189,248,0.35)]'
      : 'cursor-pointer hover:-translate-y-0.5 hover:bg-sky-100 hover:border-sky-300 hover:shadow-[0_0_14px_rgba(14,165,233,0.2)]'

  const styleByVariant =
    variant === 'edge'
      ? isStart
        ? 'bg-[linear-gradient(135deg,#0EA5E9,#22D3EE)] text-white border-white/25 shadow-[0_0_26px_rgba(14,165,233,0.5)]'
        : 'bg-[linear-gradient(135deg,#0284C7,#06B6D4)] text-white border-white/20 shadow-[0_0_22px_rgba(34,211,238,0.42)]'
      : variant === 'range'
        ? theme === 'dark'
          ? 'bg-[rgba(14,165,233,0.2)] border-[rgba(56,189,248,0.28)] text-sky-100'
          : 'bg-sky-100 border-sky-300 text-sky-800'
        : theme === 'dark'
          ? 'bg-transparent border-white/[0.08] text-slate-200/90'
          : 'bg-white/55 border-sky-200 text-slate-700'

  return (
    <motion.button
      type="button"
      layout
      onClick={() => {
        if (isDisabled) return
        onClick(date)
      }}
      disabled={isDisabled}
      className={`${base} ${muted} ${disabled} ${styleByVariant} ${
        isToday ? 'ring-2 ring-[rgba(var(--accent-rgb),0.45)]' : ''
      }`}
      whileHover={isDisabled ? undefined : { scale: 1.06 }}
      whileTap={isDisabled ? undefined : { scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      aria-label={`Select ${date.toDateString()}`}
    >
      {isInRange && !isStart && !isEnd && (
        <motion.span
          layoutId="rangeGlowTrail"
          className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-400/20 to-cyan-400/20"
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
        />
      )}
      {isToday && (
        <motion.span
          className={`absolute -bottom-0.5 h-1.5 w-1.5 rounded-full ${theme === 'dark' ? 'bg-cyan-300' : 'bg-cyan-500'}`}
          animate={{ opacity: [0.45, 1, 0.45], scale: [1, 1.25, 1] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
        />
      )}
      <span className={isStart || isEnd ? 'font-semibold' : 'font-medium'}>{day}</span>
    </motion.button>
  )
}

