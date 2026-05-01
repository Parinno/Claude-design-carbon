/* global React, CdsIcon */
const { useState: useState2 } = React;

window.UIShell = function UIShell({ title = 'Carbon', product, children, onNav }) {
  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, height: 48, background: '#161616', color: '#fff',
      display: 'flex', alignItems: 'center', zIndex: 10, boxShadow: 'inset 0 -1px 0 0 #393939',
    }}>
      <button onClick={onNav} style={{
        width: 48, height: 48, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        background: 'transparent', border: 0, color: '#fff', cursor: 'pointer',
      }}><CdsIcon name="menu" size={20} color="#fff" /></button>
      <div style={{ font: '600 14px/1 "IBM Plex Sans"', letterSpacing: '0.16px', marginLeft: 4 }}>
        <span style={{ fontWeight: 600 }}>{title}</span>
        {product && <span style={{ fontWeight: 400, color: '#c6c6c6', marginLeft: 4 }}> / {product}</span>}
      </div>
      <div style={{ flex: 1 }} />
      {children}
      <button style={{ width: 48, height: 48, background: 'transparent', border: 0, cursor: 'pointer' }}>
        <CdsIcon name="notification" size={20} color="#fff" />
      </button>
      <button style={{ width: 48, height: 48, background: 'transparent', border: 0, cursor: 'pointer' }}>
        <CdsIcon name="settings" size={20} color="#fff" />
      </button>
      <button style={{ width: 48, height: 48, background: 'transparent', border: 0, cursor: 'pointer' }}>
        <CdsIcon name="user--avatar" size={20} color="#fff" />
      </button>
    </div>
  );
};

window.SideNav = function SideNav({ items = [], active, onSelect }) {
  return (
    <aside style={{
      position: 'fixed', top: 48, left: 0, bottom: 0, width: 256, background: '#fff',
      boxShadow: 'inset -1px 0 0 0 #e0e0e0', overflowY: 'auto', zIndex: 5,
    }}>
      {items.map((it) => (
        <button key={it.key} onClick={() => onSelect(it.key)} style={{
          display: 'flex', alignItems: 'center', gap: 12, width: '100%', height: 32, padding: '0 16px',
          background: active === it.key ? 'rgba(141,141,141,.2)' : 'transparent',
          boxShadow: active === it.key ? 'inset 3px 0 0 0 #0f62fe' : 'none',
          border: 0, cursor: 'pointer', textAlign: 'left',
          font: `${active === it.key ? 600 : 400} 14px/1 "IBM Plex Sans"`, color: '#161616',
          letterSpacing: '0.16px',
        }}>
          <CdsIcon name={it.icon} size={16} />
          {it.label}
        </button>
      ))}
    </aside>
  );
};

window.DataTable = function DataTable({ columns, rows, title, onNew }) {
  return (
    <div style={{ background: '#fff', boxShadow: 'inset 0 0 0 1px #e0e0e0' }}>
      <header style={{ display: 'flex', alignItems: 'center', height: 64, padding: '0 16px', borderBottom: '1px solid #e0e0e0' }}>
        <div>
          <div style={{ font: '600 16px/1.375 "IBM Plex Sans"', color: '#161616' }}>{title}</div>
          <div style={{ font: '400 14px/1.29 "IBM Plex Sans"', color: '#525252' }}>{rows.length} items</div>
        </div>
        <div style={{ flex: 1 }} />
        <button style={{ width: 48, height: 48, background: 'transparent', border: 0, cursor: 'pointer' }}><CdsIcon name="search" size={20} color="#161616" /></button>
        <button style={{ width: 48, height: 48, background: 'transparent', border: 0, cursor: 'pointer' }}><CdsIcon name="filter" size={20} color="#161616" /></button>
        <CdsButton kind="primary" size="lg" iconEnd="add" onClick={onNew}>New resource</CdsButton>
      </header>
      <table style={{ width: '100%', borderCollapse: 'collapse', font: '400 14px/1.29 "IBM Plex Sans"' }}>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key} style={{
                textAlign: 'left', background: '#e0e0e0', padding: '0 16px', height: 48,
                font: '600 14px/1.29 "IBM Plex Sans"', color: '#161616', borderBottom: '1px solid #c6c6c6',
              }}>{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} style={{ borderBottom: '1px solid #e0e0e0' }}>
              {columns.map((c) => (
                <td key={c.key} style={{ padding: '0 16px', height: 40, color: '#525252' }}>
                  {c.render ? c.render(r) : r[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

window.Tile = function Tile({ title, children, selected, onClick }) {
  return (
    <div onClick={onClick} style={{
      background: '#fff', boxShadow: `inset 0 0 0 ${selected ? 2 : 1}px ${selected ? '#0f62fe' : '#e0e0e0'}`,
      padding: 16, cursor: onClick ? 'pointer' : 'default',
    }}>
      {title && <div style={{ font: '600 16px/1.375 "IBM Plex Sans"', color: '#161616', marginBottom: 8 }}>{title}</div>}
      <div style={{ font: '400 14px/1.43 "IBM Plex Sans"', color: '#525252' }}>{children}</div>
    </div>
  );
};

window.Modal = function Modal({ open, title, children, primary = 'Save', secondary = 'Cancel', onPrimary, onClose, danger }) {
  if (!open) return null;
  return (
    <div onClick={onClose} style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 100,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div onClick={(e) => e.stopPropagation()} style={{ background: '#fff', width: 480, maxWidth: '90vw' }}>
        <header style={{ padding: '16px 48px 16px 16px', borderBottom: '1px solid #e0e0e0', position: 'relative' }}>
          <div style={{ font: '400 12px/1 "IBM Plex Sans"', color: '#525252', marginBottom: 4 }}>Modal</div>
          <div style={{ font: '400 28px/1.29 "IBM Plex Sans"', color: '#161616' }}>{title}</div>
          <button onClick={onClose} style={{ position: 'absolute', top: 8, right: 8, width: 32, height: 32, background: 'transparent', border: 0, cursor: 'pointer' }}>
            <CdsIcon name="close" size={20} color="#161616" />
          </button>
        </header>
        <div style={{ padding: 16, font: '400 14px/1.43 "IBM Plex Sans"', color: '#525252' }}>{children}</div>
        <footer style={{ display: 'flex', borderTop: 0 }}>
          <button onClick={onClose} style={{
            flex: 1, height: 64, background: '#393939', color: '#fff', border: 0,
            font: '400 14px/1 "IBM Plex Sans"', letterSpacing: '0.16px', cursor: 'pointer', textAlign: 'left', padding: '0 16px',
          }}>{secondary}</button>
          <button onClick={onPrimary} style={{
            flex: 1, height: 64, background: danger ? '#da1e28' : '#0f62fe', color: '#fff', border: 0,
            font: '400 14px/1 "IBM Plex Sans"', letterSpacing: '0.16px', cursor: 'pointer', textAlign: 'left', padding: '0 16px',
          }}>{primary}</button>
        </footer>
      </div>
    </div>
  );
};

window.Breadcrumb = function Breadcrumb({ items }) {
  return (
    <nav style={{ font: '400 14px/1.29 "IBM Plex Sans"', color: '#525252', marginBottom: 12 }}>
      {items.map((it, i) => (
        <span key={i}>
          <a style={{ color: '#0f62fe', textDecoration: 'none' }} href="#">{it}</a>
          {i < items.length - 1 && <span style={{ margin: '0 8px', color: '#525252' }}>/</span>}
        </span>
      ))}
    </nav>
  );
};
