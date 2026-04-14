document.addEventListener('DOMContentLoaded', function() {
    const userGrid = document.getElementById('userGrid');
    const countText = document.getElementById('count');
    const clearBtn = document.getElementById('clearBtn');
    
    function renderUsers() {
        const users = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        
        countText.innerText = `Showing ${users.length} user${users.length === 1 ? '' : 's'}`;
        
        if (users.length === 0) {
            userGrid.innerHTML = `
                <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--text-muted);">
                    <p>No registered users found. Start by adding one!</p>
                </div>
            `;
            return;
        }

        userGrid.innerHTML = users.map(user => `
            <div class="user-card anim-slide-in">
                <div class="user-name">${escapeHtml(user.name)}</div>
                <div class="user-email">${escapeHtml(user.email)}</div>
                <div style="margin-top: 1rem; font-size: 0.75rem; color: var(--text-muted);">
                    Registered: ${new Date(user.timestamp).toLocaleDateString()}
                </div>
            </div>
        `).join('');
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    clearBtn.addEventListener('click', function() {
        if (confirm('Are you sure you want to clear all registered users?')) {
            localStorage.removeItem('registeredUsers');
            renderUsers();
        }
    });

    renderUsers();
});
