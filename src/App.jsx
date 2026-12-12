import { useState } from 'react'
import {
  Bell,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  CircleDollarSign,
  Clock3,
  Grid2X2,
  LayoutDashboard,
  Package,
  Plus,
  Search,
  Settings,
  UserRound,
  Users,
  Wrench,
  X,
} from 'lucide-react'
import './App.css'

const appointments = [
  { time: '9:00 AM', title: 'Premium detail', person: 'Marcus Johnson', vehicle: '2024 Porsche 911', status: 'In progress', color: 'blue' },
  { time: '11:30 AM', title: 'Ceramic coating', person: 'Elena Rodriguez', vehicle: '2023 Tesla Model Y', status: 'Confirmed', color: 'purple' },
  { time: '1:00 PM', title: 'Interior restoration', person: 'Derek Wilson', vehicle: '2019 Range Rover', status: 'Confirmed', color: 'green' },
  { time: '3:30 PM', title: 'Full exterior detail', person: 'Sarah Chen', vehicle: '2022 BMW M4', status: 'Pending', color: 'orange' },
]

const navItems = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Calendar', icon: CalendarDays },
  { name: 'Jobs', icon: Wrench },
  { name: 'Customers', icon: Users },
  { name: 'Services', icon: Grid2X2 },
  { name: 'Inventory', icon: Package },
]

function App() {
  const [activeView, setActiveView] = useState('Dashboard')
  const [bookingOpen, setBookingOpen] = useState(false)
  const [search, setSearch] = useState('')

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark">D</div>
          <div>
            <strong>DETAIL LAB</strong>
            <span>Management Suite</span>
          </div>
        </div>

        <nav className="nav-list" aria-label="Main navigation">
          {navItems.map(({ name, icon: Icon }) => (
            <button
              className={activeView === name ? 'nav-item active' : 'nav-item'}
              key={name}
              onClick={() => setActiveView(name)}
            >
              <Icon size={18} strokeWidth={1.8} />
              <span>{name}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          <button className="nav-item" onClick={() => setActiveView('Settings')}>
            <Settings size={18} strokeWidth={1.8} />
            <span>Settings</span>
          </button>
          <div className="account">
            <div className="avatar">AM</div>
            <div>
              <strong>Alex Morgan</strong>
              <span>Administrator</span>
            </div>
            <ChevronDown size={15} />
          </div>
        </div>
      </aside>

      <main className="main">
        <header className="topbar">
          <div className="search">
            <Search size={17} />
            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search customers, jobs, invoices..."
              aria-label="Search"
            />
            <kbd>⌘ K</kbd>
          </div>
          <div className="top-actions">
            <button className="icon-button" aria-label="Notifications">
              <Bell size={18} />
              <span className="notification-dot" />
            </button>
            <button className="primary-button" onClick={() => setBookingOpen(true)}>
              <Plus size={16} />
              New booking
            </button>
          </div>
        </header>

        <div className="content">
          {activeView === 'Dashboard' ? (
            <Dashboard onBooking={() => setBookingOpen(true)} />
          ) : (
            <PlaceholderView name={activeView} onBooking={() => setBookingOpen(true)} />
          )}
        </div>
      </main>

      {bookingOpen && <BookingModal onClose={() => setBookingOpen(false)} />}
    </div>
  )
}

function Dashboard({ onBooking }) {
  return (
    <>
      <div className="page-heading">
        <div>
          <p className="eyebrow">MONDAY, DECEMBER 12</p>
          <h1>Good morning, Alex</h1>
        </div>
        <div className="date-controls">
          <button aria-label="Previous day"><ChevronLeft size={17} /></button>
          <button className="today-button">Today</button>
          <button aria-label="Next day"><ChevronRight size={17} /></button>
        </div>
      </div>

      <section className="stats-grid">
        <StatCard label="TODAY'S REVENUE" value="$2,840" change="+12.5%" tone="green" icon={CircleDollarSign} />
        <StatCard label="ACTIVE JOBS" value="8" change="3 due today" tone="blue" icon={Wrench} />
        <StatCard label="NEW CUSTOMERS" value="12" change="+8.2%" tone="purple" icon={Users} />
        <StatCard label="AVG. JOB TIME" value="2h 18m" change="-14 min" tone="orange" icon={Clock3} />
      </section>

      <section className="dashboard-grid">
        <div className="panel schedule-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">TODAY'S SCHEDULE</p>
              <h2>Appointments</h2>
            </div>
            <button className="text-button" onClick={onBooking}>
              <Plus size={15} /> Add appointment
            </button>
          </div>
          <div className="schedule-list">
            {appointments.map((item) => (
              <div className="appointment" key={item.time}>
                <div className="appointment-time">{item.time}</div>
                <div className={`appointment-card ${item.color}`}>
                  <div>
                    <strong>{item.title}</strong>
                    <span>{item.person} · {item.vehicle}</span>
                  </div>
                  <span className={`status ${item.status.toLowerCase().replace(' ', '-')}`}>{item.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="panel activity-panel">
          <div className="panel-heading">
            <div>
              <p className="eyebrow">PERFORMANCE</p>
              <h2>Revenue overview</h2>
            </div>
            <button className="period-button">This week <ChevronDown size={14} /></button>
          </div>
          <div className="revenue-total">
            <strong>$18,480</strong>
            <span>+18.2% vs last week</span>
          </div>
          <div className="chart">
            {[42, 58, 48, 76, 64, 88, 72].map((height, index) => (
              <div className="bar-wrap" key={index}>
                <div className={index === 5 ? 'bar selected' : 'bar'} style={{ height: `${height}%` }}>
                  {index === 5 && <span>$3.8k</span>}
                </div>
                <small>{['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'][index]}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="panel recent-panel">
        <div className="panel-heading">
          <div>
            <p className="eyebrow">WORKFLOW</p>
            <h2>Recent jobs</h2>
          </div>
          <button className="text-button">View all <ChevronRight size={15} /></button>
        </div>
        <div className="job-table">
          <div className="table-row table-head">
            <span>JOB</span><span>CUSTOMER</span><span>VEHICLE</span><span>AMOUNT</span><span>STATUS</span>
          </div>
          {[
            ['DL-2048', 'Marcus Johnson', 'Porsche 911', '$650', 'In progress'],
            ['DL-2047', 'Elena Rodriguez', 'Tesla Model Y', '$1,200', 'Confirmed'],
            ['DL-2046', 'Derek Wilson', 'Range Rover', '$480', 'Completed'],
          ].map((row) => (
            <div className="table-row" key={row[0]}>
              <strong>{row[0]}</strong><span>{row[1]}</span><span>{row[2]}</span>
              <strong>{row[3]}</strong>
              <span className={`status ${row[4].toLowerCase().replace(' ', '-')}`}>{row[4]}</span>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

function StatCard({ label, value, change, tone, icon: Icon }) {
  return (
    <article className="stat-card">
      <div className={`stat-icon ${tone}`}><Icon size={19} /></div>
      <div>
        <p>{label}</p>
        <strong>{value}</strong>
      </div>
      <span className={tone === 'blue' ? 'stat-change neutral' : 'stat-change'}>{change}</span>
    </article>
  )
}

function PlaceholderView({ name, onBooking }) {
  return (
    <div className="placeholder-view">
      <div className="page-heading">
        <div>
          <p className="eyebrow">DETAIL LAB</p>
          <h1>{name}</h1>
        </div>
        <button className="primary-button" onClick={onBooking}><Plus size={16} /> New booking</button>
      </div>
      <div className="empty-state panel">
        <div className="empty-icon"><UserRound size={28} /></div>
        <h2>{name} workspace</h2>
        <p>This area is ready for your {name.toLowerCase()} workflows.</p>
      </div>
    </div>
  )
}

function BookingModal({ onClose }) {
  const [submitted, setSubmitted] = useState(false)
  return (
    <div className="modal-backdrop" role="presentation" onMouseDown={onClose}>
      <div className="modal" role="dialog" aria-modal="true" onMouseDown={(event) => event.stopPropagation()}>
        <div className="modal-heading">
          <div>
            <p className="eyebrow">NEW APPOINTMENT</p>
            <h2>{submitted ? 'Booking created' : 'Create a booking'}</h2>
          </div>
          <button className="icon-button" onClick={onClose} aria-label="Close"><X size={18} /></button>
        </div>
        {submitted ? (
          <div className="success-state">
            <div className="success-check">✓</div>
            <p>Your appointment has been added to the schedule.</p>
            <button className="primary-button" onClick={onClose}>Done</button>
          </div>
        ) : (
          <form onSubmit={(event) => { event.preventDefault(); setSubmitted(true) }}>
            <label>Customer<input required placeholder="Search or add customer" /></label>
            <label>Vehicle<input required placeholder="Year, make and model" /></label>
            <div className="form-row">
              <label>Date<input required type="date" defaultValue="2026-12-12" /></label>
              <label>Time<input required type="time" defaultValue="10:30" /></label>
            </div>
            <label>Service
              <select defaultValue="Premium detail">
                <option>Premium detail</option>
                <option>Ceramic coating</option>
                <option>Interior restoration</option>
                <option>Full exterior detail</option>
              </select>
            </label>
            <label>Notes<textarea placeholder="Add job notes or customer requests" /></label>
            <div className="modal-actions">
              <button type="button" className="secondary-button" onClick={onClose}>Cancel</button>
              <button type="submit" className="primary-button">Create booking</button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

export default App
