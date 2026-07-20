import React from 'react';
import { Sparkles, Zap, ShieldCheck } from 'lucide-react';

export function HeroBanner() {
  return (
    <div className="hero-banner">
      <div className="hero-text">
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', color: '#a855f7', fontWeight: 600, fontSize: '0.85rem', marginBottom: '0.5rem', background: 'rgba(168, 85, 247, 0.1)', padding: '0.2rem 0.7rem', borderRadius: '999px' }}>
          <Sparkles size={14} /> 獨家新品專區
        </div>
        <h2>探索頂級科技與極致質感</h2>
        <p>精選 3C 數位與個人配件，滿 $3,000 即享全台免運優惠！</p>
      </div>

      <div style={{ display: 'flex', gap: '1.5rem', color: 'var(--text-muted)' }} className="hero-features">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
          <Zap size={18} color="var(--primary)" />
          <span>快速出貨</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
          <ShieldCheck size={18} color="var(--accent-emerald)" />
          <span>原廠保固</span>
        </div>
      </div>
    </div>
  );
}
