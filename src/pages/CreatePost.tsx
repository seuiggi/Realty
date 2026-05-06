import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const CreatePost = () => {
  const navigate = useNavigate()
  const [title, setTitle] = useState('')

  const handleSubmit = () => {
    console.log('새 게시글:', title)
    navigate('/')
  }

  return (
    <div>
      <button onClick={() => navigate(-1)}>← 뒤로가기</button>

      <h2>게시글 작성</h2>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="제목 입력"
        style={{
          width: '100%',
          padding: '12px',
          marginTop: '12px',
          boxSizing: 'border-box'
        }}
      />

      <button
        onClick={handleSubmit}
        style={{
          marginTop: '16px',
          padding: '12px 16px'
        }}
      >
        등록
      </button>
    </div>
  )
}

export default CreatePost