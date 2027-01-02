
import { useState, useEffect } from 'react'
import './App.css'
import Chatbot from './Chatbot'

const API = 'https://doubtdesk-0hw5.onrender.com'

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '')
  const [authChecking, setAuthChecking] = useState(true)
  const [activeSection, setActiveSection] = useState('home')
  const [loggedInName, setLoggedInName] = useState('')

  const [showSignup, setShowSignup] = useState(false)
  const [authName, setAuthName] = useState('')
  const [authEmail, setAuthEmail] = useState('')
  const [authPassword, setAuthPassword] = useState('')
  const [preferredLanguage, setPreferredLanguage] = useState('English')
  const [languageMessage, setLanguageMessage] = useState('')
const [languageLoading, setLanguageLoading] = useState(false)
  const [authMessage, setAuthMessage] = useState('')
  const [authLoading, setAuthLoading] = useState(false)

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [tags, setTags] = useState('')
  const [message, setMessage] = useState('')
  const [similarDoubts, setSimilarDoubts] = useState([])
  const [checkingSimilar, setCheckingSimilar] = useState(false)

  const [doubts, setDoubts] = useState([])
  const [search, setSearch] = useState('')
  const [sortBy, setSortBy] = useState('latest')

  // Chatbot states
  const [chatOpen, setChatOpen] = useState(false)
  const [chatMessage, setChatMessage] = useState('')
  const [chatHistory, setChatHistory] = useState([])
  const [chatLoading, setChatLoading] = useState(false)

  // Edit doubt states
  const [editingDoubtId, setEditingDoubtId] = useState('')
  const [editTitle, setEditTitle] = useState('')
  const [editDescription, setEditDescription] = useState('')
  const [editTags, setEditTags] = useState('')

  // Edit answer states
  const [editingAnswerId, setEditingAnswerId] = useState('')
  const [editAnswerText, setEditAnswerText] = useState('')

  // Automatically highlight the sidebar item while scrolling
  useEffect(() => {
    const sectionIds = ['home', 'about', 'ask', 'doubts', 'settings']

    const updateActiveSection = () => {
      const marker = 180
      let currentSection = sectionIds[0]

      sectionIds.forEach((id) => {
        const section = document.getElementById(id)
        if (section && section.getBoundingClientRect().top <= marker) {
          currentSection = id
        }
      })

      setActiveSection(currentSection)
    }

    updateActiveSection()
    window.addEventListener('scroll', updateActiveSection, { passive: true })
    window.addEventListener('resize', updateActiveSection)

    return () => {
      window.removeEventListener('scroll', updateActiveSection)
      window.removeEventListener('resize', updateActiveSection)
    }
  }, [token, authChecking])

  const getAuthHeaders = () => ({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`
  })

  // Verify login
  useEffect(() => {
    const verifyLogin = async () => {
      const savedToken = localStorage.getItem('token')

      if (!savedToken) {
        setAuthChecking(false)
        return
      }

      try {
        const response = await fetch(`${API}/auth/me`, {
          headers: {
            Authorization: `Bearer ${savedToken}`
          }
        })

        const data = await response.json()

        if (response.ok) {
          setToken(savedToken)
          setLoggedInName(data.name || 'Student')

          if (data.preferredLanguage) {
            setPreferredLanguage(data.preferredLanguage)
          }
        } else {
          localStorage.removeItem('token')
          setToken('')
        }
      } catch (error) {
        console.error('Login verification failed:', error)
        setToken('')
      } finally {
        setAuthChecking(false)
      }
    }

    verifyLogin()
  }, [])

  // Fetch doubts
  const fetchDoubts = async () => {
    try {
      const response = await fetch(`${API}/doubts`, {
        headers: getAuthHeaders()
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to fetch doubts')
      }

      setDoubts(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error('Fetch doubts error:', error)
    }
  }

  useEffect(() => {
    if (token && !authChecking) {
      fetchDoubts()
    }
  }, [token, authChecking])

  // Login and signup
  const handleAuth = async (e) => {
    e.preventDefault()
    setAuthMessage('')
    setAuthLoading(true)

    try {
      const endpoint = showSignup ? 'signup' : 'login'

      const response = await fetch(`${API}/auth/${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          name: authName,
          email: authEmail,
          password: authPassword,
          preferredLanguage: preferredLanguage
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Authentication failed')
      }

      if (showSignup) {
        setAuthMessage('Account created successfully! Please login.')
        setShowSignup(false)
        setAuthPassword('')
        setAuthName('')
      } else {
        if (!data.token) {
          throw new Error('Login token was not received.')
        }

        localStorage.setItem('token', data.token)
        setToken(data.token)
        setLoggedInName(data.name || authEmail)

        if (data.preferredLanguage) {
          setPreferredLanguage(data.preferredLanguage)
        }

        setAuthPassword('')
        setAuthMessage('')
      }
    } catch (error) {
      setAuthMessage(error.message)
    } finally {
      setAuthLoading(false)
    }
  }
  // Update preferred language
const handleLanguageChange = async (newLanguage) => {
  setLanguageLoading(true)
  setLanguageMessage('')

  try {
    const response = await fetch(`${API}/auth/language`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({
        preferredLanguage: newLanguage
      })
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Language update failed')
    }

    setPreferredLanguage(data.preferredLanguage)
    setLanguageMessage('Language preference saved successfully!')
  } catch (error) {
    setLanguageMessage(error.message)
  } finally {
    setLanguageLoading(false)
  }
}

  // Logout
  const handleLogout = () => {
    localStorage.removeItem('token')
    setToken('')
    setLoggedInName('')
    setDoubts([])
    setSearch('')
    setMessage('')
    setAuthMessage('')
    setAuthPassword('')
    setAuthName('')
    setPreferredLanguage('English')
    setShowSignup(false)
  }

  // Generate AI Answer for individual doubt
  const handleGenerateAIAnswer = async (doubtId) => {
    try {
      const response = await fetch(
        `${API}/doubts/${doubtId}/generate-ai-answer`,
        {
          method: 'POST',
          headers: getAuthHeaders()
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'AI answer generation failed')
      }

      alert('AI Answer generated successfully!')
      await fetchDoubts()

    } catch (error) {
      alert(error.message)
    }
  }

  // Generate AI Tags for individual doubt
  const handleGenerateAITags = async (doubtId) => {
    try {
      const response = await fetch(
        `${API}/doubts/${doubtId}/generate-ai-tags`,
        {
          method: 'POST',
          headers: getAuthHeaders()
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'AI tags generation failed')
      }

      alert('AI Tags generated successfully!')
      await fetchDoubts()

    } catch (error) {
      alert(error.message)
    }
  }

  // Search doubts
  const handleSearch = async () => {
    if (!search.trim()) {
      fetchDoubts()
      return
    }

    try {
      const response = await fetch(
        `${API}/doubts/search?keyword=${encodeURIComponent(search)}`,
        { headers: getAuthHeaders() }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Search failed')
      }

      setDoubts(Array.isArray(data) ? data : [])
    } catch (error) {
      alert(error.message)
    }
  }

  // Filter doubts by tag
  const handleTagFilter = async (tag) => {
    try {
      const response = await fetch(
        `${API}/doubts/tag/${encodeURIComponent(tag)}`,
        { headers: getAuthHeaders() }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Tag filter failed')
      }

      setDoubts(Array.isArray(data) ? data : [])
    } catch (error) {
      alert(error.message)
    }
  }

  // Check similar doubts
  const checkSimilarDoubts = async () => {
    if (!title.trim() && !description.trim()) {
      setSimilarDoubts([])
      return
    }

    try {
      setCheckingSimilar(true)

      const params = new URLSearchParams({
        title,
        description
      })

      const response = await fetch(
        `${API}/doubts/similar?${params.toString()}`,
        { headers: getAuthHeaders() }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Similar doubt check failed')
      }

      setSimilarDoubts(
        Array.isArray(data.similarDoubts) ? data.similarDoubts : []
      )
    } catch (error) {
      console.error('Similar doubt check error:', error)
    } finally {
      setCheckingSimilar(false)
    }
  }

  // Debounce similar doubt checking
  useEffect(() => {
    if (!token || (!title.trim() && !description.trim())) {
      setSimilarDoubts([])
      setCheckingSimilar(false)
      return
    }

    const timer = setTimeout(() => {
      checkSimilarDoubts()
    }, 700)

    return () => clearTimeout(timer)
  }, [title, description, token])

  // Post doubt
  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch(`${API}/doubts`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          title,
          description,
          tags: tags.split(',').map(tag => tag.trim()).filter(Boolean)
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to post doubt')
      }

      setMessage('Doubt posted successfully!')
      setTitle('')
      setDescription('')
      setTags('')
      setSimilarDoubts([])
      await fetchDoubts()
    } catch (error) {
      setMessage(error.message)
    }
  }

  // Add answer
  const handleAddAnswer = async (doubtId) => {
    const text = window.prompt('Enter your answer:')

    if (!text || !text.trim()) return

    try {
      const response = await fetch(
        `${API}/doubts/${doubtId}/answers`,
        {
          method: 'POST',
          headers: getAuthHeaders(),
          body: JSON.stringify({ text })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to add answer')
      }

      await fetchDoubts()
    } catch (error) {
      alert(error.message)
    }
  }

  // Edit answer
  const handleEditAnswer = async (doubtId, answerId) => {
    const text = editAnswerText.trim()

    if (!text) {
      alert('Answer cannot be empty')
      return
    }

    try {
      const response = await fetch(
        `${API}/doubts/${doubtId}/answers/${answerId}`,
        {
          method: 'PUT',
          headers: getAuthHeaders(),
          body: JSON.stringify({ text })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to edit answer')
      }

      setEditingAnswerId('')
      setEditAnswerText('')
      await fetchDoubts()
      alert('Answer updated successfully!')
    } catch (error) {
      alert(error.message)
    }
  }

  // Delete answer
  const handleDeleteAnswer = async (doubtId, answerId) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this answer?'
    )

    if (!confirmed) return

    try {
      const response = await fetch(
        `${API}/doubts/${doubtId}/answers/${answerId}`,
        {
          method: 'DELETE',
          headers: getAuthHeaders()
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete answer')
      }

      if (editingAnswerId === answerId) {
        setEditingAnswerId('')
        setEditAnswerText('')
      }

      await fetchDoubts()
      alert('Answer deleted successfully!')
    } catch (error) {
      alert(error.message)
    }
  }

  // Upvote answer
  const handleUpvote = async (doubtId, answerId) => {
    try {
      const response = await fetch(
        `${API}/doubts/${doubtId}/answers/${answerId}/upvote`,
        {
          method: 'POST',
          headers: getAuthHeaders()
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to upvote')
      }

      await fetchDoubts()
    } catch (error) {
      alert(error.message)
    }
  }

  // Accept answer
  const handleAccept = async (doubtId, answerId) => {
    try {
      const response = await fetch(
        `${API}/doubts/${doubtId}/answers/${answerId}/accept`,
        {
          method: 'POST',
          headers: getAuthHeaders()
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to accept answer')
      }

      await fetchDoubts()
    } catch (error) {
      alert(error.message)
    }
  }

  // Get current logged-in user ID from JWT
  const getCurrentUserId = () => {
    try {
      const payload = token.split('.')[1]
      if (!payload) return ''

      const base64 = payload.replace(/-/g, '+').replace(/_/g, '/')
      const decoded = JSON.parse(window.atob(base64))

      return decoded.id || decoded._id || decoded.userId || ''
    } catch (error) {
      console.error('Unable to read user ID:', error)
      return ''
    }
  }

  // Check doubt ownership
  const isOwnDoubt = (doubt) => {
    const ownerId = doubt.postedBy?._id || doubt.postedBy

    return Boolean(ownerId) &&
      String(ownerId) === String(getCurrentUserId())
  }

  // Check answer ownership
  const isOwnAnswer = (answer) => {
    const ownerId = answer.answeredBy?._id || answer.answeredBy

    return Boolean(ownerId) &&
      String(ownerId) === String(getCurrentUserId())
  }

  // Start editing doubt
  const handleEditStart = (doubt) => {
    setEditingDoubtId(doubt._id)
    setEditTitle(doubt.title || '')
    setEditDescription(doubt.description || '')
    setEditTags((doubt.tags || []).join(', '))
  }

  // Cancel doubt editing
  const handleCancelEdit = () => {
    setEditingDoubtId('')
    setEditTitle('')
    setEditDescription('')
    setEditTags('')
  }

  // Start editing answer
  const handleEditStartAnswer = (answer) => {
    setEditingAnswerId(answer._id)
    setEditAnswerText(answer.text || '')
  }

  // Cancel answer editing
  const handleCancelEditAnswer = () => {
    setEditingAnswerId('')
    setEditAnswerText('')
  }

  // Update doubt
  const handleUpdateDoubt = async (e, doubtId) => {
    e.preventDefault()

    if (!editTitle.trim() || !editDescription.trim()) {
      alert('Title and description are required')
      return
    }

    try {
      const response = await fetch(`${API}/doubts/${doubtId}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify({
          title: editTitle.trim(),
          description: editDescription.trim(),
          tags: editTags.split(',').map(tag => tag.trim()).filter(Boolean)
        })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to update doubt')
      }

      handleCancelEdit()
      setMessage('Doubt updated successfully!')
      await fetchDoubts()
    } catch (error) {
      alert(error.message)
    }
  }

  // Delete doubt
  const handleDeleteDoubt = async (doubtId) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this doubt?'
    )

    if (!confirmed) return

    try {
      const response = await fetch(`${API}/doubts/${doubtId}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Failed to delete doubt')
      }

      if (editingDoubtId === doubtId) {
        handleCancelEdit()
      }

      setMessage('Doubt deleted successfully!')
      await fetchDoubts()
    } catch (error) {
      alert(error.message)
    }
  }

  // Statistics
  const totalAnswers = doubts.reduce(
    (sum, doubt) => sum + (doubt.answers?.length || 0),
    0
  )

  const acceptedAnswers = doubts.reduce(
    (sum, doubt) =>
      sum + (doubt.answers?.filter(answer => answer.accepted).length || 0),
    0
  )

  const totalUpvotes = doubts.reduce(
    (sum, doubt) =>
      sum + (doubt.answers?.reduce(
        (answerSum, answer) => answerSum + (answer.upvotes || 0),
        0
      ) || 0),
    0
  )

  // Sort doubts
  const sortedDoubts = [...doubts].sort((a, b) => {
    if (sortBy === 'latest') {
      return new Date(b.createdAt) - new Date(a.createdAt)
    }

    if (sortBy === 'answered') {
      return (b.answers?.length || 0) - (a.answers?.length || 0)
    }

    if (sortBy === 'upvotes') {
      const totalA = a.answers?.reduce(
        (sum, answer) => sum + (answer.upvotes || 0),
        0
      ) || 0

      const totalB = b.answers?.reduce(
        (sum, answer) => sum + (answer.upvotes || 0),
        0
      ) || 0

      return totalB - totalA
    }

    return 0
  })

  // Loading screen
  if (authChecking) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <h2>DoubtDesk</h2>
          <p>Checking your account...</p>
        </div>
      </div>
    )
  }

  // Login page
  if (!token) {
    return (
      <div className="auth-page">
        <div className="auth-card">
          <div className="auth-brand">
            <span className="brand-icon">D</span>
            <h1>Doubt<span>Desk</span></h1>
          </div>

          <p className="auth-intro">
            Learn together. Grow together.
          </p>

          <h2>
            {showSignup ? 'Create your account' : 'Welcome back!'}
          </h2>

          <p className="auth-description">
            {showSignup
              ? 'Join the student learning community.'
              : 'Sign in to continue to your learning space.'}
          </p>

          <form className="auth-form" onSubmit={handleAuth}>
            {showSignup && (
              <input
                type="text"
                placeholder="Your name"
                value={authName}
                onChange={(e) => setAuthName(e.target.value)}
                required
              />
            )}

            {/* Preferred Language Selection */}
            {showSignup && (
              <select
                value={preferredLanguage}
                onChange={(e) => setPreferredLanguage(e.target.value)}
                required
              >
                <option value="English">English</option>
                <option value="Tamil">தமிழ் (Tamil)</option>
                <option value="Hindi">हिन्दी (Hindi)</option>
                <option value="Malayalam">മലയാളം (Malayalam)</option>
                <option value="French">Français (French)</option>
                <option value="German">Deutsch (German)</option>
              </select>
            )}

            <input
              type="email"
              placeholder="Email address"
              value={authEmail}
              onChange={(e) => setAuthEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Password"
              value={authPassword}
              onChange={(e) => setAuthPassword(e.target.value)}
              required
            />

            <button
              type="submit"
              className="primary-button auth-submit"
              disabled={authLoading}
            >
              {authLoading
                ? 'Please wait...'
                : showSignup
                  ? 'Create Account'
                  : 'Sign In'}
            </button>
          </form>

          {authMessage && (
            <p className="auth-message">{authMessage}</p>
          )}

          <p className="auth-switch">
            {showSignup
              ? 'Already have an account?'
              : 'New to DoubtDesk?'}

            <button
              type="button"
              onClick={() => {
                setShowSignup(!showSignup)
                setAuthMessage('')
                setAuthPassword('')
              }}
            >
              {showSignup ? 'Sign In' : 'Create Account'}
            </button>
          </p>

          <p className="auth-footer">
            © 2026 DoubtDesk · Student Learning Community
          </p>
        </div>
      </div>
    )
  }

  // Dashboard
  return (
    <div className="dashboard-layout">

      <aside className="sidebar">
        <a href="#home" className="brand">
          <span className="brand-icon">D</span>
          <span>
            Doubt<span className="brand-light">Desk</span>
          </span>
        </a>

        <p className="sidebar-label">MAIN MENU</p>

        <nav className="sidebar-nav">
          <a href="#home" className={`nav-item ${activeSection === 'home' ? 'active' : ''}`}>
            <span>▦</span> Dashboard
          </a>

          <a href="#about" className={`nav-item ${activeSection === 'about' ? 'active' : ''}`}>
            <span>✦</span> About DoubtDesk
          </a>

          <a href="#doubts" className={`nav-item ${activeSection === 'doubts' ? 'active' : ''}`}>
            <span>☷</span> Explore Doubts
          </a>
          <a href="#doubts" className={`nav-item ${activeSection === 'doubts' ? 'active' : ''}`}>
  <span>...</span> Doubts
</a>

<a
  href="#settings"
  className={`nav-item ${activeSection === 'settings' ? 'active' : ''}`}
>
  <span>⚙</span> Settings
</a>

          <a href="#ask" className={`nav-item ${activeSection === 'ask' ? 'active' : ''}`}>
            <span>＋</span> Ask a Doubt
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-help">
            <span className="help-icon">✦</span>
            <h4>Keep learning!</h4>
            <p>Every question is a step towards knowledge.</p>
          </div>

          <button
            type="button"
            className="sidebar-auth"
            onClick={handleLogout}
          >
            ↪ Logout
          </button>
        </div>
      </aside>

      <div className="main-panel">

        <header className="topbar">
          <div>
            <p className="topbar-small">STUDENT COMMUNITY</p>
            <h2>Dashboard</h2>
          </div>

          <div className="topbar-right">
            <span className="online-dot"></span>

            <span className="user-name">
              Welcome, {loggedInName}
            </span>

            <button
              type="button"
              className="top-login"
              onClick={handleLogout}
            >
              Logout
            </button>
          </div>
        </header>

        <main className="dashboard-content">

          {/* Welcome banner */}
          <section className="welcome-banner" id="home">
            <div>
              <span className="welcome-label">
                YOUR LEARNING SPACE
              </span>

              <h1>
                Learn together. <br />
                Grow together.
              </h1>

              <p>
                Have a question? Share it with the community.
                Knowledge grows when we help each other.
              </p>

              <a href="#ask" className="banner-button">
                + Ask a Question
              </a>
            </div>

            <div className="banner-art" aria-hidden="true">
              <div className="art-circle">?</div>
              <div className="art-bubble bubble-one">✦</div>
              <div className="art-bubble bubble-two">Aa</div>
              <div className="art-bubble bubble-three">✓</div>
            </div>
          </section>

          {/* About section */}
          <section className="panel about-panel" id="about">
            <div className="section-heading">
              <div>
                <span className="eyebrow">ABOUT OUR PLATFORM</span>
                <h2>What is DoubtDesk?</h2>
                <p>Learn smarter. Share knowledge. Grow together.</p>
              </div>

              <div className="heading-icon">✦</div>
            </div>

            <div className="about-content">
              <h3>Your Smart AI-Powered Learning Community</h3>

              <p>
                DoubtDesk is an AI-powered student learning platform
                designed to make learning easier and more collaborative.
                It allows students to ask academic questions, explore
                existing doubts, and receive support from fellow students
                with the help of AI.
              </p>

              <div className="about-features">
                <div>
                  <span>🤖</span>
                  <h4>AI Assistance</h4>
                  <p>Get AI-generated suggested answers and relevant tags.</p>
                </div>

                <div>
                  <span>🔍</span>
                  <h4>Smart Discovery</h4>
                  <p>Find similar questions and explore existing discussions.</p>
                </div>

                <div>
                  <span>💬</span>
                  <h4>Peer Learning</h4>
                  <p>Ask questions and learn through community answers.</p>
                </div>

                <div>
                  <span>⭐</span>
                  <h4>Knowledge Sharing</h4>
                  <p>Upvote helpful answers and accept the best solution.</p>
                </div>
              </div>

              <div className="about-mission">
                <strong>Our Mission</strong>
                <p>
                  To create a supportive learning environment where
                  every question leads to better understanding.
                </p>
              </div>
            </div>
          </section>
          {/* Settings */}
<section className="panel" id="settings">
  <div className="section-heading">
    <div>
      <span className="eyebrow">PERSONAL PREFERENCES</span>
      <h2>Settings</h2>
      <p>Choose your preferred website language.</p>
    </div>

    <div className="heading-icon">⚙</div>
  </div>

  <div className="ask-form">
    <label htmlFor="preferredLanguage">
      Preferred Language
    </label>

    <select
      id="preferredLanguage"
      value={preferredLanguage}
      disabled={languageLoading}
      onChange={(e) => handleLanguageChange(e.target.value)}
    >
      <option value="English">English</option>
      <option value="Tamil">தமிழ் (Tamil)</option>
      <option value="Hindi">हिन्दी (Hindi)</option>
      <option value="Malayalam">മലയാളം (Malayalam)</option>
      <option value="French">Français (French)</option>
      <option value="German">Deutsch (German)</option>
    </select>

    {languageLoading && (
      <p className="feedback-message">Saving language...</p>
    )}

    {languageMessage && (
      <p className="feedback-message">{languageMessage}</p>
    )}
  </div>
</section>

          {/* Statistics */}
          <section className="stats-grid">
            <div className="stat-card">
              <div className="stat-icon purple-icon">☷</div>
              <div>
                <p>Total Doubts</p>
                <h2>{doubts.length}</h2>
                <span>Questions shared</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon blue-icon">✉</div>
              <div>
                <p>Total Answers</p>
                <h2>{totalAnswers}</h2>
                <span>Knowledge shared</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon green-icon">✓</div>
              <div>
                <p>Accepted Answers</p>
                <h2>{acceptedAnswers}</h2>
                <span>Questions solved</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon orange-icon">⬆</div>
              <div>
                <p>Total Upvotes</p>
                <h2>{totalUpvotes}</h2>
                <span>Community support</span>
              </div>
            </div>
          </section>

          {/* Ask doubt */}
          <section className="panel ask-panel" id="ask">
            <div className="section-heading">
              <div>
                <span className="eyebrow">SHARE YOUR KNOWLEDGE</span>
                <h2>Ask a New Doubt</h2>
                <p>
                  Describe your question and let the community help.
                </p>
              </div>

              <div className="heading-icon">✎</div>
            </div>

            <form className="ask-form" onSubmit={handleSubmit}>
              <label>Doubt Title</label>

              <input
                type="text"
                placeholder="What would you like to know?"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
              />

              {checkingSimilar && (
                <div className="similar-doubts-loading">
                  Checking for similar doubts...
                </div>
              )}

              {!checkingSimilar && similarDoubts.length > 0 && (
                <div className="similar-doubts">
                  <h3>⚠️ Similar Doubts Found!</h3>

                  <p>
                    These questions may already have been asked.
                    Check them before posting.
                  </p>

                  {similarDoubts.map((doubt) => (
                    <div
                      className="similar-doubt-card"
                      key={doubt._id}
                    >
                      <h4>{doubt.title}</h4>
                      <p>{doubt.description}</p>

                      {doubt.tags?.length > 0 && (
                        <span>{doubt.tags.join(', ')}</span>
                      )}
                    </div>
                  ))}
                </div>
              )}

              <label>Description</label>

              <textarea
                placeholder="Explain your doubt in detail..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />

              <label>Topics / Tags</label>

              <input
                type="text"
                placeholder="Example: Java, Python, HTML"
                value={tags}
                onChange={(e) => setTags(e.target.value)}
              />

              <div className="form-footer">
                <span>Separate multiple tags with commas.</span>

                <button type="submit" className="primary-button">
                  Post Doubt →
                </button>
              </div>

              {message && (
                <p className="feedback-message">{message}</p>
              )}
            </form>
          </section>

          {/* Explore doubts */}
          <section className="panel doubts-panel" id="doubts">
            <div className="section-heading">
              <div>
                <span className="eyebrow">COMMUNITY QUESTIONS</span>
                <h2>Explore Doubts</h2>
                <p>
                  Discover questions and share what you know.
                </p>
              </div>

              <span className="question-count">
                {doubts.length} Questions
              </span>
            </div>

            {/* Search */}
            <div className="search-row">
              <div className="search-input-wrap">
                <span>⌕</span>

                <input
                  type="text"
                  placeholder="Search by title, description or tag..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleSearch()
                  }}
                />
              </div>

              <button
                type="button"
                className="primary-button"
                onClick={handleSearch}
              >
                Search
              </button>

              <button
                type="button"
                className="secondary-button"
                onClick={() => {
                  setSearch('')
                  fetchDoubts()
                }}
              >
                Reset
              </button>
            </div>

            {/* Filters and sorting */}
            <div className="filter-sort-row">
              <div className="tag-filters">
                {[
                  'All Topics',
                  'Java',
                  'Python',
                  'HTML',
                  'Programming'
                ].map(tag => (
                  <button
                    key={tag}
                    type="button"
                    className="filter-chip"
                    onClick={() => {
                      if (tag === 'All Topics') {
                        setSearch('')
                        fetchDoubts()
                      } else {
                        handleTagFilter(tag)
                      }
                    }}
                  >
                    {tag}
                  </button>
                ))}
              </div>

              <div className="sort-box">
                <label htmlFor="sortDoubts">Sort:</label>

                <select
                  id="sortDoubts"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="latest">Latest</option>
                  <option value="answered">Most Answered</option>
                  <option value="upvotes">Most Upvoted</option>
                </select>
              </div>
            </div>

            {/* Doubt list */}
            <div className="doubt-list">
              {sortedDoubts.length === 0 ? (
                <div className="empty-state">
                  <div>☷</div>
                  <h3>No doubts found</h3>
                  <p>
                    Try another search or be the first to ask a question!
                  </p>
                </div>
              ) : (
                sortedDoubts.map((doubt) => (
                  <article className="doubt-card" key={doubt._id}>

                    <div className="doubt-card-header">
                      <div className="doubt-tags">
                        {(doubt.tags?.length
                          ? doubt.tags
                          : ['General']
                        ).map(tag => (
                          <span className="category-chip" key={tag}>
                            {tag}
                          </span>
                        ))}
                      </div>

                      <span className={
                        doubt.answers?.some(a => a.accepted)
                          ? 'solved-status'
                          : 'open-status'
                      }>
                        {doubt.answers?.some(a => a.accepted)
                          ? '✓ Solved'
                          : '● Open'}
                      </span>
                    </div>

                    {/* Edit doubt or display doubt */}
                    {editingDoubtId === doubt._id ? (
                      <form
                        className="ask-form doubt-edit-form"
                        onSubmit={(e) =>
                          handleUpdateDoubt(e, doubt._id)
                        }
                      >
                        <label>Edit Doubt Title</label>

                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          required
                        />

                        <label>Edit Description</label>

                        <textarea
                          value={editDescription}
                          onChange={(e) =>
                            setEditDescription(e.target.value)
                          }
                          required
                        />

                        <label>Edit Topics / Tags</label>

                        <input
                          type="text"
                          value={editTags}
                          onChange={(e) => setEditTags(e.target.value)}
                          placeholder="Example: Java, Python, HTML"
                        />

                        <div className="form-footer">
                          <button
                            type="submit"
                            className="primary-button"
                          >
                            Save Changes
                          </button>

                          <button
                            type="button"
                            className="secondary-button"
                            onClick={handleCancelEdit}
                          >
                            Cancel
                          </button>
                        </div>
                      </form>
                    ) : (
                      <>
                        <h3>{doubt.title}</h3>

                        <p className="doubt-description">
                          {doubt.description}
                        </p>

                        {/* AI Suggested Answer */}
                        {doubt.aiSuggestedAnswer && (
                          <div className="ai-answer-box">
                            <h4>✨ AI Suggested Answer</h4>
                            <p>{doubt.aiSuggestedAnswer}</p>
                          </div>
                        )}

                        {/* Individual AI Generation Buttons */}
                        <div className="ai-action-buttons">
                          <button
                            type="button"
                            className="secondary-button"
                            onClick={() => handleGenerateAIAnswer(doubt._id)}
                          >
                            ✨ Generate AI Answer
                          </button>

                          <button
                            type="button"
                            className="secondary-button"
                            onClick={() => handleGenerateAITags(doubt._id)}
                          >
                            🤖 Generate AI Tags
                          </button>
                        </div>

                        {/* AI Generated Tags */}
                        {doubt.aiGeneratedTags?.length > 0 && (
                          <div className="ai-tags-box">
                            <strong>🤖 AI Generated Tags:</strong>

                            {doubt.aiGeneratedTags.map((tag, index) => (
                              <span
                                className="category-chip"
                                key={index}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}

                        {/* Doubt owner actions */}
                        {isOwnDoubt(doubt) && (
                          <div className="doubt-owner-actions">
                            <button
                              type="button"
                              className="secondary-button"
                              onClick={() => handleEditStart(doubt)}
                            >
                              ✎ Edit
                            </button>

                            <button
                              type="button"
                              className="delete-button"
                              onClick={() =>
                                handleDeleteDoubt(doubt._id)
                              }
                            >
                              🗑 Delete
                            </button>
                          </div>
                        )}
                      </>
                    )}

                    {/* Doubt statistics */}
                    <div className="doubt-meta">
                      <span>
                        💬 {doubt.answers?.length || 0} Answers
                      </span>

                      <span>
                        ⬆ {(doubt.answers || []).reduce(
                          (sum, answer) =>
                            sum + (answer.upvotes || 0),
                          0
                        )} Upvotes
                      </span>
                    </div>

                    {/* Add answer */}
                    <button
                      type="button"
                      className="answer-button"
                      onClick={() => handleAddAnswer(doubt._id)}
                    >
                      + Add Answer
                    </button>

                    {/* Community answers */}
                    {doubt.answers?.length > 0 && (
                      <div className="answers-section">
                        <h4>Community Answers</h4>

                        {doubt.answers.map((answer) => (
                          <div
                            className="answer-card"
                            key={answer._id}
                          >
                            {editingAnswerId === answer._id ? (
                              <div className="answer-edit-form">
                                <textarea
                                  value={editAnswerText}
                                  onChange={(e) =>
                                    setEditAnswerText(e.target.value)
                                  }
                                  placeholder="Edit your answer..."
                                  required
                                />

                                <div className="answer-actions">
                                  <button
                                    type="button"
                                    className="primary-button"
                                    onClick={() =>
                                      handleEditAnswer(
                                        doubt._id,
                                        answer._id
                                      )
                                    }
                                  >
                                    Save Answer
                                  </button>

                                  <button
                                    type="button"
                                    className="secondary-button"
                                    onClick={handleCancelEditAnswer}
                                  >
                                    Cancel
                                  </button>
                                </div>
                              </div>
                            ) : (
                              <>
                                <div className="answer-content">
                                  <p>{answer.text}</p>

                                  {answer.accepted && (
                                    <span className="accepted-label">
                                      ✓ Accepted Answer
                                    </span>
                                  )}
                                </div>

                                <div className="answer-actions">

                                  {/* Upvote */}
                                  <button
                                    type="button"
                                    className="upvote-button"
                                    onClick={() =>
                                      handleUpvote(
                                        doubt._id,
                                        answer._id
                                      )
                                    }
                                  >
                                    ⬆ {answer.upvotes || 0}
                                  </button>

                                  {/* Accept - only doubt owner */}
                                  {isOwnDoubt(doubt) &&
                                    !answer.accepted && (
                                      <button
                                        type="button"
                                        className="accept-button"
                                        onClick={() =>
                                          handleAccept(
                                            doubt._id,
                                            answer._id
                                          )
                                        }
                                      >
                                        ✓ Accept
                                      </button>
                                    )}

                                  {/* Edit and Delete - only answer owner */}
                                  {isOwnAnswer(answer) && (
                                    <>
                                      <button
                                        type="button"
                                        className="secondary-button"
                                        onClick={() =>
                                          handleEditStartAnswer(answer)
                                        }
                                      >
                                        ✎ Edit
                                      </button>

                                      <button
                                        type="button"
                                        className="delete-button"
                                        onClick={() =>
                                          handleDeleteAnswer(
                                            doubt._id,
                                            answer._id
                                          )
                                        }
                                      >
                                        🗑 Delete
                                      </button>
                                    </>
                                  )}

                                </div>
                              </>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                  </article>
                ))
              )}
            </div>
          </section>

          <footer className="dashboard-footer">
            <span>© 2026 DoubtDesk</span>
            <span>Learn • Ask • Grow</span>
          </footer>

        </main>
      </div>

      {/* AI Chatbot */}
      <Chatbot token={token} />

    </div>
  )
}

export default App
