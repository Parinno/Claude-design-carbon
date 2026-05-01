/* global React, ReactDOM, UIShell, SideNav, DataTable, Tile, Modal, Breadcrumb, CdsButton, CdsTag, CdsTextInput, CdsNotification, CdsIcon */
const { useState } = React;

function App() {
  const [nav, setNav] = useState('resources');
  const [modalOpen, setModalOpen] = useState(false);
  const [notif, setNotif] = useState(null);

  const items = [
    { key: 'home', icon: 'home', label: 'Home' },
    { key: 'resources', icon: 'folder', label: 'Resource list' },
    { key: 'deploys', icon: 'launch', label: 'Deployments' },
    { key: 'logs', icon: 'document', label: 'Logs' },
    { key: 'settings', icon: 'settings', label: 'Settings' },
    { key: 'help', icon: 'help', label: 'Help' },
  ];

  const rows = [
    { name: 'api-gateway',      env: 'production', status: 'Healthy',  updated: '2m ago' },
    { name: 'billing-service',  env: 'staging',    status: 'Degraded', updated: '5m ago' },
    { name: 'auth-proxy',       env: 'production', status: 'Healthy',  updated: '12m ago' },
    { name: 'notifications',    env: 'production', status: 'Healthy',  updated: '22m ago' },
    { name: 'analytics-worker', env: 'development',status: 'Offline',  updated: '1h ago'  },
  ];

  const cols = [
    { key: 'name',   label: 'Name',        render: (r) => <span style={{ fontFamily: 'IBM Plex Mono', color: '#0f62fe' }}>{r.name}</span> },
    { key: 'env',    label: 'Environment' },
    { key: 'status', label: 'Status',
      render: (r) => <CdsTag type={r.status === 'Healthy' ? 'green' : r.status === 'Degraded' ? 'yellow' : 'red'}>{r.status}</CdsTag>
    },
    { key: 'updated', label: 'Last updated', render: (r) => <span style={{ fontFamily: 'IBM Plex Mono' }}>{r.updated}</span> },
  ];

  return (
    <div style={{ minHeight: '100vh', background: '#f4f4f4' }}>
      <UIShell title="IBM Cloud" product="Workloads" onNav={() => {}} />
      <SideNav items={items} active={nav} onSelect={setNav} />

      <main style={{ marginLeft: 256, marginTop: 48, padding: 32, maxWidth: 1280 }}>
        <Breadcrumb items={['All workloads', 'Production', 'api-gateway']} />
        <h1 style={{ font: '300 42px/1.2 "IBM Plex Sans"', color: '#161616', margin: '0 0 8px' }}>Resources</h1>
        <p style={{ font: '300 24px/1.334 "IBM Plex Sans"', color: '#525252', margin: '0 0 32px', maxWidth: 640 }}>
          Monitor and manage all services across your IBM Cloud workspace.
        </p>

        {notif && (
          <div style={{ marginBottom: 16 }}>
            <CdsNotification kind={notif.kind} title={notif.title} message={notif.message} />
          </div>
        )}

        {/* Summary tiles */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 1, marginBottom: 32, background: '#e0e0e0' }}>
          {[
            { label: 'Total resources', value: '24', delta: '+3 this week' },
            { label: 'Healthy',         value: '21', delta: '87.5% uptime' },
            { label: 'Degraded',        value: '2',  delta: '↑ from 0 yesterday' },
            { label: 'Offline',         value: '1',  delta: 'analytics-worker' },
          ].map((t, i) => (
            <div key={i} style={{ background: '#fff', padding: 16 }}>
              <div style={{ font: '400 14px/1.29 "IBM Plex Sans"', color: '#525252', letterSpacing: '0.16px' }}>{t.label}</div>
              <div style={{ font: '300 42px/1.2 "IBM Plex Sans"', color: '#161616', marginTop: 8 }}>{t.value}</div>
              <div style={{ font: '400 12px/1.33 "IBM Plex Sans"', color: '#6f6f6f', marginTop: 4 }}>{t.delta}</div>
            </div>
          ))}
        </div>

        {/* Data table */}
        <DataTable
          title="Services"
          columns={cols}
          rows={rows}
          onNew={() => setModalOpen(true)}
        />

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16, marginTop: 32 }}>
          <Tile title="Quick deploy">
            Ship a build to any environment in one click. Rollbacks preserved for 30 days.
          </Tile>
          <Tile title="Observability">
            Traces, metrics and logs unified under one workspace.
          </Tile>
          <Tile title="Access & audit">
            IAM integration with full audit trails.
          </Tile>
        </div>
      </main>

      <Modal
        open={modalOpen}
        title="Create new resource"
        primary="Create"
        secondary="Cancel"
        onClose={() => setModalOpen(false)}
        onPrimary={() => {
          setModalOpen(false);
          setNotif({ kind: 'success', title: 'Created', message: 'Resource queued for deployment.' });
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <CdsTextInput label="Name" placeholder="e.g. user-service" helper="Lowercase with hyphens." />
          <CdsTextInput label="Environment" placeholder="production" />
          <CdsTextInput label="Team email" invalid invalidText="Required field" />
        </div>
      </Modal>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
