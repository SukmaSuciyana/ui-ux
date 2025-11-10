// ============================================
// Banking Sales Portal - Main JavaScript
// ============================================

// ============================================
// AUTH PAGES - Login & Register
// ============================================

// Toggle password visibility
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const button = input.nextElementSibling;
    const icon = button.querySelector('i');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// Password strength checker
if (document.getElementById('password')) {
    document.getElementById('password').addEventListener('input', function(e) {
        const password = e.target.value;
        const strengthBar = document.getElementById('passwordStrength');
        
        if (!strengthBar) return;
        
        let strength = 0;
        if (password.length >= 8) strength += 25;
        if (password.match(/[a-z]/)) strength += 25;
        if (password.match(/[A-Z]/)) strength += 25;
        if (password.match(/[0-9]/)) strength += 12.5;
        if (password.match(/[^a-zA-Z0-9]/)) strength += 12.5;
        
        let color = '#ef4444';
        if (strength > 50) color = '#f59e0b';
        if (strength >= 75) color = '#10b981';
        
        strengthBar.style.background = color;
        strengthBar.style.width = strength + '%';
        strengthBar.style.height = '4px';
        strengthBar.style.transition = 'all 0.3s';
    });
}

// Register Form Handler
if (document.getElementById('registerForm')) {
    document.getElementById('registerForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        
        if (password !== confirmPassword) {
            alert('Password dan konfirmasi password tidak cocok!');
            return;
        }
        
        if (password.length < 8) {
            alert('Password harus minimal 8 karakter!');
            return;
        }
        
        // Simulate registration
        const formData = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            department: document.getElementById('department').value,
            employeeId: document.getElementById('employeeId').value
        };
        
        console.log('Registration data:', formData);
        
        // Show success message
        alert('Registrasi berhasil! Silakan login.');
        
        // Redirect to login page
        window.location.href = 'login.html';
    });
}

// Login Form Handler
if (document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        // Simulate login
        console.log('Login attempt:', { email, password });
        
        // Show loading
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Memproses...';
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            // Redirect to dashboard
            window.location.href = 'dashboard.html';
        }, 1000);
    });
}

// ============================================
// DASHBOARD & MAIN APP
// ============================================

// Toggle Sidebar (Mobile)
function toggleSidebar() {
    const sidebar = document.querySelector('.sidebar');
    sidebar.classList.toggle('show');
}

// Toggle Notifications Dropdown
function toggleNotifications() {
    const dropdown = document.getElementById('notificationsDropdown');
    if (dropdown) {
        dropdown.classList.toggle('show');
    }
}

// Close dropdown when clicking outside
document.addEventListener('click', function(e) {
    const dropdown = document.getElementById('notificationsDropdown');
    const notifBtn = document.querySelector('.header-icon');
    
    if (dropdown && !dropdown.contains(e.target) && !notifBtn.contains(e.target)) {
        dropdown.classList.remove('show');
    }
});

// Logout Function
function logout() {
    if (confirm('Apakah Anda yakin ingin keluar?')) {
        // Clear session/local storage if needed
        localStorage.clear();
        sessionStorage.clear();
        
        // Redirect to login
        window.location.href = 'login.html';
    }
}

// ============================================
// LEADS PAGE
// ============================================

// Search Leads
function searchLeads() {
    const input = document.getElementById('searchInput');
    const filter = input.value.toLowerCase();
    const table = document.getElementById('leadsTable');
    const rows = table.getElementsByTagName('tr');
    
    for (let i = 1; i < rows.length; i++) {
        const nameCell = rows[i].getElementsByTagName('td')[1];
        if (nameCell) {
            const textValue = nameCell.textContent || nameCell.innerText;
            if (textValue.toLowerCase().indexOf(filter) > -1) {
                rows[i].style.display = '';
            } else {
                rows[i].style.display = 'none';
            }
        }
    }
    
    updateLeadCount();
}

// Filter Leads
function filterLeads() {
    const scoreFilter = document.getElementById('scoreFilter').value;
    const ageFilter = document.getElementById('ageFilter').value;
    const jobFilter = document.getElementById('jobFilter').value;
    const statusFilter = document.getElementById('statusFilter').value;
    
    const table = document.getElementById('leadsTable');
    const rows = table.getElementsByTagName('tr');
    
    for (let i = 1; i < rows.length; i++) {
        let showRow = true;
        const cells = rows[i].getElementsByTagName('td');
        
        // Score filter
        if (scoreFilter !== 'all' && cells[4]) {
            const scoreText = cells[4].querySelector('.score-text').textContent;
            const score = parseInt(scoreText);
            
            if (scoreFilter === 'high' && score <= 80) showRow = false;
            if (scoreFilter === 'medium' && (score < 60 || score > 80)) showRow = false;
            if (scoreFilter === 'low' && score >= 60) showRow = false;
        }
        
        // Age filter
        if (ageFilter !== 'all' && cells[2]) {
            const age = parseInt(cells[2].textContent);
            
            if (ageFilter === 'young' && age >= 30) showRow = false;
            if (ageFilter === 'middle' && (age < 30 || age > 50)) showRow = false;
            if (ageFilter === 'senior' && age <= 50) showRow = false;
        }
        
        // Job filter
        if (jobFilter !== 'all' && cells[3]) {
            const job = cells[3].textContent.toLowerCase();
            
            if (jobFilter === 'management' && !job.includes('manager') && !job.includes('director')) showRow = false;
            if (jobFilter === 'entrepreneur' && !job.includes('entrepreneur')) showRow = false;
            if (jobFilter === 'professional' && !job.includes('engineer') && !job.includes('analyst')) showRow = false;
        }
        
        // Status filter
        if (statusFilter !== 'all' && cells[6]) {
            const status = cells[6].textContent.toLowerCase();
            
            if (statusFilter === 'new' && !status.includes('baru')) showRow = false;
            if (statusFilter === 'contacted' && !status.includes('dihubungi')) showRow = false;
            if (statusFilter === 'follow-up' && !status.includes('follow up')) showRow = false;
            if (statusFilter === 'converted' && !status.includes('konversi')) showRow = false;
        }
        
        rows[i].style.display = showRow ? '' : 'none';
    }
    
    updateLeadCount();
}

// Sort Table
let sortDirection = {};

function sortTable(column) {
    const table = document.getElementById('leadsTable');
    const tbody = table.querySelector('tbody');
    const rows = Array.from(tbody.getElementsByTagName('tr'));
    
    const columnMap = {
        'name': 1,
        'age': 2,
        'job': 3,
        'score': 4
    };
    
    const columnIndex = columnMap[column];
    
    // Toggle sort direction
    if (!sortDirection[column]) {
        sortDirection[column] = 'asc';
    } else {
        sortDirection[column] = sortDirection[column] === 'asc' ? 'desc' : 'asc';
    }
    
    rows.sort((a, b) => {
        let aValue = a.getElementsByTagName('td')[columnIndex].textContent.trim();
        let bValue = b.getElementsByTagName('td')[columnIndex].textContent.trim();
        
        // Handle score column (extract percentage)
        if (column === 'score') {
            aValue = parseInt(a.getElementsByTagName('td')[columnIndex].querySelector('.score-text').textContent);
            bValue = parseInt(b.getElementsByTagName('td')[columnIndex].querySelector('.score-text').textContent);
        }
        
        // Handle age column
        if (column === 'age') {
            aValue = parseInt(aValue);
            bValue = parseInt(bValue);
        }
        
        if (sortDirection[column] === 'asc') {
            return aValue > bValue ? 1 : -1;
        } else {
            return aValue < bValue ? 1 : -1;
        }
    });
    
    // Re-append sorted rows
    rows.forEach(row => tbody.appendChild(row));
}

// Update Lead Count
function updateLeadCount() {
    const table = document.getElementById('leadsTable');
    const rows = table.getElementsByTagName('tr');
    let visibleCount = 0;
    
    for (let i = 1; i < rows.length; i++) {
        if (rows[i].style.display !== 'none') {
            visibleCount++;
        }
    }
    
    const totalLeads = document.getElementById('totalLeads');
    if (totalLeads) {
        totalLeads.textContent = visibleCount;
    }
}

// Toggle Select All
function toggleSelectAll() {
    const selectAll = document.getElementById('selectAll');
    const checkboxes = document.querySelectorAll('#leadsTableBody input[type="checkbox"]');
    
    checkboxes.forEach(checkbox => {
        checkbox.checked = selectAll.checked;
    });
}

// View Toggle
function setView(viewType) {
    const buttons = document.querySelectorAll('.view-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    
    event.target.closest('.view-btn').classList.add('active');
    
    // In a real app, this would switch between table and grid view
    console.log('View changed to:', viewType);
}

// Export Leads
function exportLeads() {
    alert('Fitur export akan mengunduh data lead dalam format CSV/Excel');
    console.log('Exporting leads...');
}

// Refresh Leads
function refreshLeads() {
    const btn = event.target.closest('.btn');
    const icon = btn.querySelector('i');
    
    icon.classList.add('fa-spin');
    
    setTimeout(() => {
        icon.classList.remove('fa-spin');
        alert('Data berhasil di-refresh!');
    }, 1000);
}

// Go to Detail Page
function goToDetail(leadId) {
    window.location.href = `detail.html?id=${leadId}`;
}

// Lead Actions
function callLead(leadId) {
    const leadName = typeof leadId === 'string' ? leadId : `Lead #${leadId}`;
    alert(`Menghubungi ${leadName}...\n\nDalam aplikasi nyata, ini akan membuka dialer atau softphone.`);
    console.log('Calling lead:', leadId);
}

function emailLead(leadId) {
    alert(`Mengirim email ke Lead #${leadId}...\n\nDalam aplikasi nyata, ini akan membuka form email.`);
    console.log('Emailing lead:', leadId);
}

function addNote(leadId) {
    const note = prompt('Tambahkan catatan untuk lead ini:');
    if (note) {
        alert(`Catatan berhasil ditambahkan: "${note}"`);
        console.log('Note added for lead', leadId, ':', note);
    }
}

// ============================================
// DETAIL PAGE
// ============================================

function makeCall() {
    alert('Memulai panggilan...\n\nDalam aplikasi nyata, ini akan terintegrasi dengan sistem telepon.');
}

function sendEmail() {
    alert('Membuka form email...\n\nDalam aplikasi nyata, ini akan membuka template email.');
}

function scheduleMeeting() {
    alert('Membuka kalender...\n\nDalam aplikasi nyata, ini akan membuka form penjadwalan meeting.');
}

function addNewNote() {
    const note = prompt('Tambahkan catatan baru:');
    if (note) {
        alert(`Catatan berhasil ditambahkan: "${note}"`);
        console.log('New note added:', note);
    }
}

function shareProfile() {
    alert('Membagikan profil...\n\nDalam aplikasi nyata, ini akan membuka opsi berbagi via email/chat.');
}

function showAllHistory() {
    alert('Menampilkan semua riwayat...\n\nDalam aplikasi nyata, ini akan membuka modal dengan riwayat lengkap.');
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Format Currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(amount);
}

// Format Date
function formatDate(date) {
    return new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    }).format(date);
}

// Get Score Color
function getScoreColor(score) {
    if (score >= 80) return '#10b981';
    if (score >= 60) return '#f59e0b';
    return '#ef4444';
}

// ============================================
// ANIMATIONS & EFFECTS
// ============================================

// Animate score circles on page load
document.addEventListener('DOMContentLoaded', function() {
    // Animate score bars
    const scoreFills = document.querySelectorAll('.score-fill');
    scoreFills.forEach(fill => {
        const width = fill.style.width;
        fill.style.width = '0';
        setTimeout(() => {
            fill.style.width = width;
        }, 100);
    });
    
    // Animate factor bars
    const factorFills = document.querySelectorAll('.factor-fill');
    factorFills.forEach((fill, index) => {
        const width = fill.style.width;
        fill.style.width = '0';
        setTimeout(() => {
            fill.style.width = width;
        }, 200 * (index + 1));
    });
    
    // Add smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});

// ============================================
// SAMPLE DATA (for demo purposes)
// ============================================

const sampleLeads = [
    {
        id: 1,
        name: 'Siti Nurhaliza',
        email: 'siti.n@email.com',
        age: 45,
        job: 'Marketing Manager',
        score: 92,
        status: 'new',
        lastContact: null
    },
    {
        id: 2,
        name: 'Bambang Wijaya',
        email: 'bambang.w@email.com',
        age: 52,
        job: 'Entrepreneur',
        score: 89,
        status: 'contacted',
        lastContact: '2 hari lalu'
    },
    {
        id: 3,
        name: 'Dewi Lestari',
        email: 'dewi.l@email.com',
        age: 48,
        job: 'Director',
        score: 87,
        status: 'follow-up',
        lastContact: '1 hari lalu'
    }
    // Add more sample data as needed
];

// ============================================
// NOTIFICATIONS
// ============================================

function showNotification(message, type = 'info') {
    // In a real app, this would show a toast notification
    console.log(`[${type.toUpperCase()}] ${message}`);
}

// ============================================
// CONSOLE WELCOME MESSAGE
// ============================================

console.log('%c Banking Sales Portal ', 'background: #2563eb; color: white; font-size: 20px; padding: 10px;');
console.log('%c Predictive Lead Scoring System ', 'font-size: 14px; color: #2563eb;');
console.log('Version 1.0.0');
console.log('Developed for optimizing deposit sales through ML-based lead scoring');
