import { useEffect, useState } from 'react';

interface Props { amount: string; }

export function WalletReward({ amount }: Props) {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const timer = window.setInterval(() => { setVisible(true); window.setTimeout(() => setVisible(false), 2400); }, 300000);
    return () => window.clearInterval(timer);
  }, []);
  return <aside className={visible ? 'earning-reward reward-visible' : 'earning-reward'} aria-live="polite"><span>每 5 分钟结算</span>{visible && <b>+{amount} 已计入</b>}</aside>;
}
