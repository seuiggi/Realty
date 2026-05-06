import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Drawer from '../widgets/Drawer.tsx'

function App() {
  const [open, setOpen] = useState(false)

  return (
    <div style={container}>
      {/* 헤더 */}
      <header style={header}>
        <button onClick={() => setOpen(true)}>☰</button>
        <h3>My App</h3>
      </header>

      {/* 콘텐츠 */}
      <main style={content}>
        <Outlet />
      </main>

      {/* 드로어 */}
      <Drawer open={open} onClose={() => setOpen(false)} />
    </div>
  )
}

export default App

const container: React.CSSProperties = {
  height: '100vh',
  display: 'flex',
  flexDirection: 'column'
}

const header: React.CSSProperties = {
  height: '56px',
  display: 'flex',
  alignItems: 'center',
  padding: '0 16px',
  borderBottom: '1px solid #ddd',
  gap: '12px'
}

const content: React.CSSProperties = {
  flex: 1,
  padding: '16px',
  overflow: 'auto'
}