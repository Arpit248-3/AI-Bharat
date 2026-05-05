// ===== CORE APP ROUTER =====
const App = {
    currentPage: 'dashboard',
    init() {
        this.bindNav();
        this.bindSidebar();
        this.bindModal();
        this.navigate('dashboard');
    },
    bindNav() {
        document.querySelectorAll('.nav-item').forEach(item => {
            item.addEventListener('click', e => {
                e.preventDefault();
                this.navigate(item.dataset.page);
            });
        });
    },
    bindSidebar() {
        const toggle = document.getElementById('sidebar-toggle');
        const sidebar = document.getElementById('sidebar');
        toggle.addEventListener('click', () => sidebar.classList.toggle('open'));
        document.getElementById('page-content').addEventListener('click', () => sidebar.classList.remove('open'));
    },
    bindModal() {
        document.getElementById('modal-close').addEventListener('click', () => this.closeModal());
        document.getElementById('modal-overlay').addEventListener('click', e => {
            if (e.target === e.currentTarget) this.closeModal();
        });
    },
    navigate(page) {
        this.currentPage = page;
        document.querySelectorAll('.nav-item').forEach(n => n.classList.toggle('active', n.dataset.page === page));
        const titles = {
            'dashboard':'Actionable Insights','data-explorer':'Data Explorer','trend-analysis':'Trend Analysis',
            'alerts':'Alerts Management','reports':'Reports','notifications':'Notifications',
            'user-management':'User Management','projects':'Projects','settings':'Settings'
        };
        document.getElementById('page-title').textContent = titles[page] || page;
        const content = document.getElementById('page-content');
        content.innerHTML = '';
        const div = document.createElement('div');
        div.className = 'fade-in';
        div.innerHTML = Pages[page] ? Pages[page]() : '<div class="empty-state"><span class="material-icons-outlined">construction</span><p>Page coming soon</p></div>';
        content.appendChild(div);
        content.scrollTop = 0;
        if (Pages[page + 'Init']) Pages[page + 'Init']();
    },
    openModal(title, body, footer) {
        document.getElementById('modal-title').textContent = title;
        document.getElementById('modal-body').innerHTML = body;
        document.getElementById('modal-footer').innerHTML = footer || '';
        document.getElementById('modal-overlay').classList.add('show');
    },
    closeModal() {
        document.getElementById('modal-overlay').classList.remove('show');
    }
};

// ===== PAGE TEMPLATES =====
const Pages = {};
