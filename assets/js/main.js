// Default data fallback if localStorage is empty
const defaultData = {
    siteTitle: 'FISIP UNIGO',
    logoImg: 'https://via.placeholder.com/50x50',
    heroTitle: 'Selamat Datang di FISIP Universitas Gorontalo',
    heroSubtitle: 'Fakultas Ilmu Sosial dan Ilmu Politik yang Harmonis, Energik, Berdaya Saing, Agamis, Dan Tentram',
    heroBg: 'https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1920&q=80',
    tentangText: '<p>Fakultas Ilmu Sosial dan Ilmu Politik (FISIP) Universitas Gorontalo hadir sebagai pusat pengembangan ilmu pengetahuan, penelitian, dan pengabdian masyarakat di bidang ilmu sosial, politik, pemerintahan, serta dinamika pembangunan masyarakat.</p><p>Sejak berdirinya, FISIP Universitas Gorontalo berkomitmen melahirkan lulusan yang tidak hanya unggul secara akademik, tetapi juga memiliki kepekaan sosial, kemampuan analitis, dan integritas moral yang tinggi. Dengan dukungan tenaga pendidik profesional dan kurikulum berbasis kebutuhan masyarakat serta perkembangan zaman, FISIP terus berupaya menjawab tantangan lokal, nasional, maupun global.</p>',
    tentangImg: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80',
    visiText: 'Menjadi Fakultas Ilmu Sosial Dan Ilmu Politik yang Harmonis, Energik, Berdaya Saing, Agamis, Dan Tentram (Hebat) menuju Fakultas yang unggul di tahun 2030',
    pmbTitle: 'Menerima Pendaftaran Mahasiswa Baru Tahun Akademik 2024 / 2025'
};

// Initialize data from localStorage or default
function initData() {
    if (!localStorage.getItem('fisipData')) {
        localStorage.setItem('fisipData', JSON.stringify(defaultData));
    }
}

// Load and display data on the main page
function loadDataToPage() {
    const data = JSON.parse(localStorage.getItem('fisipData'));
    
    if (data) {
        // Navbar
        if (document.getElementById('site-title')) document.getElementById('site-title').textContent = data.siteTitle;
        if (document.getElementById('logo-img')) document.getElementById('logo-img').src = data.logoImg;
        
        // Hero
        if (document.getElementById('hero-title')) document.getElementById('hero-title').textContent = data.heroTitle;
        if (document.getElementById('hero-subtitle')) document.getElementById('hero-subtitle').textContent = data.heroSubtitle;
        
        const heroSection = document.getElementById('home');
        if (heroSection && data.heroBg) {
            heroSection.style.backgroundImage = `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url('${data.heroBg}')`;
        }
        
        // Tentang
        if (document.getElementById('tentang-text')) document.getElementById('tentang-text').innerHTML = data.tentangText;
        if (document.getElementById('tentang-img')) document.getElementById('tentang-img').src = data.tentangImg;
        
        // Visi
        if (document.getElementById('visi-text')) document.getElementById('visi-text').textContent = data.visiText;
        
        // PMB
        if (document.getElementById('pmb-title')) document.getElementById('pmb-title').textContent = data.pmbTitle;
    }
}

// Run when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    initData();
    loadDataToPage();

    // Mobile Menu Toggle
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');
    
    if (mobileMenu && navLinks) {
        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }
});