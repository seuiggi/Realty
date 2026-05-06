import { useNavigate } from 'react-router-dom'

interface Props {
  open: boolean
  onClose: () => void
}

const Drawer = ({ open, onClose }: Props) => {
  const navigate = useNavigate()

  const menus = [
    { path: '/', label: '홈' },
    { path: '/tab2', label: '탭2' },
    { path: '/tab3', label: '탭3' }
  ]

  return (
    <>
      {/* 오버레이 */}
      {open && <div style={overlay} onClick={onClose} />}

      {/* 사이드 메뉴 */}
      <div
        style={{
          ...drawer,
          transform: open ? 'translateX(0)' : 'translateX(-100%)'
        }}
      >
        <h3 style={{ padding: '16px' }}>메뉴</h3>

        {menus.map((menu) => (
          <button
            key={menu.path}
            style={menuItem}
            onClick={() => {
              navigate(menu.path)
              onClose()
            }}
          >
            {menu.label}
          </button>
        ))}
      </div>
    </>
  )
}

export default Drawer

const overlay: React.CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  background: 'rgba(0,0,0,0.3)'
}

const drawer: React.CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '250px',
  height: '100%',
  background: '#fff',
  boxShadow: '2px 0 8px rgba(0,0,0,0.2)',
  transition: 'transform 0.3s ease'
}

const menuItem: React.CSSProperties = {
  display: 'block',
  width: '100%',
  padding: '12px 16px',
  border: 'none',
  background: 'none',
  textAlign: 'left'
}