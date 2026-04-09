import React, { useMemo } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { format, startOfDay, isBefore } from 'date-fns'
import DateCell from './DateCell.jsx'
import { getMonthGrid, getWeekdayShortLabels, isSameDay, isWithinInclusive } from '../utils/dateHelpers.js'

export default function Calendar({
  theme,
  viewDate,
  rangeStart,
  rangeEnd,
  onDayClick,
  monthLabel,
  onPrevMonth,
  onNextMonth,
  onToday,
  selectionSummary,
  hasSelection,
  onClearSelection,
  onToggleTheme,
}) {
  const today = useMemo(() => startOfDay(new Date()), [])
  const disablePastDates = false

  const monthKey = useMemo(() => format(viewDate, 'yyyy-MM'), [viewDate])

  const grid = useMemo(() => getMonthGrid(viewDate), [viewDate])
  const weekdayLabels = useMemo(() => getWeekdayShortLabels(), [])

  const hasRange = Boolean(rangeStart && rangeEnd)
  const rangeStartDay = rangeStart ? startOfDay(rangeStart) : null
  const rangeEndDay = rangeEnd ? startOfDay(rangeEnd) : null

  return (
    <div className={`rounded-3xl glass neon-card shadow-soft p-4 ${theme === 'dark' ? 'border border-white/15' : 'border border-slate-300/70'}`}>
      <div className="flex items-center justify-between gap-2 mb-3">
        <div>
          <div className="text-[2rem] leading-none font-semibold tracking-tight">{monthLabel}</div>
        </div>
        <div className="flex items-center gap-2">
          <div className="hidden sm:flex h-8 items-center gap-2 rounded-xl border border-sky-200/15 bg-white/[0.04] px-3 text-xs text-text/80">
            <span className="text-sky-300">⌕</span>
            <span className="truncate max-w-[12rem]">{selectionSummary}</span>
          </div>
          <motion.button
            type="button"
            onClick={onPrevMonth}
            whileTap={{ scale: 0.98 }}
            className={`h-8 w-8 rounded-xl border transition-all duration-300 flex items-center justify-center ${
              theme === 'dark'
                ? 'border-white/15 bg-white/10 hover:bg-white/20 text-text'
                : 'border-slate-300/80 bg-white/90 hover:bg-white text-slate-800'
            }`}
            aria-label="Previous month"
          >
            <span className="text-sm leading-none">‹</span>
          </motion.button>
          <motion.button
            type="button"
            onClick={onNextMonth}
            whileTap={{ scale: 0.98 }}
            className={`h-8 w-8 rounded-xl border transition-all duration-300 flex items-center justify-center ${
              theme === 'dark'
                ? 'border-white/15 bg-white/10 hover:bg-white/20 text-text'
                : 'border-slate-300/80 bg-white/90 hover:bg-white text-slate-800'
            }`}
            aria-label="Next month"
          >
            <span className="text-sm leading-none">›</span>
          </motion.button>
        </div>
      </div>

      <div className="mb-3 text-sm text-text/70 sm:hidden">
        <span className="font-medium text-text/85">Range:</span> {selectionSummary}
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {weekdayLabels.map((label) => (
          <div key={label} className="text-[10px] tracking-wider uppercase font-semibold text-text/65 text-center py-1">
            {label}
          </div>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={monthKey}
          initial={{ opacity: 0, x: 24, scale: 0.98 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -24, scale: 0.98 }}
          transition={{ duration: 0.32, ease: 'easeOut' }}
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div className="grid grid-cols-7 gap-1.5">
            {grid.map((date) => {
              const isOtherMonth = date.getMonth() !== viewDate.getMonth()
              const isToday = isSameDay(date, today)

              const isStart = rangeStartDay ? isSameDay(date, rangeStartDay) : false
              const isEnd = rangeEndDay ? isSameDay(date, rangeEndDay) : false

              const isInRange =
                rangeStartDay && rangeEndDay && isWithinInclusive(date, rangeStartDay, rangeEndDay)

              const isDisabled = disablePastDates ? isBefore(date, today) : false

              return (
                <DateCell
                  theme={theme}
                  key={date.toISOString()}
                  date={date}
                  isToday={isToday}
                  isStart={isStart}
                  isEnd={isEnd}
                  isInRange={hasRange ? isInRange : isStart}
                  isDisabled={isDisabled || false}
                  isOtherMonth={isOtherMonth}
                  onClick={onDayClick}
                />
              )
            })}
          </div>
        </motion.div>
      </AnimatePresence>

      <div className="mt-4 pt-3 border-t border-sky-200/15 flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={onClearSelection}
          disabled={!hasSelection}
          className={`h-8 px-4 rounded-full border text-xs transition ${
            hasSelection
              ? theme === 'dark'
                ? 'border-white/15 bg-white/10 hover:bg-white/20 text-text'
                : 'border-slate-300/80 bg-white/90 hover:bg-white text-slate-800'
              : theme === 'dark'
                ? 'border-white/10 bg-white/5 text-text/40 cursor-not-allowed'
                : 'border-slate-300/70 bg-slate-100 text-slate-400 cursor-not-allowed'
          }`}
        >
          Back
        </button>
        <button
          type="button"
          onClick={onToday}
          className={`h-8 px-7 rounded-full border text-sm font-medium transition ${
            theme === 'dark'
              ? 'border-sky-200/25 bg-sky-500/20 hover:bg-sky-500/30 text-sky-100'
              : 'border-slate-300/80 bg-white/90 hover:bg-white text-slate-800'
          }`}
        >
          Today
        </button>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onPrevMonth}
            className={`h-8 w-8 rounded-full border text-sm transition ${
              theme === 'dark'
                ? 'border-white/15 bg-white/10 hover:bg-white/20 text-text'
                : 'border-slate-300/80 bg-white/90 hover:bg-white text-slate-800'
            }`}
          >
            ‹
          </button>
          <button
            type="button"
            onClick={onNextMonth}
            className={`h-8 w-8 rounded-full border text-sm transition ${
              theme === 'dark'
                ? 'border-white/15 bg-white/10 hover:bg-white/20 text-text'
                : 'border-slate-300/80 bg-white/90 hover:bg-white text-slate-800'
            }`}
          >
            ›
          </button>
        </div>
      </div>
    </div>
  )
}

