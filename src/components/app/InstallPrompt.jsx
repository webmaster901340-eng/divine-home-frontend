import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { isIOS, isStandalone } from '../../utils/appMode';

// "Keep the catalogue on your phone" card for phones.
// Android/Chrome: uses the browser's install prompt. iPhone: shows the Share → Add to Home Screen steps.
// Shows after the buyer has opened 3 pages (or after 25s), never in /admin or inside the installed app,
// and stays hidden for 14 days after "Not now".
const SNOOZE_KEY = 'dhi_install_snooze';
const SNOOZE_MS = 14 * 24 * 60 * 60 * 1000;

const snoozed = () => {
  try { return Date.now() - Number(localStorage.getItem(SNOOZE_KEY) || 0) < SNOOZE_MS; } catch { return true; }
};

const InstallPrompt = () => {
  const { pathname } = useLocation();
  const [deferred, setDeferred] = useState(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);
  const [views, setViews] = useState(0);

  useEffect(() => {
    const onPrompt = (e) => { e.preventDefault(); setDeferred(e); };
    const onInstalled = () => { setOpen(false); setDeferred(null); };
    window.addEventListener('beforeinstallprompt', onPrompt);
    window.addEventListener('appinstalled', onInstalled);
    const t = setTimeout(() => setReady(true), 25000);
    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      window.removeEventListener('appinstalled', onInstalled);
      clearTimeout(t);
    };
  }, []);

  useEffect(() => { setViews((v) => v + 1); }, [pathname]);

  const mobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 1023px)').matches;
  const canShow = mobile && !isStandalone() && !snoozed() && !pathname.startsWith('/admin') && pathname !== '/cart' && Boolean(deferred || isIOS());

  useEffect(() => {
    if (canShow && (ready || views >= 3)) setOpen(true);
  }, [canShow, ready, views]);

  if (!open || !canShow) return null;

  const dismiss = () => {
    try { localStorage.setItem(SNOOZE_KEY, String(Date.now())); } catch { /* ignore */ }
    setOpen(false);
  };

  const install = async () => {
    if (!deferred) return;
    deferred.prompt();
    const { outcome } = await deferred.userChoice.catch(() => ({ outcome: 'dismissed' }));
    if (typeof window.gtag === 'function') window.gtag('event', 'pwa_install_prompt', { outcome });
    setDeferred(null);
    if (outcome === 'accepted') setOpen(false); else dismiss();
  };

  return (
    <div
      className="lg:hidden fixed inset-x-3 z-[96] dhi-slide-up"
      style={{ bottom: 'calc(70px + env(safe-area-inset-bottom))' }}
      role="dialog"
      aria-label="Install the Divine Home app"
    >
      <div className="bg-stone-900 text-white shadow-[0_18px_50px_rgba(0,0,0,.35)] p-4 flex gap-3.5 items-start">
        <img src="/icon-192.png" alt="" className="w-12 h-12 rounded-xl flex-shrink-0 bg-white" />
        <div className="flex-1 min-w-0">
          <p className="font-serif text-[17px] leading-tight">Keep the catalogue on your phone</p>
          {deferred ? (
            <p className="text-[12.5px] text-stone-300 mt-1 leading-snug">
              Opens like an app, works on a weak network and remembers your quote list for the next order.
            </p>
          ) : (
            <p className="text-[12.5px] text-stone-300 mt-1 leading-snug">
              Tap <strong className="text-white">Share</strong>
              <svg viewBox="0 0 24 24" className="inline w-4 h-4 mx-1 -mt-0.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 3v12M7.5 7.5 12 3l4.5 4.5M5 12v8h14v-8" /></svg>
              then <strong className="text-white">Add to Home Screen</strong>. Reorder in two taps next time.
            </p>
          )}
          <div className="flex gap-2 mt-3">
            {deferred && (
              <button type="button" onClick={install} className="bg-[#C5A059] text-stone-900 text-[11px] font-bold uppercase tracking-[0.14em] px-4 py-2.5">
                Install app
              </button>
            )}
            <button type="button" onClick={dismiss} className="text-[11px] font-semibold uppercase tracking-[0.14em] text-stone-300 px-3 py-2.5">
              {deferred ? 'Not now' : 'Got it'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InstallPrompt;
