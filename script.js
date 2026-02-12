/**
 * Core UI Logic
 */

document.addEventListener('DOMContentLoaded', () => {
    // Inject Sidebar if we are in the main app layout
    const appContainer = document.querySelector('.app-container');
    if (appContainer) {
        injectSidebar(appContainer);
    }

    // Sidebar active state based on current page
    const currentPath = window.location.pathname.split('/').pop();
    const navItems = document.querySelectorAll('.nav-item');

    navItems.forEach(item => {
        const itemHref = item.getAttribute('href');
        if (itemHref === currentPath) {
            item.classList.add('active');
        }
    });

    // Mock Notification logic
    const notificationBtn = document.getElementById('notifications-btn');
    if (notificationBtn) {
        notificationBtn.addEventListener('click', () => {
            alert('Notifications panel woud slide out here.');
        });
    }

    // Initialize charts (Mock functionality)
    initMockCharts();
});

function injectSidebar(container) {
    // Remove existing sidebar if any (to prevent duplicates during refactor)
    const existingSidebar = container.querySelector('.sidebar');
    if (existingSidebar) {
        existingSidebar.remove();
    }

    const sidebarHTML = `
        <aside class="sidebar">
            <div class="sidebar-header">
                <div class="brand-logo">E</div>
                <div class="brand-name">Enterprise</div>
            </div>

            <div class="nav-section">
                <div class="nav-title">My Workspace</div>
                <a href="employee-dashboard.html" class="nav-item">
                    <i class="fa-solid fa-house nav-icon"></i> Dashboard
                </a>
                <a href="request-center.html" class="nav-item">
                    <i class="fa-solid fa-plus-circle nav-icon"></i> New Request
                </a>
                <a href="my-requests.html" class="nav-item">
                    <i class="fa-solid fa-list-check nav-icon"></i> My Requests
                </a>
            </div>

            <div class="nav-section">
                <div class="nav-title">Management</div>
                <a href="approval-center.html" class="nav-item">
                    <i class="fa-solid fa-check-double nav-icon"></i> Approvals
                </a>
                <a href="recruitment-pipeline.html" class="nav-item">
                    <i class="fa-solid fa-user-plus nav-icon"></i> Recruitment
                </a>
                <a href="team-performance.html" class="nav-item">
                    <i class="fa-solid fa-chart-pie nav-icon"></i> Team Stats
                </a>
                <a href="financial-oversight.html" class="nav-item">
                    <i class="fa-solid fa-sack-dollar nav-icon"></i> Finance
                </a>
            </div>

            <div class="nav-section">
                <div class="nav-title">Strategic</div>
                <a href="corporate-health.html" class="nav-item">
                    <i class="fa-solid fa-heart-pulse nav-icon"></i> Corp Health
                </a>
                <a href="ai-studio.html" class="nav-item">
                    <i class="fa-solid fa-wand-magic-sparkles nav-icon"></i> AI Studio
                </a>
            </div>

            <div class="nav-section">
                <div class="nav-title">Admin</div>
                <a href="workflow-builder.html" class="nav-item">
                     <i class="fa-solid fa-diagram-project nav-icon"></i> Workflows
                </a>
                <a href="user-management.html" class="nav-item">
                     <i class="fa-solid fa-users-gear nav-icon"></i> Users & Roles
                </a>
                <a href="audit-logs.html" class="nav-item">
                    <i class="fa-solid fa-shield-halved nav-icon"></i> Audit Logs
                </a>
            </div>
            
            <div class="nav-section" style="margin-top: auto;">
                <a href="index.html" class="nav-item">
                    <i class="fa-solid fa-arrow-left nav-icon"></i> Back to Directory
                </a>
            </div>
        </aside>
    `;

    container.insertAdjacentHTML('afterbegin', sidebarHTML);
}

function initMockCharts() {
    // Check if we have chart containers
    const chartContainers = document.querySelectorAll('[data-chart]');

    chartContainers.forEach(container => {
        // In a real app, strict Chart.js or D3.js implementation would go here
    });
}
