// Navigation scroll effect
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle
const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.querySelector('.nav-menu');
mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    const icon = mobileToggle.querySelector('i');
    if (navMenu.classList.contains('active')) {
        icon.className = 'fas fa-times';
    } else {
        icon.className = 'fas fa-bars';
    }
});

// Close mobile menu on link click
navMenu.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileToggle.querySelector('i').className = 'fas fa-bars';
    });
});

// Active nav link on scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        const link = document.querySelector(`.nav-link[href="#${id}"]`);
        if (link) {
            if (scrollY >= top && scrollY < top + height) {
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        }
    });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 72;
            const position = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top: position, behavior: 'smooth' });
        }
    });
});

// Contact form
const contactForm = document.getElementById('contactForm');
const toast = document.getElementById('toast');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Show toast
    toast.classList.add('show');
    
    // Reset form
    contactForm.reset();
    
    // Hide toast after 3s
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Add animation to cards
document.querySelectorAll('.about-card, .product-card, .timeline-item, .network-card, .contact-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Counter animation for stats
function animateCounters() {
    document.querySelectorAll('.stat-number').forEach(stat => {
        const text = stat.textContent;
        const match = text.match(/(\d+)/);
        if (match) {
            const target = parseInt(match[1]);
            const suffix = text.replace(match[1], '');
            let current = 0;
            const increment = target / 40;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                stat.textContent = Math.floor(current) + suffix;
            }, 40);
        }
    });
}

// Trigger counter when hero is visible
const heroObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            animateCounters();
            heroObserver.disconnect();
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) heroObserver.observe(heroStats);

// Language toggle placeholder
const langToggle = document.getElementById('langToggle');
let isEN = false;

const translations = {
    // Navigation
    '首页': 'Home',
    '关于我们': 'About Us',
    '产品展示': 'Products',
    '业务经验': 'Experience',
    '业务网络': 'Network',
    '联系我们': 'Contact',
    
    // Hero
    '专业的风扇制造 · 20+年行业经验': 'Professional Fan Manufacturing · 20+ Years',
    '为全球提供': 'Providing',
    '高品质风扇解决方案': 'Premium Fan Solutions Globally',
    'BINGO(HK) INDUSTRIAL GROUP LIMITED 专注于电风扇、风扇电机及配件的研发与制造，\n依托香港国际贸易枢纽与中国制造基地，服务全球客户。': 'BINGO(HK) INDUSTRIAL GROUP LIMITED specializes in R&D and manufacturing of electric fans, fan motors and parts, serving global clients with HK trade hub and China manufacturing base.',
    '查看产品': 'View Products',
    '联系我们': 'Contact Us',
    '年行业经验': 'Years Experience',
    '出口国家': 'Export Countries',
    '合作客户': 'Partners',
    
    // About
    '公司概况': 'Company Overview',
    'BINGO(HK) INDUSTRIAL GROUP LIMITED 是一家专注于通风设备领域的综合性企业，集研发、制造、贸易于一体。': 'BINGO(HK) INDUSTRIAL GROUP LIMITED is a comprehensive enterprise focusing on ventilation equipment, integrating R&D, manufacturing and trade.',
    '制造实力': 'Manufacturing',
    '拥有现代化生产基地，配备先进生产设备，年产风扇及电机超过500万台，产品畅销全球50多个国家和地区。': 'Equipped with modern production facilities and advanced equipment, producing over 5 million fans and motors annually, sold in 50+ countries.',
    '经营理念': 'Philosophy',
    '坚持"质量第一、客户至上"的原则，为客户提供高性价比的产品和专业的服务支持。': 'Committed to "Quality First, Customer First", providing cost-effective products and professional services.',
    
    // Products
    '核心产品': 'Core Product',
    '核心部件': 'Core Component',
    '配件供应': 'Parts Supply',
    '家用落地扇、台扇、壁扇': 'Pedestal, desk & wall fans',
    '工业用大风量风扇': 'Industrial high-volume fans',
    '无叶风扇、USB风扇': 'Bladeless & USB fans',
    '可定制OEM/ODM': 'OEM/ODM available',
    'AC交流电机系列': 'AC motor series',
    'DC无刷直流电机': 'DC brushless motors',
    '铜线/铝线可选': 'Copper/Aluminum wire options',
    '高效节能设计': 'Energy efficient design',
    '扇叶、网罩、底座': 'Blades, guards, bases',
    '控制开关、调速器': 'Switches & speed controllers',
    '电源线、插头配件': 'Power cords & plugs',
    '全套组装配件包': 'Full assembly kits',
    '咨询详情': 'Learn More',
    
    // Experience
    '全球出口经验': 'Global Export',
    '产品出口至欧美、东南亚、中东、非洲等50多个国家和地区，熟悉各国进口标准与认证要求（CE、CB、SASO、SONCAP等）。': 'Exporting to 50+ countries across Europe, Americas, Southeast Asia, Middle East & Africa. Familiar with international standards (CE, CB, SASO, SONCAP etc.).',
    '供应链整合': 'Supply Chain',
    '拥有完整的供应链体系，从原材料采购到成品出口一站式服务，可提供FOB、CIF、DDP等多种贸易条款。': 'Complete supply chain from raw materials to finished exports. Supporting FOB, CIF, DDP and more trade terms.',
    '大客户合作': 'Key Accounts',
    '与多家国际知名连锁超市、品牌商建立长期合作关系，年出口量超过500万台。': 'Long-term partnerships with international supermarkets and brands. Annual export exceeding 5 million units.',
    '产品开发能力': 'R&D Capability',
    '专业研发团队，每年推出数十款新产品，可根据客户需求定制开发，提供从设计到量产的全流程支持。': 'Professional R&D team launching dozens of new products annually. Custom development from design to mass production.',
    
    // Network
    '国际贸易与采购中心': 'International trade & procurement hub',
    '进出口报关与单证服务': 'Import/export customs & documentation',
    '外汇结算与金融服务': 'Forex settlement & financial services',
    '国际物流与仓储管理': 'Global logistics & warehousing',
    '海外客户关系维护': 'Overseas client relations',
    '现代化制造基地': 'Modern manufacturing base',
    '模具开发与生产加工': 'Mold development & processing',
    '原材料采购与质检': 'Raw material sourcing & QC',
    '成品组装与包装': 'Assembly & packaging',
    '品质管控与测试认证': 'Quality control & certification',
    '双地协同优势': 'Dual-Location Synergy',
    '响应快速': 'Fast Response',
    '成本优势': 'Cost Effective',
    '品质保证': 'Quality Assured',
    '交货灵活': 'Flexible Delivery',
    
    // Contact
    '电子邮箱': 'Email',
    '联系电话': 'Phone',
    '公司名称': 'Company',
    '关注我们': 'Follow Us',
    '发送询盘': 'Send Inquiry',
    '您的姓名 *': 'Your Name *',
    '请输入姓名': 'Enter your name',
    '公司名称': 'Company Name',
    '请输入公司名称': 'Enter company name',
    '电子邮箱 *': 'Email *',
    '请输入邮箱': 'Enter your email',
    '联系电话': 'Phone',
    '请输入电话': 'Enter your phone',
    '感兴趣的产品': 'Product Interest',
    '请选择产品类型': 'Select product type',
    '其他 / Other': 'Other',
    '询盘详情 *': 'Inquiry Details *',
    '请描述您的需求，包括数量、规格要求等...': 'Describe your needs including quantity, specifications...',
    '提交询盘': 'Submit Inquiry'
};

function translatePage() {
    document.querySelectorAll('.nav-link, .hero-badge, .hero-title, .hero-desc, .btn, .stat-label, .section-tag, .section-title, .section-desc, .about-card h3, .about-card p, .product-category, .product-content h3, .product-features li, .product-link, .timeline-content h3, .timeline-content p, .network-features li span, .network-advantage h3, .advantage-item span, .contact-detail h4, .contact-social p, .contact-form h3, .form-group label, .footer-links a').forEach(el => {
        const text = el.textContent.trim();
        if (translations[text]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = translations[text];
            } else {
                el.innerHTML = el.innerHTML.replace(text, translations[text]);
            }
        }
    });
}

langToggle.addEventListener('click', () => {
    isEN = !isEN;
    if (isEN) {
        langToggle.innerHTML = '<i class="fas fa-globe"></i> 中文';
        document.documentElement.lang = 'en';
        translatePage();
    } else {
        window.location.reload();
    }
});
