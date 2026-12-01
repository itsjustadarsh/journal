import { motion } from 'framer-motion';
import { BookOpen, PiggyBank } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Navigation() {
  const location = useLocation();
  const navigate = useNavigate();
  const isJournal = location.pathname === '/' || location.pathname.startsWith('/journal');
  const isPiggyBank = location.pathname.startsWith('/piggybank');

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center pt-5 pb-3 px-6">
      {/* Subtle top glow */}
      <div
        className="absolute top-0 left-0 right-0 h-24 pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, rgba(26,20,16,0.95) 0%, rgba(26,20,16,0.6) 50%, transparent 100%)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        className="relative flex items-center rounded-2xl p-1.5"
        style={{
          background: 'linear-gradient(135deg, rgba(42,32,24,0.92), rgba(30,22,16,0.96))',
          border: '1px solid rgba(200,164,85,0.12)',
          boxShadow: '0 8px 32px rgba(0,0,0,0.4), 0 2px 8px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.03)',
        }}
      >
        <NavButton
          active={isJournal}
          onClick={() => navigate('/')}
          icon={<BookOpen size={16} />}
          label="Journal"
        />
        <NavButton
          active={isPiggyBank}
          onClick={() => navigate('/piggybank')}
          icon={<PiggyBank size={16} />}
          label="Piggy Bank"
        />
      </motion.div>
    </nav>
  );
}

function NavButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={active ? {} : { backgroundColor: 'rgba(200,164,85,0.06)' }}
      whileTap={{ scale: 0.97 }}
      className="relative flex items-center gap-2.5 px-6 py-2.5 rounded-xl text-sm cursor-pointer select-none"
    >
      {/* Active pill background */}
      {active && (
        <motion.div
          layoutId="nav-active-pill"
          className="absolute inset-0 rounded-xl"
          transition={{ type: 'spring', stiffness: 350, damping: 30 }}
          style={{
            background: 'linear-gradient(135deg, #c8a455, #d9b96b, #e8d5a0)',
            boxShadow: '0 2px 12px rgba(200,164,85,0.25)',
          }}
        />
      )}

      {/* Shimmer on active */}
      {active && (
        <motion.div
          className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none"
        >
          <motion.div
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 3, repeat: Infinity, repeatDelay: 4, ease: 'easeInOut' }}
            className="h-full"
            style={{
              width: '30%',
              background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent)',
            }}
          />
        </motion.div>
      )}

      <motion.span
        className="relative z-10 flex items-center gap-2.5 font-serif tracking-wide"
        animate={{
          color: active ? '#1a1410' : '#b8a88a',
          fontWeight: active ? 600 : 400,
        }}
        transition={{ duration: 0.2 }}
      >
        {icon}
        {label}
      </motion.span>
    </motion.button>
  );
}
