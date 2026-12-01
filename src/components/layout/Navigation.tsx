import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, PiggyBank, Download, Upload, MoreVertical } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useState, useRef, useCallback } from 'react';
import { exportAllData, importData } from '../../lib/storage';

export default function Navigation() {
  const location = useLocation();
  const navigate = useNavigate();
  const isJournal = location.pathname === '/' || location.pathname.startsWith('/journal');
  const isPiggyBank = location.pathname.startsWith('/piggybank');
  const [menuOpen, setMenuOpen] = useState(false);
  const [importStatus, setImportStatus] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExport = useCallback(async () => {
    const json = await exportAllData();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `journal-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMenuOpen(false);
  }, []);

  const handleImport = useCallback(() => {
    fileInputRef.current?.click();
  }, []);

  const handleFileSelect = useCallback(async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const { entries, notes } = await importData(text);
      setImportStatus(`Imported ${entries} entries, ${notes} notes`);
      setTimeout(() => {
        setImportStatus(null);
        window.location.reload();
      }, 2000);
    } catch {
      setImportStatus('Invalid file format');
      setTimeout(() => setImportStatus(null), 3000);
    }
    setMenuOpen(false);
    e.target.value = '';
  }, []);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-center pt-5 pb-3 px-6">
      <div
        className="absolute top-0 left-0 right-0 h-24 pointer-events-none"
        style={{
          background: 'linear-gradient(180deg, rgba(26,20,16,0.95) 0%, rgba(26,20,16,0.6) 50%, transparent 100%)',
        }}
      />

      <div className="relative flex items-center gap-2">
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

        {/* Menu button */}
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.05 }}
          className="relative"
        >
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2.5 rounded-xl cursor-pointer transition-colors text-text-secondary hover:text-accent-gold"
            style={{
              background: 'linear-gradient(135deg, rgba(42,32,24,0.92), rgba(30,22,16,0.96))',
              border: '1px solid rgba(200,164,85,0.12)',
            }}
          >
            <MoreVertical size={16} />
          </button>

          <AnimatePresence>
            {menuOpen && (
              <>
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="fixed inset-0 z-40"
                  onClick={() => setMenuOpen(false)}
                />
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: -5 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -5 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full mt-2 z-50 rounded-xl py-1 min-w-[180px]"
                  style={{
                    background: 'linear-gradient(135deg, rgba(42,32,24,0.98), rgba(30,22,16,0.99))',
                    border: '1px solid rgba(200,164,85,0.15)',
                    boxShadow: '0 12px 40px rgba(0,0,0,0.5)',
                  }}
                >
                  <button
                    onClick={handleExport}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-text-secondary hover:text-accent-gold hover:bg-white/5 transition-colors cursor-pointer font-serif"
                  >
                    <Download size={15} />
                    Export Data
                  </button>
                  <button
                    onClick={handleImport}
                    className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-text-secondary hover:text-accent-gold hover:bg-white/5 transition-colors cursor-pointer font-serif"
                  >
                    <Upload size={15} />
                    Import Data
                  </button>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileSelect}
        className="hidden"
      />

      {/* Import status toast */}
      <AnimatePresence>
        {importStatus && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-xl text-sm font-serif"
            style={{
              background: 'linear-gradient(135deg, rgba(42,32,24,0.95), rgba(30,22,16,0.98))',
              border: '1px solid rgba(200,164,85,0.2)',
              boxShadow: '0 8px 30px rgba(0,0,0,0.4)',
              color: '#c8a455',
            }}
          >
            {importStatus}
          </motion.div>
        )}
      </AnimatePresence>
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

      {active && (
        <motion.div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none">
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
