// Data Storage
let currentUser = null;
let allFeedback = JSON.parse(localStorage.getItem('allFeedback')) || [];
let users = JSON.parse(localStorage.getItem('users')) || [
    { id: 'ADMIN001', role: 'admin', name: 'Admin User', status: 'active', password: 'admin123' },
    { id: 'STF001', role: 'staff', name: 'Staff Member', status: 'active', password: 'staff123' },
    { id: 'STU001', role: 'student', name: 'Student One', status: 'active', password: 'student123' },
];

// Login Form Handler
document.getElementById('loginForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const role = document.getElementById('userRole').value;
    const userId = document.getElementById('userId').value;
    const password = document.getElementById('password').value;

    if (!role || !userId || !password) {
        alert('All fields are required!');
        return;
    }

    // Admin role requires specific password
    if (role === 'admin' && password !== 'admin123') {
        alert('❌ Invalid password for Admin!\nCorrect password: admin123');
        return;
    }

    currentUser = {
        id: userId,
        role: role,
        name: `${role.charAt(0).toUpperCase() + role.slice(1)} ${userId}`
    };

    // Save to session
    sessionStorage.setItem('currentUser', JSON.stringify(currentUser));

    // Switch to appropriate dashboard
    showPage(role + 'Page');
    loadDashboard(role);

    // Reset form
    this.reset();
});

// Logout Function
function logout() {
    currentUser = null;
    sessionStorage.removeItem('currentUser');
    showPage('loginPage');
    document.getElementById('loginForm').reset();
}

// Show/Hide Pages
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
}

// Switch Tab
function switchTab(tabId) {
    const currentRole = currentUser.role;
    const tabArea = document.querySelector('.content');
    
    // Hide all tabs
    tabArea.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });

    // Show selected tab
    document.getElementById(tabId).classList.add('active');

    // Update nav buttons
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');

    // Load data
    if (tabId === 'viewFeedback') {
        loadStudentFeedback();
    } else if (tabId === 'submitStaffFeedback') {
        // Staff feedback form - nothing to load
    } else if (tabId === 'staffFeedback') {
        loadStaffFeedback();
    } else if (tabId === 'staffStats') {
        loadStaffStats();
    } else if (tabId === 'allFeedback') {
        loadAdminFeedback();
    } else if (tabId === 'adminStats') {
        loadAdminStats();
    } else if (tabId === 'manageUsers') {
        loadManageUsers();
    }
}

// Load Dashboard
function loadDashboard(role) {
    if (role === 'student') {
        document.getElementById('studentName').textContent = `👋 Welcome, ${currentUser.name}`;
        setupStudentDashboard();
    } else if (role === 'staff') {
        document.getElementById('staffName').textContent = `👋 Welcome, ${currentUser.name}`;
        setupStaffDashboard();
        loadStaffFeedback();
        loadStaffStats();
    } else if (role === 'admin') {
        document.getElementById('adminName').textContent = `👋 Welcome, ${currentUser.name}`;
        loadAdminFeedback();
        loadAdminStats();
        loadManageUsers();
    }
}

// STUDENT FUNCTIONS
function setupStudentDashboard() {
    document.getElementById('feedbackForm').addEventListener('submit', function(e) {
        e.preventDefault();

        const feedback = {
            id: Date.now(),
            userId: currentUser.id,
            userName: currentUser.name,
            subject: document.getElementById('subject').value,
            category: document.getElementById('category').value,
            rating: document.getElementById('rating').value,
            message: document.getElementById('message').value,
            date: new Date().toLocaleString(),
            status: 'pending'
        };

        allFeedback.push(feedback);
        localStorage.setItem('allFeedback', JSON.stringify(allFeedback));

        alert('Feedback submitted successfully!');
        this.reset();

        // Clear previous submissions display
        loadStudentFeedback();
    });
}

// STAFF FUNCTIONS
function setupStaffDashboard() {
    const form = document.getElementById('staffFeedbackForm');
    if (!form) return;

    form.addEventListener('submit', function(e) {
        e.preventDefault();

        const feedback = {
            id: Date.now(),
            userId: currentUser.id,
            userName: currentUser.name,
            subject: document.getElementById('staffSubject').value,
            category: document.getElementById('staffCategory').value,
            rating: document.getElementById('staffRating').value,
            message: document.getElementById('staffMessage').value,
            date: new Date().toLocaleString(),
            status: 'pending',
            type: 'staff'
        };

        allFeedback.push(feedback);
        localStorage.setItem('allFeedback', JSON.stringify(allFeedback));

        alert('✅ Feedback submitted successfully!');
        this.reset();
    });
}

function loadStudentFeedback() {
    const userFeedback = allFeedback.filter(f => f.userId === currentUser.id);
    const container = document.getElementById('feedbackList');

    if (userFeedback.length === 0) {
        container.innerHTML = '<p style="color: #999;">No feedback submitted yet.</p>';
        return;
    }

    container.innerHTML = userFeedback.map(fb => `
        <div class="feedback-card">
            <h4>${fb.subject}</h4>
            <p>${fb.message}</p>
            <div class="feedback-meta">
                <span>Category: <strong>${fb.category}</strong></span>
                <span>Rating: <span class="rating-badge">${fb.rating}/5</span></span>
                <span>Status: <strong>${fb.status}</strong></span>
                <span>Date: ${fb.date}</span>
            </div>
        </div>
    `).join('');
}

// STAFF FUNCTIONS
function loadStaffFeedback() {
    const container = document.getElementById('staffFeedbackList');

    if (allFeedback.length === 0) {
        container.innerHTML = '<p style="color: #999;">No feedback to review.</p>';
        return;
    }

    container.innerHTML = allFeedback.map(fb => `
        <div class="feedback-card">
            <h4>${fb.subject}</h4>
            <p>${fb.message}</p>
            <div class="feedback-meta">
                <span>Student: <strong>${fb.userName}</strong></span>
                <span>Category: <strong>${fb.category}</strong></span>
                <span>Rating: <span class="rating-badge">${fb.rating}/5</span></span>
                <span>Date: ${fb.date}</span>
            </div>
        </div>
    `).join('');
}

function loadStaffStats() {
    const container = document.getElementById('statsContainer');
    const avgRating = (allFeedback.reduce((sum, f) => sum + parseInt(f.rating), 0) / allFeedback.length || 0).toFixed(1);
    const categoryCounts = {};

    allFeedback.forEach(fb => {
        categoryCounts[fb.category] = (categoryCounts[fb.category] || 0) + 1;
    });

    container.innerHTML = `
        <div class="stat-card">
            <h4>Total Feedback</h4>
            <div class="stat-value">${allFeedback.length}</div>
        </div>
        <div class="stat-card">
            <h4>Average Rating</h4>
            <div class="stat-value">${avgRating}</div>
        </div>
        <div class="stat-card">
            <h4>Academic Feedback</h4>
            <div class="stat-value">${categoryCounts['academic'] || 0}</div>
        </div>
        <div class="stat-card">
            <h4>Infrastructure Feedback</h4>
            <div class="stat-value">${categoryCounts['infrastructure'] || 0}</div>
        </div>
    `;
}

// ADMIN FUNCTIONS
function loadAdminFeedback() {
    const container = document.getElementById('adminFeedbackList');

    if (allFeedback.length === 0) {
        container.innerHTML = '<p style="color: #999; text-align: center; padding: 40px;">No feedback in the system.</p>';
        return;
    }

    let filteredFeedback = allFeedback;

    // Apply filters
    const searchTerm = document.getElementById('searchFeedback')?.value.toLowerCase() || '';
    const filterCategory = document.getElementById('filterCategory')?.value || '';
    const filterStatus = document.getElementById('filterStatus')?.value || '';

    if (searchTerm) {
        filteredFeedback = filteredFeedback.filter(fb => 
            fb.subject.toLowerCase().includes(searchTerm) ||
            fb.message.toLowerCase().includes(searchTerm) ||
            fb.userName.toLowerCase().includes(searchTerm)
        );
    }

    if (filterCategory) {
        filteredFeedback = filteredFeedback.filter(fb => fb.category === filterCategory);
    }

    if (filterStatus) {
        filteredFeedback = filteredFeedback.filter(fb => fb.status === filterStatus);
    }

    if (filteredFeedback.length === 0) {
        container.innerHTML = '<p style="color: #999; text-align: center; padding: 40px;">No feedback matches your filters.</p>';
        return;
    }

    container.innerHTML = filteredFeedback.map(fb => `
        <div class="feedback-card">
            <div class="feedback-header">
                <div>
                    <h4>${fb.subject}</h4>
                    <p style="font-size: 13px; color: #999; margin-top: 5px;">From: <strong>${fb.userName}</strong></p>
                </div>
                <button class="btn-delete" onclick="deleteFeedbackAdmin('${fb.id}')">🗑️ Delete</button>
            </div>
            <p>${fb.message}</p>
            <div class="feedback-meta">
                <span>📚 Category: <strong>${fb.category}</strong></span>
                <span>⭐ Rating: <span class="rating-badge">${fb.rating}/5</span></span>
                <span>📅 Date: ${fb.date}</span>
            </div>
            <div class="feedback-actions">
                <select onchange="updateAdminFeedbackStatus('${fb.id}', this.value)">
                    <option value="pending" ${fb.status === 'pending' ? 'selected' : ''}>⏳ Pending</option>
                    <option value="reviewed" ${fb.status === 'reviewed' ? 'selected' : ''}>👁️ Reviewed</option>
                    <option value="resolved" ${fb.status === 'resolved' ? 'selected' : ''}>✅ Resolved</option>
                </select>
            </div>
        </div>
    `).join('');
}

function deleteFeedbackAdmin(id) {
    if (confirm('Are you sure you want to delete this feedback?')) {
        allFeedback = allFeedback.filter(f => f.id !== id);
        localStorage.setItem('allFeedback', JSON.stringify(allFeedback));
        loadAdminFeedback();
        alert('Feedback deleted successfully!');
    }
}

function updateAdminFeedbackStatus(id, newStatus) {
    const feedback = allFeedback.find(f => f.id === id);
    if (feedback) {
        feedback.status = newStatus;
        localStorage.setItem('allFeedback', JSON.stringify(allFeedback));
        loadAdminFeedback();
    }
}

function loadAdminStats() {
    const container = document.getElementById('adminStatsContainer');
    const analyticsContainer = document.getElementById('analyticsSection');
    
    const avgRating = (allFeedback.reduce((sum, f) => sum + parseInt(f.rating), 0) / allFeedback.length || 0).toFixed(1);
    
    const statusCounts = {
        pending: allFeedback.filter(f => f.status === 'pending').length,
        reviewed: allFeedback.filter(f => f.status === 'reviewed').length,
        resolved: allFeedback.filter(f => f.status === 'resolved').length,
    };

    const categoryCounts = {};
    allFeedback.forEach(fb => {
        categoryCounts[fb.category] = (categoryCounts[fb.category] || 0) + 1;
    });

    // Main stats
    container.innerHTML = `
        <div class="stat-card">
            <h4>📋 Total Feedback</h4>
            <div class="stat-value">${allFeedback.length}</div>
        </div>
        <div class="stat-card">
            <h4>⭐ Average Rating</h4>
            <div class="stat-value">${avgRating}</div>
        </div>
        <div class="stat-card">
            <h4>👥 Total Users</h4>
            <div class="stat-value">${users.length}</div>
        </div>
        <div class="stat-card">
            <h4>✅ Active Users</h4>
            <div class="stat-value">${users.filter(u => u.status === 'active').length}</div>
        </div>
    `;

    // Advanced analytics
    const ratingCounts = [0, 0, 0, 0, 0];
    allFeedback.forEach(fb => {
        ratingCounts[parseInt(fb.rating) - 1]++;
    });

    analyticsContainer.innerHTML = `
        <div class="analytics-row">
            <div class="analytics-card">
                <h4>⭐ Rating Distribution</h4>
                <div class="rating-distribution">
                    ${ratingCounts.map((count, idx) => `
                        <div class="rating-bar" style="height: ${Math.max(count * 20, 20)}px;" title="${count} feedback">
                            <span>${count}</span>
                            <label>${idx + 1}★</label>
                        </div>
                    `).join('')}
                </div>
            </div>
            <div class="analytics-card">
                <h4>📚 Category Breakdown</h4>
                <div class="category-breakdown">
                    ${Object.entries(categoryCounts).map(([cat, count]) => `
                        <div class="category-item">
                            <span class="category-item-name">${cat.charAt(0).toUpperCase() + cat.slice(1)}</span>
                            <span class="category-item-count">${count}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
        <div class="analytics-row">
            <div class="analytics-card">
                <h4>📊 Status Overview</h4>
                <div class="status-breakdown">
                    <div class="status-item status-pending">
                        <div>⏳ Pending</div>
                        <div>${statusCounts.pending}</div>
                    </div>
                    <div class="status-item status-reviewed">
                        <div>👁️ Reviewed</div>
                        <div>${statusCounts.reviewed}</div>
                    </div>
                    <div class="status-item status-resolved">
                        <div>✅ Resolved</div>
                        <div>${statusCounts.resolved}</div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function loadManageUsers() {
    const tbody = document.getElementById('usersTableBody');

    tbody.innerHTML = users.map(user => `
        <tr>
            <td>${user.id}</td>
            <td><strong>${user.role.charAt(0).toUpperCase() + user.role.slice(1)}</strong></td>
            <td>
                <span class="status-badge status-${user.status === 'active' ? 'active' : 'inactive'}">
                    ${user.status === 'active' ? 'Active' : 'Inactive'}
                </span>
            </td>
            <td>
                <button class="action-btn" onclick="toggleUserStatus('${user.id}')">
                    ${user.status === 'active' ? 'Deactivate' : 'Activate'}
                </button>
            </td>
        </tr>
    `).join('');
}

function toggleUserStatus(userId) {
    const user = users.find(u => u.id === userId);
    if (user) {
        user.status = user.status === 'active' ? 'inactive' : 'active';
        localStorage.setItem('users', JSON.stringify(users));
        loadManageUsers();
    }
}

// Initialize on page load
window.addEventListener('DOMContentLoaded', function() {
    const savedUser = sessionStorage.getItem('currentUser');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
        showPage(currentUser.role + 'Page');
        loadDashboard(currentUser.role);
    } else {
        showPage('loginPage');
    }

    // Add event listeners for filters
    const searchFeedback = document.getElementById('searchFeedback');
    const filterCategory = document.getElementById('filterCategory');
    const filterStatus = document.getElementById('filterStatus');

    if (searchFeedback) searchFeedback.addEventListener('input', loadAdminFeedback);
    if (filterCategory) filterCategory.addEventListener('change', loadAdminFeedback);
    if (filterStatus) filterStatus.addEventListener('change', loadAdminFeedback);
});

// Export feedback as CSV
function exportFeedbackCSV() {
    if (allFeedback.length === 0) {
        alert('No feedback to export!');
        return;
    }

    let csv = 'Subject,Student,Category,Rating,Message,Status,Date\n';
    
    allFeedback.forEach(fb => {
        const message = `"${fb.message.replace(/"/g, '""')}"`;
        csv += `"${fb.subject}","${fb.userName}","${fb.category}",${fb.rating},${message},"${fb.status}","${fb.date}"\n`;
    });

    const blob = new Blob([csv], { type: 'text/csv' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `feedback_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();

    alert('✅ Feedback exported successfully!');
}

// Print feedback
function printFeedback() {
    if (allFeedback.length === 0) {
        alert('No feedback to print!');
        return;
    }

    const printWindow = window.open('', '', 'height=600,width=800');
    let html = `
        <html>
        <head>
            <title>College Feedback Report</title>
            <style>
                body { font-family: Arial, sans-serif; margin: 20px; }
                h1 { text-align: center; color: #667eea; }
                table { width: 100%; border-collapse: collapse; margin-top: 20px; }
                th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
                th { background-color: #667eea; color: white; }
                tr:nth-child(even) { background-color: #f8f9fa; }
                .summary { margin: 20px 0; padding: 15px; background: #f0f2f5; border-left: 4px solid #667eea; }
                .summary h3 { margin: 0 0 10px 0; color: #333; }
            </style>
        </head>
        <body>
            <h1>📋 College Feedback Report</h1>
            <div class="summary">
                <h3>Summary</h3>
                <p><strong>Total Feedback:</strong> ${allFeedback.length}</p>
                <p><strong>Average Rating:</strong> ${(allFeedback.reduce((sum, f) => sum + parseInt(f.rating), 0) / allFeedback.length).toFixed(1)}/5</p>
                <p><strong>Generated:</strong> ${new Date().toLocaleString()}</p>
            </div>
            <table>
                <tr>
                    <th>Subject</th>
                    <th>Student</th>
                    <th>Category</th>
                    <th>Rating</th>
                    <th>Status</th>
                    <th>Date</th>
                </tr>
    `;

    allFeedback.forEach(fb => {
        html += `
            <tr>
                <td>${fb.subject}</td>
                <td>${fb.userName}</td>
                <td>${fb.category}</td>
                <td>${fb.rating}/5 ⭐</td>
                <td>${fb.status}</td>
                <td>${fb.date}</td>
            </tr>
        `;
    });

    html += `
            </table>
        </body>
        </html>
    `;

    printWindow.document.write(html);
    printWindow.document.close();
    printWindow.print();
}
