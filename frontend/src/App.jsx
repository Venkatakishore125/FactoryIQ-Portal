
import { useEffect, useState } from 'react';
import axios from 'axios';
import {
  LayoutDashboard, FolderKanban, Factory, ShieldCheck,
  Truck, Wrench, Files, Bell, Search, Settings,
  Menu, Plus, RefreshCw, Activity, Package,
  AlertTriangle, Users, CheckCircle
} from 'lucide-react';
import {
  ResponsiveContainer, BarChart, Bar, XAxis,
  YAxis, Tooltip, CartesianGrid, PieChart,
  Pie, Cell
} from 'recharts';
import './App.css';

const API = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api/';

const navigation = [
  ['Dashboard', LayoutDashboard],
  ['Projects', FolderKanban],
  ['Production', Factory],
  ['Quality', ShieldCheck],
  ['Supply Chain', Truck],
  ['Suppliers', Truck],
  ['After-Sales', Wrench],
  ['Documents', Files],
];

const modules = {
  Projects: { endpoint: 'projects/', title: 'Project Management' },
  Production: { endpoint: 'work-orders/', title: 'Production Management' },
  Quality: { endpoint: 'quality-issues/', title: 'Quality Management' },
 'Supply Chain': { endpoint: 'inventory/', title: 'Supply Chain & Inventory' },
  'Suppliers': { endpoint: 'suppliers/', title: 'Supplier Management' },
  'After-Sales': { endpoint: 'service-requests/', title: 'After-Sales Service' },
  Documents: { endpoint: 'documents/', title: 'Document Management' },
};

function App() {
  const [page, setPage] = useState('Dashboard');
  const [summary, setSummary] = useState({});
  const [records, setRecords] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({});
  const [editingId, setEditingId] = useState(null);

  const loadDashboard = async () => {
    try {
      const res = await axios.get(API + 'dashboard/');
      setSummary(res.data);
      setError('');
    } catch {
      setError('Cannot connect to backend. Check Django server.');
    }
  };

  const loadRecords = async (section) => {
    const module = modules[section];
    if (!module) return;

    setLoading(true);
    try {
      const res = await axios.get(API + module.endpoint);
      setRecords(res.data);
      setError('');
    } catch {
      setError('Unable to load records.');
      setRecords([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  useEffect(() => {
    if (modules[page]) loadRecords(page);
  }, [page]);
const createRecord = async (e) => {
  e.preventDefault();
  try {
    if (editingId) {
      await axios.put(
        API + modules[page].endpoint + editingId + '/',
        form
      );
    } else {
      await axios.post(API + modules[page].endpoint, form);
    }

    setForm({});
    setEditingId(null);
    setShowForm(false);
    loadRecords(page);
    loadDashboard();
    setError('');
  } catch (err) {
    setError(JSON.stringify(err.response?.data || 'Please check the form fields.'));
  }
};
  const deleteRecord = async (id) => {
    if (!window.confirm('Delete this record?')) return;
    try {
      await axios.delete(API + modules[page].endpoint + id + '/');
      loadRecords(page);
      loadDashboard();
    } catch {
      setError('Unable to delete record.');
    }
  };
  const editRecord = (record) => {
  setForm(record);
  setEditingId(record.id);
  setShowForm(true);
};

  const cards = [
    { label: 'Total Projects', value: summary.total_projects || 0, icon: FolderKanban },
    { label: 'Active Work Orders', value: summary.active_work_orders || 0, icon: Factory },
    { label: 'Open Quality Issues', value: summary.open_quality_issues || 0, icon: ShieldCheck },
    { label: 'Total Suppliers', value: summary.total_suppliers || 0, icon: Truck },
    { label: 'Inventory Items', value: summary.inventory_items || 0, icon: Package },
    { label: 'Service Requests', value: summary.open_service_requests || 0, icon: Wrench },
  ];

  const productionData = [
    { day: 'Mon', output: 120 },
    { day: 'Tue', output: 180 },
    { day: 'Wed', output: 150 },
    { day: 'Thu', output: 210 },
    { day: 'Fri', output: 190 },
    { day: 'Sat', output: 240 },
  ];

  const filtered = records.filter(row =>
    Object.values(row).join(' ').toLowerCase().includes(search.toLowerCase())
  );

  const columns = {
    Projects: ['project_code', 'name', 'customer', 'stage', 'owner', 'progress', 'status'],
    Production: ['order_number', 'product_name', 'production_line', 'planned_quantity', 'completed_quantity', 'status'],
    Quality: ['issue_number', 'title', 'category', 'severity', 'status'],
    'Supply Chain': ['item_code', 'item_name', 'category', 'quantity', 'minimum_stock', 'location'],
    Suppliers: ['supplier_code', 'name', 'contact_person', 'email', 'delivery_score', 'quality_score', 'status'],
    'After-Sales': ['request_number', 'customer_name', 'request_type', 'priority', 'status'],
    Documents: ['title', 'document_type', 'version', 'description'],
  };

  const labels = {
    project_code: 'Project Code', name: 'Name', customer: 'Customer',
    stage: 'Stage', owner: 'Owner', progress: 'Progress', status: 'Status',
    order_number: 'Order Number', product_name: 'Product',
    production_line: 'Production Line', planned_quantity: 'Planned',
    completed_quantity: 'Completed', issue_number: 'Issue ID',
    title: 'Title', category: 'Category', severity: 'Severity',
    item_code: 'Item Code', item_name: 'Item', quantity: 'Quantity',
    minimum_stock: 'Min Stock', location: 'Location',
    request_number: 'Request ID', customer_name: 'Customer',
    request_type: 'Request Type', priority: 'Priority',
    document_type: 'Document Type', version: 'Version',
    description: 'Description',
  };

  const fields = {
    Projects: [
      ['project_code', 'Project Code'], ['name', 'Project Name'],
      ['customer', 'Customer'], ['stage', 'Stage'],
      ['owner', 'Owner'], ['progress', 'Progress %', 'number'],
      ['status', 'Status']
    ],
    Production: [
      ['order_number', 'Order Number'], ['product_name', 'Product'],
      ['production_line', 'Production Line'],
      ['planned_quantity', 'Planned Quantity', 'number'],
      ['completed_quantity', 'Completed Quantity', 'number'],
      ['rejected_quantity', 'Rejected Quantity', 'number'],
      ['shift', 'Shift'], ['status', 'Status']
    ],
    Quality: [
      ['issue_number', 'Issue Number'], ['title', 'Title'],
      ['category', 'Category'], ['severity', 'Severity'],
      ['description', 'Description'], ['status', 'Status']
    ],
    Suppliers: [
      ['name', 'Supplier Name'],
      ['supplier_code', 'Supplier Code'],
      ['contact_person', 'Contact Person'],
      ['email', 'Email'],
      ['delivery_score', 'Delivery Score', 'number'],
      ['quality_score', 'Quality Score', 'number'],
      ['status', 'Status']
  ],
    'Supply Chain': [
      ['item_code', 'Item Code'], ['item_name', 'Item Name'],
      ['category', 'Category'], ['quantity', 'Quantity', 'number'],
      ['minimum_stock', 'Minimum Stock', 'number'],
      ['unit', 'Unit'], ['location', 'Location']
    ],
    'After-Sales': [
      ['request_number', 'Request Number'],
      ['customer_name', 'Customer Name'], ['issue', 'Issue'],
      ['request_type', 'Request Type'], ['priority', 'Priority'],
      ['status', 'Status']
    ],
    Documents: [
      ['title', 'Document Title'], ['document_type', 'Document Type'],
      ['version', 'Version'], ['description', 'Description']
    ],
  };

  return (
    <div className="app">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">F</div>
          <div><strong>FactoryIQ</strong><small>MANUFACTURING EXCELLENCE</small></div>
        </div>
        <p className="nav-label">WORKSPACE</p>
        {navigation.map(([name, Icon]) => (
          <button key={name} className={`nav-item ${page === name ? 'active' : ''}`}
            onClick={() => { setPage(name); setShowForm(false); }}>
            <Icon size={19} /> {name}
          </button>
        ))}
        <div className="sidebar-bottom">
          <Settings size={18} /> Settings
          <small>FactoryIQ Portal v1.0</small>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div>
            <span className="breadcrumb">Workspace / </span>
            <strong>{page}</strong>
          </div>
          <div className="top-actions">
            <div className="searchbox">
              <Search size={17}/>
              <input placeholder="Search records..." value={search}
                onChange={e => setSearch(e.target.value)}/>
            </div>
            <Bell size={20}/>
            <div className="avatar">VK</div>
          </div>
        </header>

        <section className="content">
          <div className="page-heading">
            <div>
              <p className="eyebrow">MANUFACTURING OPERATIONS</p>
              <h1>{page === 'Dashboard' ? 'Manufacturing Overview' : modules[page]?.title}</h1>
              <p className="subtitle">Monitor operations and manage your manufacturing activities.</p>
            </div>
            <button className="primary-btn" onClick={() => {
              if (modules[page]) { setForm({}); setShowForm(true); }
              else loadDashboard();
            }}>
              {page === 'Dashboard' ? <RefreshCw size={17}/> : <Plus size={17}/>}
              {page === 'Dashboard' ? 'Refresh' : 'Add New'}
            </button>
          </div>

          {error && <div className="error">{error}</div>}

          {page === 'Dashboard' ? (
            <>
              <div className="stats-grid">
                {cards.map(({ label, value, icon: Icon }, i) => (
                  <div className="stat-card" key={label}>
                    <div className="stat-top">
                      <span>{label}</span>
                      <div className={`stat-icon color-${i}`}><Icon size={20}/></div>
                    </div>
                    <h2>{value}</h2>
                    <small><Activity size={13}/> Live database count</small>
                  </div>
                ))}
              </div>

              <div className="dashboard-grid">
                <div className="panel chart-panel">
                  <div className="panel-heading"><div><h3>Production Overview</h3><p>Illustrative weekly output</p></div><Activity size={19}/></div>
                  <ResponsiveContainer width="100%" height={260}>
                    <BarChart data={productionData}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false}/>
                      <XAxis dataKey="day"/><YAxis/>
                      <Tooltip/>
                      <Bar dataKey="output" fill="#3768dc" radius={[5,5,0,0]}/>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
                <div className="panel">
                  <div className="panel-heading"><div><h3>Operational Health</h3><p>Current record overview</p></div><ShieldCheck size={19}/></div>
                  <div className="health-item"><CheckCircle color="#16a36a"/><span>Active suppliers</span><strong>{summary.total_suppliers || 0}</strong></div>
                  <div className="health-item"><AlertTriangle color="#e59b26"/><span>Low stock items</span><strong>{summary.low_stock_items || 0}</strong></div>
                  <div className="health-item"><Wrench color="#3768dc"/><span>Service requests</span><strong>{summary.open_service_requests || 0}</strong></div>
                  <div className="health-item"><Users color="#8860d0"/><span>Projects</span><strong>{summary.total_projects || 0}</strong></div>
                </div>
              </div>
              <div className="panel quick-panel">
                <h3>Quick Access</h3>
                <div className="quick-grid">
                  {navigation.slice(1).map(([name, Icon]) => (
                    <button key={name} onClick={() => setPage(name)}>
                      <Icon size={21}/><span>{name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <div className="panel table-panel">
              <div className="panel-heading">
                <div><h3>{page} Records</h3><p>{filtered.length} records found</p></div>
              </div>
              {showForm && (
                <form className="record-form" onSubmit={createRecord}>
                  {fields[page]?.map(([key, label, type]) => (
                    <label key={key}>{label}
                      <input required={key !== 'description' && key !== 'issue'}
                        type={type || 'text'} value={form[key] ?? ''}
                        onChange={e => setForm({...form, [key]: type === 'number' ? Number(e.target.value) : e.target.value})}/>
                    </label>
                  ))}
                  <div className="form-actions">
                    <button type="button" className="secondary-btn" onClick={() => setShowForm(false)}>Cancel</button>
                    <button className="primary-btn" type="submit">Save Record</button>
                  </div>
                </form>
              )}
              {loading ? <p>Loading records...</p> : (
                <div className="table-wrap">
                  <table>
                    <thead><tr>{(columns[page] || []).map(col => <th key={col}>{labels[col] || col}</th>)}<th>Action</th></tr></thead>
                    <tbody>
                      {filtered.map(row => (
                        <tr key={row.id}>
                          {(columns[page] || []).map(col => (
                            <td key={col}>{col === 'progress' ? `${row[col]}%` : row[col]}</td>
                          ))}
                         <td>
  <button className="edit-btn" onClick={() => editRecord(row)}>
    Edit
  </button>
  <button className="delete-btn" onClick={() => deleteRecord(row.id)}>
    Delete
  </button>
</td>
                        </tr>
                      ))}
                      {filtered.length === 0 && <tr><td colSpan={(columns[page] || []).length + 1}>No records found. Add your first record.</td></tr>}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;
