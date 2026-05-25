// Handle Sidebar Navigation
document.querySelectorAll('.sidebar-menu a[data-target]').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Remove active class from all links
        document.querySelectorAll('.sidebar-menu a').forEach(l => l.classList.remove('active'));
        // Add active class to clicked link
        this.classList.add('active');
        
        // Hide all sections
        document.querySelectorAll('.content-section').forEach(sec => sec.classList.remove('active'));
        
        // Show target section
        const targetId = this.getAttribute('data-target');
        document.getElementById(targetId).classList.add('active');
        
        // Update page title
        document.getElementById('page-title').textContent = this.textContent.trim();
    });
});

// Load data into forms
function loadDataToForms() {
    const data = JSON.parse(localStorage.getItem('fisipData'));
    if (data) {
        // Umum
        document.getElementById('input-site-title').value = data.siteTitle || '';
        document.getElementById('input-logo-img').value = data.logoImg || '';
        
        // Hero
        document.getElementById('input-hero-title').value = data.heroTitle || '';
        document.getElementById('input-hero-subtitle').value = data.heroSubtitle || '';
        document.getElementById('input-hero-bg').value = data.heroBg || '';
        
        // Tentang
        document.getElementById('input-tentang-text').value = data.tentangText || '';
        document.getElementById('input-tentang-img').value = data.tentangImg || '';
        
        // Visi Misi & PMB
        document.getElementById('input-visi-text').value = data.visiText || '';
        document.getElementById('input-pmb-title').value = data.pmbTitle || '';
    }
}

// Save data to localStorage
function saveData(key, value) {
    let data = JSON.parse(localStorage.getItem('fisipData')) || {};
    data[key] = value;
    localStorage.setItem('fisipData', JSON.stringify(data));
}

// Show Toast
function showToast() {
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Form Submit Handlers
document.getElementById('form-umum').addEventListener('submit', function(e) {
    e.preventDefault();
    saveData('siteTitle', document.getElementById('input-site-title').value);
    saveData('logoImg', document.getElementById('input-logo-img').value);
    showToast();
});

document.getElementById('form-hero').addEventListener('submit', function(e) {
    e.preventDefault();
    saveData('heroTitle', document.getElementById('input-hero-title').value);
    saveData('heroSubtitle', document.getElementById('input-hero-subtitle').value);
    saveData('heroBg', document.getElementById('input-hero-bg').value);
    showToast();
});

document.getElementById('form-tentang').addEventListener('submit', function(e) {
    e.preventDefault();
    saveData('tentangText', document.getElementById('input-tentang-text').value);
    saveData('tentangImg', document.getElementById('input-tentang-img').value);
    showToast();
});

document.getElementById('form-visi').addEventListener('submit', function(e) {
    e.preventDefault();
    saveData('visiText', document.getElementById('input-visi-text').value);
    saveData('pmbTitle', document.getElementById('input-pmb-title').value);
    showToast();
});

// Run when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Check if data exists, if not, wait for main.js or init here
    if (!localStorage.getItem('fisipData')) {
        // Just reload page to let user know they should visit index.html first or we init
        const defaultData = {
            siteTitle: 'FISIP UNIGO',
            logoImg: 'https://via.placeholder.com/50x50',
            heroTitle: 'Selamat Datang di FISIP Universitas Gorontalo',
            heroSubtitle: 'Fakultas Ilmu Sosial dan Ilmu Politik yang Harmonis, Energik, Berdaya Saing, Agamis, Dan Tentram',
            heroBg: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1920&q=80',
            tentangText: '<p>Fakultas Ilmu Sosial dan Ilmu Politik (FISIP) Universitas Gorontalo hadir sebagai pusat pengembangan ilmu pengetahuan, penelitian, dan pengabdian masyarakat di bidang ilmu sosial, politik, pemerintahan, serta dinamika pembangunan masyarakat.</p><p>Sejak berdirinya, FISIP Universitas Gorontalo berkomitmen melahirkan lulusan yang tidak hanya unggul secara akademik, tetapi juga memiliki kepekaan sosial, kemampuan analitis, dan integritas moral yang tinggi.</p>',
            tentangImg: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80',
            visiText: 'Menjadi Fakultas Ilmu Sosial Dan Ilmu Politik yang Harmonis, Energik, Berdaya Saing, Agamis, Dan Tentram (Hebat) menuju Fakultas yang unggul di tahun 2030',
            pmbTitle: 'Menerima Pendaftaran Mahasiswa Baru Tahun Akademik 2024 / 2025'
        };
        localStorage.setItem('fisipData', JSON.stringify(defaultData));
    }
    loadDataToForms();
});