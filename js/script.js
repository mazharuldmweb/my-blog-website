// Reading progress bar
window.addEventListener('scroll', () => {
    const doc = document.documentElement;
    const scrolled = doc.scrollTop / (doc.scrollHeight - doc.clientHeight) * 100;
    document.getElementById('progress').style.width = scrolled + '%';
    document.getElementById('backTop').classList.toggle('show', doc.scrollTop > 400);
});

// Back to top
document.getElementById('backTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Search filter
document.getElementById('searchInput').addEventListener('input', function () {
    const q = this.value.toLowerCase();
    document.querySelectorAll('#blogContainer .card').forEach(card => {
        card.style.display = card.textContent.toLowerCase().includes(q) ? '' : 'none';
    });
});

// Theme toggle (simple light version)
let dark = true;
document.getElementById('themeBtn').addEventListener('click', function () {
    dark = !dark;
    document.documentElement.style.setProperty('--bg', dark ? '#0f1117' : '#f8f9ff');
    document.documentElement.style.setProperty('--surface', dark ? '#1a1d27' : '#eef0ff');
    document.documentElement.style.setProperty('--card', dark ? '#21243a' : '#fff');
    document.documentElement.style.setProperty('--text', dark ? '#e8e9f3' : '#111827');
    document.documentElement.style.setProperty('--muted', dark ? '#8b8fa8' : '#6b7280');
    document.documentElement.style.setProperty('--border', dark ? '#2e3150' : '#d1d5db');
    document.documentElement.style.setProperty('--tag-bg', dark ? '#2a2d45' : '#e0e7ff');
    this.textContent = dark ? '🌙 Dark' : '☀️ Light';
});

// Card hover lift (smooth)
document.querySelectorAll('.cat-card').forEach(card => {
    card.addEventListener('click', function () {
        this.style.background = 'rgba(124,106,247,.2)';
        setTimeout(() => this.style.background = '', 300);
    });
});