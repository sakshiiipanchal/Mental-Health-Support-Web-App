// nav.js — Shared navigation bar injected into every page
// Checks session and redirects to login if not authenticated

async function initPage() {
  // Check if user is logged in
  try {
    const res  = await fetch('/api/check-session', { credentials: 'include' });
    const data = await res.json();

    if (!data.loggedIn) {
      // Not logged in — send to login page
      window.location.href = 'index.html';
      return null;
    }

    // Inject navbar into page
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navHTML = `
      <nav class="navbar">
        <div class="logo">🌿 MindEase</div>
        <nav>
          <a href="dashboard.html"   class="${currentPage==='dashboard.html'  ?'active':''}" title="Dashboard">🏠 <span class="nav-text">Home</span></a>
          <a href="mood.html"        class="${currentPage==='mood.html'        ?'active':''}" title="Mood">😊 <span class="nav-text">Mood</span></a>
          <a href="journal.html"     class="${currentPage==='journal.html'     ?'active':''}" title="Journal">📔 <span class="nav-text">Journal</span></a>
          <a href="breathing.html"   class="${currentPage==='breathing.html'   ?'active':''}" title="Breathe">🌬️ <span class="nav-text">Breathe</span></a>
          <a href="affirmation.html" class="${currentPage==='affirmation.html' ?'active':''}" title="Affirmations">✨ <span class="nav-text">Affirm</span></a>
          <a href="help.html"        class="${currentPage==='help.html'        ?'active':''}" title="Help">📞 <span class="nav-text">Help</span></a>
          <a href="#" class="logout-btn" id="logoutBtn" title="Logout">🚪 <span class="nav-text">Logout</span></a>
        </nav>
      </nav>`;

    document.getElementById('navbar-placeholder').innerHTML = navHTML;

    // Logout button handler
    document.getElementById('logoutBtn').addEventListener('click', async (e) => {
      e.preventDefault();
      await fetch('/api/logout', { method: 'POST', credentials: 'include' });
      window.location.href = 'index.html';
    });

    return data; // Returns { loggedIn, name, userId }
  } catch (err) {
    console.error('Session check failed:', err);
    window.location.href = 'index.html';
    return null;
  }
}
