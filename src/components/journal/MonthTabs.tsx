import { motion } from 'framer-motion';
import { MONTH_ABBR } from '../../lib/dates';

interface Props {
  currentMonth: number;
  monthsWithEntries: Set<number>;
  onSelectMonth: (month: number) => void;
}

export default function MonthTabs({ currentMonth, monthsWithEntries, onSelectMonth }: Props) {
  return (
    <div className="absolute right-0 top-1/2 -translate-y-1/2 flex flex-col gap-px z-20 translate-x-[calc(100%-2px)]">
      {MONTH_ABBR.map((abbr, i) => {
        const month = i + 1;
        const isActive = month === currentMonth;
        const hasEntries = monthsWithEntries.has(month);

        return (
          <motion.button
            key={month}
            onClick={() => onSelectMonth(month)}
            whileHover={{ x: -1, scale: 1.05 }}
            className={`
              relative text-[9px] font-medium py-1 pl-1.5 pr-2 rounded-r cursor-pointer
              transition-all duration-200 select-none leading-none
              ${isActive
                ? 'bg-accent-gold text-bg-primary shadow-sm z-10 font-bold'
                : hasEntries
                  ? 'bg-paper-dark text-ink/50 hover:text-ink/70'
                  : 'bg-paper-dark/60 text-ink/30 hover:text-ink/50'}
            `}
          >
            {abbr}
          </motion.button>
        );
      })}
    </div>
  );
}
