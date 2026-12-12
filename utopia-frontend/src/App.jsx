
import { useState } from 'react'
import {
  Menu, Search, Bell, ChevronDown, Home, Radio,
  Lightbulb, Camera, Settings, Droplets, Thermometer,
  Wind, Sun, Activity, Zap, Video, Leaf, CircleDot,
  Power, ChevronRight, ChartNoAxesColumnIncreasing
} from 'lucide-react'
import './App.css'

const sensorData = [
  { name: 'Humidity', value: '62%', status: 'Normal', icon: Droplets, color: 'blue', points: '0,28 25,20 50,29 75,17 100,25 125,20 150,30 175,16 200,25' },
  { name: 'Temperature', value: '27°C', status: 'Normal', icon: Thermometer, color: 'orange', points: '0,28 25,30 50,18 75,24 100,17 125,29 150,20 175,27 200,12' },
  { name: 'Air Quality', value: 'Good', status: 'Safe', icon: Wind, color: 'green', points: '0,28 25,20 50,25 75,15 100,29 125,18 150,26 175,13 200,22' },
  { name: 'Dust', value: '18 µg/m³', status: 'Normal', icon: Sun, color: 'purple', points: '0,30 25,8 50,25 75,20 100,29 125,15 150,27 175,18 200,26' }
]

const navigation = [
  { name: 'Home', icon: Home },
  { name: 'Sensors', icon: Radio },
  { name: 'LED Control', icon: Lightbulb },
  { name: 'Camera', icon: Camera },
  { name: 'Settings', icon: Settings }
]

function Sidebar({ activePage, setActivePage }) {
  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon"><Leaf size={29} /></div>
        <div>
          <h2>Smart City</h2>
          <span>Cleaner · Safer · Smarter</span>
        </div>
      </div>

      <nav className="side-nav">
        {navigation.map(({ name, icon: Icon }) => (
          <button
            key={name}
            className={`nav-item ${activePage === name ? 'active' : ''}`}
            onClick={() => setActivePage(name)}
          >
            <Icon size={21} />
            <span>{name}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="city-line"><Leaf size={20} /></div>
        <p>Building a<br />sustainable future</p>
      </div>
    </aside>
  )
}

function Navbar() {
  return (
    <header className="navbar">
      <button className="menu-button"><Menu size={25} /></button>

      <div className="search-box">
        <Search size={19} />
        <input placeholder="Search..." />
      </div>

      <div className="nav-right">
        <button className="notification"><Bell size={21} /><span /></button>
        <div className="user-profile">
          <div className="avatar">A</div>
          <div className="user-info">
            <span>Welcome,</span>
            <strong>Ahmed</strong>
          </div>
          <ChevronDown size={16} />
        </div>
      </div>
    </header>
  )
}

function SensorCard({ sensor }) {
  const Icon = sensor.icon

  return (
    <div className={`sensor-card ${sensor.color}`}>
      <div className="sensor-top">
        <div className="sensor-icon"><Icon size={32} /></div>
        <div className="sensor-info">
          <span>{sensor.name}</span>
          <h2>{sensor.value}</h2>
          <span className="status">{sensor.status}</span>
        </div>
      </div>

      <svg className="sensor-chart" viewBox="0 0 200 40" preserveAspectRatio="none">
        <polyline points={sensor.points} />
      </svg>
    </div>
  )
}

function CityBanner() {
  return (
    <section className="city-banner">
      <div className="banner-content">
        <div className="banner-title">
          <Leaf size={27} />
          <h2>Smart City</h2>
        </div>
        <p>
          Technology for a cleaner,<br />
          safer and more sustainable<br />
          tomorrow.
        </p>
        <button className="explore-button">
          Explore More <ChevronRight size={18} />
        </button>
      </div>
    </section>
  )
}

function LEDControl() {
  const [ledOn, setLedOn] = useState(true)
  const [selectedColor, setSelectedColor] = useState('red')

  return (
    <section className="panel led-panel">
      <div className="panel-heading">
        <div className="small-icon"><Lightbulb size={22} /></div>
        <h3>LED Control</h3>
      </div>

      <div className="led-colors">
        {['red', 'green', 'blue', 'white'].map(color => (
          <button
            key={color}
            className={`led-option ${color} ${selectedColor === color ? 'selected' : ''}`}
            onClick={() => setSelectedColor(color)}
            aria-label={`Select ${color} LED`}
          >
            <span />
            <small>{color.charAt(0).toUpperCase() + color.slice(1)}</small>
          </button>
        ))}
      </div>

      <button className="power-button" onClick={() => setLedOn(!ledOn)}>
        <Power size={20} />
        {ledOn ? 'Turn Off' : 'Turn On'}
      </button>
    </section>
  )
}

function CameraPanel() {
  return (
    <section className="panel camera-panel">
      <div className="panel-heading">
        <div className="small-icon camera-icon"><Video size={22} /></div>
        <h3>Camera Feed</h3>
        <span className="live-indicator"><CircleDot size={10} /> Live</span>
      </div>
      <div className="camera-placeholder">
        <Camera size={34} />
        <span>Camera feed will appear here</span>
      </div>
    </section>
  )
}

function CityOverview() {
  return (
    <section className="panel overview-panel">
      <div className="panel-heading overview-heading">
        <ChartNoAxesColumnIncreasing size={22} />
        <h3>City Overview</h3>
        <span className="live-indicator"><CircleDot size={10} /> Live Data</span>
        <button className="today-button">Today <ChevronDown size={14} /></button>
      </div>

      <div className="overview-stats">
        {sensorData.map(sensor => {
          const Icon = sensor.icon
          return (
            <div className={`overview-stat ${sensor.color}`} key={sensor.name}>
              <div className="overview-circle"><Icon size={26} /></div>
              <span>{sensor.name}</span>
              <strong>{sensor.value}</strong>
            </div>
          )
        })}
      </div>

      <div className="system-status">
        <Leaf size={19} />
        <span>All systems are running normally</span>
        <ChevronRight size={19} />
      </div>
    </section>
  )
}

function QuickActions({ setActivePage }) {
  const actions = [
    { name: 'LED Control', icon: Lightbulb, color: 'blue' },
    { name: 'View Camera', icon: Video, color: 'purple', page: 'Camera' },
    { name: 'Check Sensors', icon: Radio, color: 'green', page: 'Sensors' },
    { name: 'Settings', icon: Settings, color: 'gray' }
  ]

  return (
    <section className="panel quick-panel">
      <div className="panel-heading">
        <Zap size={22} />
        <h3>Quick Actions</h3>
      </div>

      <div className="quick-grid">
        {actions.map(({ name, icon: Icon, color, page }) => (
          <button
            className={`quick-action ${color}`}
            key={name}
            onClick={() => setActivePage(page || name)}
          >
            <Icon size={23} />
            <span>{name}</span>
            <ChevronRight size={18} />
          </button>
        ))}
      </div>
    </section>
  )
}

function Dashboard({ setActivePage }) {
  return (
    <main className="main-content">
      <div className="welcome-section">
        <div>
          <h1>Good Morning, <span>Ahmed</span></h1>
          <p>Here's what's happening in your smart city today.</p>
        </div>

        <div className="weather">
          <span>Tue, Sep 23, 2025</span>
          <h2>10:24 AM</h2>
          <div><Sun size={34} /><strong>26°C</strong></div>
          <small>Clear</small>
        </div>
      </div>

      <CityBanner />

      <div className="sensor-grid">
        {sensorData.map(sensor => (
          <SensorCard key={sensor.name} sensor={sensor} />
        ))}
      </div>

      <div className="control-grid">
        <LEDControl />
        <CameraPanel />
      </div>

      <div className="bottom-grid">
        <CityOverview />
        <QuickActions setActivePage={setActivePage} />
      </div>
    </main>
  )
}

function App() {
  const [activePage, setActivePage] = useState('Home')

  return (
    <div className="app-layout">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />

      <div className="app-main">
        <Navbar />
        {activePage === 'Home' ? (
          <Dashboard setActivePage={setActivePage} />
        ) : (
          <main className="main-content page-placeholder">
            <h1>{activePage}</h1>
            <p>Welcome to the UtopiA {activePage} page.</p>
            <button onClick={() => setActivePage('Home')}>Back to Dashboard</button>
          </main>
        )}
      </div>
    </div>
  )
}

export default App
