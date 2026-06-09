import React, { useMemo } from 'react';
import {
  AreaChart, Area, XAxis, YAxis, Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Info, Activity } from 'lucide-react';
import { motion } from 'motion/react';

// ── Seeded PRNG so the chart stays stable across renders ────────────────────
const seededRng = (seed) => {
  let s = seed >>> 0 || 1;
  return () => {
    s = Math.imul(1664525, s) + 1013904223;
    return ((s >>> 0) / 0xffffffff);
  };
};

// ── Build smooth data — fewer points, large swings for that flowing look ────
const buildData = (base, seed = 42) => {
  const rand = seededRng(seed);
  const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  // Get current month to slice labels correctly
  const now = new Date();
  const monthIdx = now.getMonth();
  const displayLabels = [];
  for (let i = 5; i >= 0; i--) {
    const idx = (monthIdx - i + 12) % 12;
    displayLabels.push(labels[idx]);
  }
  displayLabels.push('NOW');

  const data = [];
  let cur = base * (0.95 + rand() * 0.1);

  for (let i = 0; i < displayLabels.length; i++) {
    if (i === displayLabels.length - 1) {
      data.push({ month: displayLabels[i], price: parseFloat(base.toFixed(2)) });
    } else {
      // Smoother swing logic
      const swing = (rand() - 0.48) * 0.12;
      cur = Math.max(base * 0.65, Math.min(base * 1.35, cur * (1 + swing)));
      data.push({ month: displayLabels[i], price: parseFloat(cur.toFixed(2)) });
    }
  }
  return data;
};

// ── Custom Tooltip ───────────────────────────────────────────────────────────
const CustomTooltip = ({ active, payload, label, sym }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{
      background: 'rgba(10,18,40,0.95)',
      border: '1px solid rgba(0,229,160,0.2)',
      borderRadius: 10,
      padding: '8px 14px',
      backdropFilter: 'blur(10px)',
    }}>
      <p style={{ fontSize: 11, color: '#64748b', marginBottom: 3, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
        {label}
      </p>
      <p style={{ fontSize: 17, fontWeight: 800, color: '#00e5a0', fontFamily: 'Plus Jakarta Sans, Inter, sans-serif' }}>
        {sym}{Number(payload[0].value).toLocaleString()}
      </p>
    </div>
  );
};

// ── Main Chart ───────────────────────────────────────────────────────────────
export const PriceHistoryChart = ({ currentPrice, isDemoMode = false }) => {
  const rawStr = currentPrice || '';
  const isUnavailable = !rawStr || rawStr === 'Unavailable';
  const numeric = isUnavailable
    ? 0
    : parseFloat(rawStr.replace(/[^\d.]/g, ''));

  // Auto-switch to demo if no real price is available
  const effectiveDemoMode = isDemoMode || isUnavailable || numeric <= 0 || isNaN(numeric);
  const effectiveNumeric = effectiveDemoMode && (numeric <= 0 || isNaN(numeric))
    ? 12999   // demo base price for simulation
    : numeric;

  const sym = isUnavailable ? '₹'
    : (rawStr.match(/[^\d.,\s]/)?.[0] || '₹');

  const seed = Math.floor(effectiveNumeric * 7) || 42;

  const data = useMemo(() => {
    return buildData(effectiveNumeric, seed);
  }, [effectiveNumeric, seed]);

  const trend = data.length >= 2
    ? (data[data.length - 1].price >= data[0].price ? 'up' : 'down')
    : null;

  const displayPrice = effectiveDemoMode && isUnavailable
    ? 'N/A'
    : `${sym}${Number(effectiveNumeric).toLocaleString()}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, delay: 0.2 }}
      style={{
        background: 'linear-gradient(160deg, #0a0e1f 0%, #060912 100%)',
        borderRadius: 20,
        border: '1px solid rgba(0,229,160,0.08)',
        overflow: 'hidden',
      }}
    >
      {/* ── Header ── */}
      <div className="px-7 pt-7 pb-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-heading text-xl font-extrabold text-white flex items-center gap-2.5">
              Volatility Simulation
              <span className="p-1.5 rounded-lg bg-emerald-500/10">
                <Activity className="w-4 h-4 text-emerald-400" />
              </span>
            </h3>
            <p className="text-slate-500 text-sm font-medium mt-0.5">Based on category trends</p>
          </div>

          {/* Live badge */}
          <div style={{
            background: 'rgba(99,102,241,0.12)',
            border: '1px solid rgba(99,102,241,0.2)',
            borderRadius: 999,
            padding: '7px 16px',
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            flexShrink: 0,
          }}>
            <span style={{ position: 'relative', display: 'flex', width: 8, height: 8 }}>
              <span style={{
                position: 'absolute', inset: 0, borderRadius: '50%',
                background: '#6366f1', animation: 'ping 1.5s cubic-bezier(0,0,0.2,1) infinite',
                opacity: 0.6,
              }} />
              <span style={{ position: 'relative', width: 8, height: 8, borderRadius: '50%', background: '#818cf8' }} />
            </span>
            <span style={{ fontSize: 13, fontWeight: 700, color: '#a5b4fc' }}>
              {effectiveDemoMode ? 'Simulated' : 'Live'}: {displayPrice}
            </span>
          </div>
        </div>

        {/* Disclaimer */}
        <div style={{
          marginTop: 16,
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid rgba(255,255,255,0.05)',
          borderLeft: '3px solid rgba(99,102,241,0.5)',
          borderRadius: '0 10px 10px 0',
          padding: '10px 14px',
          display: 'flex',
          alignItems: 'flex-start',
          gap: 10,
        }}>
          <Info style={{ width: 14, height: 14, color: '#6366f1', marginTop: 2, flexShrink: 0 }} />
          <p style={{ fontSize: 12, color: '#64748b', lineHeight: 1.6, fontWeight: 500 }}>
            <strong style={{ color: '#94a3b8' }}>Simulation Model:</strong> We do not store historical data. This chart overlays the{' '}
            <strong style={{ color: '#6366f1' }}>live extracted price</strong>{' '}
            onto a simulated 6-month category volatility model.
          </p>
        </div>
      </div>

      {/* ── Chart area — edge-to-edge, no side padding ── */}
      {data.length > 0 ? (
        <div style={{ width: '100%', height: 260, minHeight: 260, marginTop: 8 }}>
          <ResponsiveContainer width="100%" height={260} minWidth={0}>
            <AreaChart
              data={data}
              margin={{ top: 10, right: 0, left: 0, bottom: 0 }}
            >
              <defs>
                <linearGradient id="tealGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#00e5a0" stopOpacity={0.4} />
                  <stop offset="50%" stopColor="#00e5a0" stopOpacity={0.1} />
                  <stop offset="100%" stopColor="#00e5a0" stopOpacity={0} />
                </linearGradient>
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#475569', fontSize: 10, fontWeight: 700, fontFamily: 'Plus Jakarta Sans' }}
                dy={12}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#475569', fontSize: 10, fontWeight: 600, fontFamily: 'Plus Jakarta Sans' }}
                tickFormatter={(v) => `${sym}${v >= 1000 ? (v/1000).toFixed(1) + 'k' : v}`}
                domain={['dataMin - 1000', 'dataMax + 1000']}
                width={50}
                tickCount={4}
              />

              <Tooltip
                content={<CustomTooltip sym={sym} />}
                cursor={{ stroke: 'rgba(0,229,160,0.15)', strokeWidth: 2 }}
              />

              <Area
                type="monotone"
                dataKey="price"
                stroke="#00e5a0"
                strokeWidth={3}
                fill="url(#tealGrad)"
                fillOpacity={1}
                dot={{ r: 3, fill: '#00e5a0', strokeWidth: 0 }}
                activeDot={{ r: 6, fill: '#fff', stroke: '#00e5a0', strokeWidth: 3 }}
                isAnimationActive={true}
                animationDuration={2000}
                animationEasing="cubic-bezier(0.4, 0, 0.2, 1)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div style={{ height: 240, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <p style={{ color: '#334155', fontSize: 13, fontWeight: 500 }}>No price data available</p>
        </div>
      )}
    </motion.div>
  );
};
