import { useState, useEffect } from 'react'
import './App.css'

const API = 'http://localhost:5000'

function App() {
  const [token, setToken] = useState(localStorage.getItem('token') || '')
  const [authChecking, setAuthChecking] = useState(true)
  const [loggedInName, setLoggedInName] = useState('')

  const [showSignup, setShowSignup] = useState(false)
  const [authName, setAuthName] = useState('')
  const [authEmail, setAuthEmail] = useState('')
  const [authPassword, setAuthPassword] = useState('')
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

  // Edit doubt form state
  const [editingDoubtId, setEditingDoubtId] = useState('')
  const [editTitle, setEditTitle] = useState('')
  const [editDescription, setEditDescription] = useState('')
  const [editTags, setEditTags] = useState('')

  const getAuthHeaders = () => ({
    'Content-Type': 'application/json',
    Authorization: `Bearer ${token}`
  })

  // Verify login when website opens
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

  // Fetch doubts only after login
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
          password: authPassword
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
        setAuthPassword('')
        setAuthMessage('')
      }
    } catch (error) {
      setAuthMessage(error.message)
    } finally {
      setAuthLoading(false)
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
    setShowSignup(false)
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

  // Filter by tag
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

  // Check for similar doubts while the student types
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

      setSimilarDoubts(Array.isArray(data.similarDoubts) ? data.similarDoubts : [])
    } catch (error) {
      console.error('Similar doubt check error:', error)
    } finally {
      setCheckingSimilar(false)
    }
  }

  // Debounce the request so it runs 700ms after typing stops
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

  // Post a doubt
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
      fetchDoubts()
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

      fetchDoubts()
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

      fetchDoubts()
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

      fetchDoubts()
    } catch (error) {
      alert(error.message)
    }
  }
    // Get the logged-in user's ID from the JWT token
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

  // Check whether the logged-in user owns this doubt
  const isOwnDoubt = (doubt) => {
    const ownerId = doubt.postedBy?._id || doubt.postedBy
    return Boolean(ownerId) && String(ownerId) === String(getCurrentUserId())
  }

  // Start editing a doubt
  const handleEditStart = (doubt) => {
    setEditingDoubtId(doubt._id)
    setEditTitle(doubt.title || '')
    setEditDescription(doubt.description || '')
    setEditTags((doubt.tags || []).join(', '))
  }

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingDoubtId('')
    setEditTitle('')
    setEditDescription('')
    setEditTags('')
  }

  // Save edited doubt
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
    (sum, doubt) => sum + (doubt.answers?.length || 0), 0
  )

  const acceptedAnswers = doubts.reduce(
    (sum, doubt) =>
      sum + (doubt.answers?.filter(answer => answer.accepted).length || 0),
    0
  )

  const totalUpvotes = doubts.reduce(
    (sum, doubt) =>
      sum + (doubt.answers?.reduce(
        (answerSum, answer) => answerSum + (answer.upvotes || 0), 0
      ) || 0),
    0
  )

  // Sorting
  const sortedDoubts = [...doubts].sort((a, b) => {
    if (sortBy === 'latest') {
      return new Date(b.createdAt) - new Date(a.createdAt)
    }

    if (sortBy === 'answered') {
      return (b.answers?.length || 0) - (a.answers?.length || 0)
    }

    if (sortBy === 'upvotes') {
      const totalA = a.answers?.reduce(
        (sum, answer) => sum + (answer.upvotes || 0), 0
      ) || 0

      const totalB = b.answers?.reduce(
        (sum, answer) => sum + (answer.upvotes || 0), 0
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

  // Login page - dashboard hidden until login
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

  // Dashboard - visible only after successful login
  return (
    <div className="dashboard-layout">

      <aside className="sidebar">
        <a href="#home" className="brand">
          <span className="brand-icon">D</span>
          <span>Doubt<span className="brand-light">Desk</span></span>
        </a>

        <p className="sidebar-label">MAIN MENU</p>

        <nav className="sidebar-nav">
          <a href="#home" className="nav-item active">
            <span>▦</span> Dashboard
          </a>

          <a href="#doubts" className="nav-item">
            <span>☷</span> Explore Doubts
          </a>

          <a href="#ask" className="nav-item">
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

          <section className="welcome-banner" id="home">
            <div>
              <span className="welcome-label">YOUR LEARNING SPACE</span>
              <h1>Learn together. <br />Grow together.</h1>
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

          <section className="panel ask-panel" id="ask">
            <div className="section-heading">
              <div>
                <span className="eyebrow">SHARE YOUR KNOWLEDGE</span>
                <h2>Ask a New Doubt</h2>
                <p>Describe your question and let the community help.</p>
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
                    <div className="similar-doubt-card" key={doubt._id}>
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

          <section className="panel doubts-panel" id="doubts">
            <div className="section-heading">
              <div>
                <span className="eyebrow">COMMUNITY QUESTIONS</span>
                <h2>Explore Doubts</h2>
                <p>Discover questions and share what you know.</p>
              </div>
              <span className="question-count">
                {doubts.length} Questions
              </span>
            </div>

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

            <div className="filter-sort-row">
              <div className="tag-filters">
                {['All Topics', 'Java', 'Python', 'HTML', 'Programming'].map(tag => (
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
                        {(doubt.tags?.length ? doubt.tags : ['General']).map(tag => (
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

                    {/* Edit doubt form or normal doubt display */}
                    {editingDoubtId === doubt._id ? (
                      <form
                        className="ask-form doubt-edit-form"
                        onSubmit={(e) => handleUpdateDoubt(e, doubt._id)}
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
                          onChange={(e) => setEditDescription(e.target.value)}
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
                              onClick={() => handleDeleteDoubt(doubt._id)}
                            >
                              🗑 Delete
                            </button>
                          </div>
                        )}
                      </>
                    )}

                    <div className="doubt-meta">
                      <span>
                        💬 {doubt.answers?.length || 0} Answers
                      </span>
                      <span>
                        ⬆ {(doubt.answers || []).reduce(
                          (sum, answer) => sum + (answer.upvotes || 0), 0
                        )} Upvotes
                      </span>
                    </div>

                    <button
                      type="button"
                      className="answer-button"
                      onClick={() => handleAddAnswer(doubt._id)}
                    >
                      + Add Answer
                    </button>

                    {doubt.answers?.length > 0 && (
                      <div className="answers-section">
                        <h4>Community Answers</h4>

                        {doubt.answers.map((answer) => (
                          <div className="answer-card" key={answer._id}>
                            <div className="answer-content">
                              <p>{answer.text}</p>

                              {answer.accepted && (
                                <span className="accepted-label">
                                  ✓ Accepted Answer
                                </span>
                              )}
                            </div>

                            <div className="answer-actions">
                              <button
                                type="button"
                                className="upvote-button"
                                onClick={() =>
                                  handleUpvote(doubt._id, answer._id)
                                }
                              >
                                ⬆ {answer.upvotes || 0}
                              </button>

                              {!answer.accepted && (
                                <button
                                  type="button"
                                  className="accept-button"
                                  onClick={() =>
                                    handleAccept(doubt._id, answer._id)
                                  }
                                >
                                  ✓ Accept
                                </button>
                              )}
                            </div>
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
    </div>
  )
}

export default App