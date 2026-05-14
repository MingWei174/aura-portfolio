import React, { useState } from 'react';
import { useStore } from '../../store/useStore';
import { AnimatePresence, motion } from 'framer-motion';

export default function PwdModal() {
  const { isPwdModalOpen, setPwdModalOpen, setAdminModalOpen, addToast } = useStore();
  const [password, setPassword] = useState('');

  const verifyPwd = () => {
    if (password === '831715') {
      setPwdModalOpen(false);
      addToast('系統已解鎖', 'success');
      setAdminModalOpen(true);
      setPassword('');
    } else {
      addToast('密碼錯誤 (ACCESS DENIED)', 'error');
    }
  };

  return (
    <AnimatePresence>
      {isPwdModalOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/85 backdrop-blur-md z-[400] flex justify-center items-center pointer-events-auto"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            className="bg-[#111] p-8 rounded-xl border border-[#e5a93c] text-center w-80 shadow-[0_0_40px_rgba(229,169,60,0.2)]"
          >
            <h3 className="text-[#e5a93c] font-bold mb-5 tracking-widest uppercase">系統安全驗證</h3>
            <p className="text-xs text-neutral-400 mb-4">請輸入密碼以解鎖資料庫覆寫權限</p>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && verifyPwd()}
              className="w-full bg-black border border-white/20 text-center text-white p-3 mb-6 tracking-widest rounded outline-none focus:border-[#e5a93c] font-mono"
              placeholder="PASSWORD"
            />
            <div className="flex gap-3">
              <button
                onClick={() => setPwdModalOpen(false)}
                className="flex-1 border border-white/20 text-neutral-400 py-2 rounded hover:bg-white/10 transition text-xs font-bold tracking-widest uppercase"
              >
                取消
              </button>
              <button
                onClick={verifyPwd}
                className="flex-1 bg-[#e5a93c] text-black font-bold py-2 rounded hover:bg-white transition text-xs tracking-widest uppercase"
              >
                驗證
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
