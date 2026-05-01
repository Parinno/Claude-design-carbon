/* global React */
const { useState } = React;

// Icon helper — renders the 32×32 Carbon SVG from assets, scaled down
window.CdsIcon = function CdsIcon({ name, size = 16, color = 'currentColor', style = {} }) {
  return (
    <span
      aria-hidden="true"
      style={{
        display: 'inline-flex',
        width: size,
        height: size,
        color,
        mask: `url(../../assets/icons/${name}.svg) no-repeat center / contain`,
        WebkitMask: `url(../../assets/icons/${name}.svg) no-repeat center / contain`,
        background: 'currentColor',
        ...style,
      }}
    />
  );
};

window.CdsButton = function CdsButton({ kind = 'primary', size = 'lg', iconEnd, children, onClick, style }) {
  const heights = { sm: 32, md: 40, lg: 48, xl: 64 };
  const base = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'space-between',
    height: heights[size], padding: size === 'sm' ? '0 12px' : '0 16px 0 16px',
    font: '400 14px/1 "IBM Plex Sans",sans-serif', letterSpacing: '0.16px',
    border: 0, cursor: 'pointer', minWidth: 120, gap: 64,
    transition: 'background 110ms cubic-bezier(.2,0,.38,.9)',
  };
  const kinds = {
    primary:   { background: '#0f62fe', color: '#fff' },
    secondary: { background: '#393939', color: '#fff' },
    tertiary:  { background: 'transparent', color: '#0f62fe', boxShadow: 'inset 0 0 0 1px #0f62fe' },
    ghost:     { background: 'transparent', color: '#0f62fe', justifyContent: 'flex-start', gap: 8, minWidth: 0, padding: '0 12px' },
    danger:    { background: '#da1e28', color: '#fff' },
  };
  return (
    <button onClick={onClick} style={{ ...base, ...kinds[kind], ...style }}>
      <span>{children}</span>
      {iconEnd && <CdsIcon name={iconEnd} size={16} />}
    </button>
  );
};

window.CdsTag = function CdsTag({ type = 'gray', children }) {
  const c = {
    gray:    ['#e0e0e0', '#393939'],
    blue:    ['#d0e2ff', '#0043ce'],
    red:     ['#ffd7d9', '#750e13'],
    green:   ['#a7f0ba', '#044317'],
    yellow:  ['#fddc69', '#684e00'],
    purple:  ['#e8daff', '#491d8b'],
    magenta: ['#ffd6e8', '#740937'],
    teal:    ['#9ef0f0', '#004144'],
    cyan:    ['#bae6ff', '#003a6d'],
  }[type] || ['#e0e0e0', '#393939'];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', height: 24, padding: '0 8px',
      borderRadius: 999, background: c[0], color: c[1],
      font: '400 12px/1 "IBM Plex Sans",sans-serif', letterSpacing: '0.32px',
    }}>{children}</span>
  );
};

window.CdsTextInput = function CdsTextInput({ label, helper, placeholder, value, onChange, invalid, invalidText, type = 'text' }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      {label && <label style={{ font: '400 12px/1.33 "IBM Plex Sans"', color: '#525252', letterSpacing: '0.32px' }}>{label}</label>}
      <input type={type} value={value || ''} onChange={onChange} placeholder={placeholder}
        style={{
          height: 40, background: '#f4f4f4', border: 0, borderBottom: `1px solid ${invalid ? '#da1e28' : '#8d8d8d'}`,
          padding: '0 16px', font: '400 14px/1 "IBM Plex Sans"', color: '#161616',
          outline: invalid ? '2px solid #da1e28' : 'none', outlineOffset: -2,
        }} />
      {(helper || invalidText) && (
        <div style={{ font: '400 12px/1.33 "IBM Plex Sans"', color: invalid ? '#da1e28' : '#6f6f6f', letterSpacing: '0.32px' }}>
          {invalid ? invalidText : helper}
        </div>
      )}
    </div>
  );
};

window.CdsNotification = function CdsNotification({ kind = 'info', title, message }) {
  const c = {
    info:    { bar: '#0f62fe', bg: '#edf5ff', icon: 'information' },
    success: { bar: '#24a148', bg: '#defbe6', icon: 'checkmark' },
    warning: { bar: '#f1c21b', bg: '#fcf4d6', icon: 'warning' },
    error:   { bar: '#da1e28', bg: '#fff1f1', icon: 'error' },
  }[kind];
  return (
    <div style={{ display: 'flex', gap: 12, padding: '12px 16px', background: c.bg, boxShadow: `inset 4px 0 0 0 ${c.bar}`, alignItems: 'flex-start' }}>
      <CdsIcon name={c.icon} size={20} color={c.bar} />
      <div style={{ flex: 1, font: '400 14px/1.43 "IBM Plex Sans"', color: '#393939' }}>
        <strong style={{ color: '#161616', fontWeight: 600, marginRight: 4 }}>{title} ·</strong>
        {message}
      </div>
    </div>
  );
};
