
import { useState } from 'react'

const API = 'https://doubtdesk-0hw5.onrender.com'

function Chatbot({ token }) {
  const [chatOpen, setChatOpen] = useState(false)
  const [chatMessage, setChatMessage] = useState('')
  const [chatHistory, setChatHistory] = useState([
    {
      role: 'assistant',
      text: 'Hello! Welcome to DoubtDesk AI Help. Ask me any question about your studies, coding or projects!'
    }
  ])
  const [chatLoading, setChatLoading] = useState(false)

  const sendMessage = async (e) => {
    e.preventDefault()

    if (!chatMessage.trim() || chatLoading) return

    const message = chatMessage.trim()

    setChatHistory(prev => [
      ...prev,
      { role: 'user', text: message }
    ])

    setChatMessage('')
    setChatLoading(true)

    try {
      const response = await fetch(`${API}/chatbot`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({ message })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to get AI response')
      }

      setChatHistory(prev => [
        ...prev,
        {
          role: 'assistant',
          text: data.reply || 'Sorry, no response received.'
        }
      ])
    } catch (error) {
      setChatHistory(prev => [
        ...prev,
        {
          role: 'assistant',
          text: `Error: ${error.message}. Please try again.`
        }
      ])
    } finally {
      setChatLoading(false)
    }
  }

  return (
    <div style={{
      position: 'fixed',
      right: '25px',
      bottom: '25px',
      zIndex: 9999,
      fontFamily: 'Arial, sans-serif'
    }}>
      {chatOpen && (
        <div style={{
          width: '350px',
          height: '470px',
          background: '#ffffff',
          borderRadius: '16px',
          boxShadow: '0 5px 30px rgba(0,0,0,0.2)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          marginBottom: '12px',
          border: '1px solid #e5e7eb'
        }}>
          <div style={{
            background: '#5b45c6',
            color: 'white',
            padding: '17px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <div>
              <strong>DoubtDesk AI Help</strong>
              <div style={{ fontSize: '12px', marginTop: '4px' }}>
                Your learning assistant
              </div>
            </div>

            <button
              onClick={() => setChatOpen(false)}
              style={{
                background: 'transparent',
                color: 'white',
                border: 'none',
                fontSize: '23px',
                cursor: 'pointer'
              }}
            >
              ×
            </button>
          </div>

          <div style={{
            flex: 1,
            overflowY: 'auto',
            padding: '15px',
            background: '#f7f7fb'
          }}>
            {chatHistory.map((chat, index) => (
              <div
                key={index}
                style={{
                  display: 'flex',
                  justifyContent: chat.role === 'user'
                    ? 'flex-end'
                    : 'flex-start',
                  marginBottom: '12px'
                }}
              >
                <div style={{
                  maxWidth: '85%',
                  padding: '11px 13px',
                  borderRadius: '12px',
                  background: chat.role === 'user'
                    ? '#5b45c6'
                    : '#ffffff',
                  color: chat.role === 'user'
                    ? '#ffffff'
                    : '#222222',
                  fontSize: '13px',
                  lineHeight: '1.5',
                  whiteSpace: 'pre-wrap',
                  overflowWrap: 'anywhere'
                }}>
                  {chat.text}
                </div>
              </div>
            ))}

            {chatLoading && (
              <p style={{
                color: '#777',
                fontSize: '13px'
              }}>
                AI is typing...
              </p>
            )}
          </div>

          <form
            onSubmit={sendMessage}
            style={{
              display: 'flex',
              padding: '10px',
              gap: '7px',
              borderTop: '1px solid #eeeeee'
            }}
          >
            <input
              value={chatMessage}
              onChange={e => setChatMessage(e.target.value)}
              placeholder="Ask your question..."
              disabled={chatLoading}
              style={{
                flex: 1,
                minWidth: 0,
                padding: '11px',
                border: '1px solid #dddddd',
                borderRadius: '8px',
                outline: 'none'
              }}
            />

            <button
              type="submit"
              disabled={chatLoading || !chatMessage.trim()}
              style={{
                background: '#5b45c6',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                padding: '0 14px',
                cursor: 'pointer'
              }}
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setChatOpen(!chatOpen)}
        style={{
          float: 'right',
          background: '#5b45c6',
          color: 'white',
          border: 'none',
          borderRadius: '30px',
          padding: '14px 20px',
          fontSize: '14px',
          fontWeight: 'bold',
          cursor: 'pointer',
          boxShadow: '0 4px 15px rgba(0,0,0,0.2)'
        }}
      >
        ✦ {chatOpen ? 'Close Help' : 'AI Help'}
      </button>
    </div>
  )
}

export default Chatbot
