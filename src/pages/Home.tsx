import { useNavigate } from 'react-router-dom'

const dummyPosts = [
  {
    id: 1,
    title: '첫 번째 게시글',
    image: 'https://via.placeholder.com/80'
  },
  {
    id: 2,
    title: '두 번째 게시글',
    image: 'https://via.placeholder.com/80'
  }
]

const Home = () => {
  const navigate = useNavigate()

  return (
    <div style={container}>
      <h2>홈</h2>

      <div>
        {dummyPosts.map((post) => (
          <div key={post.id} style={item}>
            <img src={post.image} style={thumbnail} />
            <div style={title}>{post.title}</div>
          </div>
        ))}
      </div>

      <button style={fab} onClick={() => navigate('/create')}>
        +
      </button>
    </div>
  )
}

export default Home

const container: React.CSSProperties = {
  position: 'relative'
}

const item: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  padding: '12px',
  borderBottom: '1px solid #eee',
  gap: '12px'
}

const thumbnail: React.CSSProperties = {
  width: '60px',
  height: '60px',
  objectFit: 'cover',
  borderRadius: '8px'
}

const title: React.CSSProperties = {
  fontSize: '16px'
}

const fab: React.CSSProperties = {
  position: 'fixed',
  bottom: '24px',
  right: '24px',
  width: '56px',
  height: '56px',
  borderRadius: '50%',
  border: 'none',
  background: '#000',
  color: '#fff',
  fontSize: '24px'
}