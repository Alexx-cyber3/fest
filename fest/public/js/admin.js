const API_URL = '/api/v1';
const token = localStorage.getItem('token');

// Auth Check
if (!token) {
    window.location.href = 'login.html';
}

function logout() {
    localStorage.removeItem('token');
    window.location.href = 'login.html';
}

// Headers
const headers = {
    'Authorization': `Bearer ${token}`,
    'Content-Type': 'application/json'
};

// Section Toggling
function showSection(sectionId) {
    ['dashboard', 'registrations', 'events'].forEach(id => {
        const el = document.getElementById(`${id}-section`);
        if (id === sectionId) el.classList.remove('d-none');
        else el.classList.add('d-none');
    });
    
    // Refresh data
    if (sectionId === 'registrations') loadRegistrations();
    if (sectionId === 'events') loadEvents();
}

// Data Fetching
async function loadDashboardStats() {
    try {
        const [regRes, eventRes] = await Promise.all([
            fetch(`${API_URL}/registrations`, { headers }),
            fetch(`${API_URL}/events`)
        ]);

        const regs = await regRes.json();
        const events = await eventRes.json();

        if (regs.success) {
            document.getElementById('total-registrations').innerText = regs.count;
            const pending = regs.data.filter(r => r.status === 'pending').length;
            document.getElementById('pending-registrations').innerText = pending;
        }

        if (events.success) {
            document.getElementById('total-events').innerText = events.count;
        }
    } catch (err) {
        console.error('Error loading stats', err);
    }
}

async function loadRegistrations() {
    try {
        const res = await fetch(`${API_URL}/registrations`, { headers });
        const data = await res.json();
        const tbody = document.getElementById('registrations-table-body');
        tbody.innerHTML = '';

        if (data.success) {
            data.data.forEach(reg => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td>${reg.fullName}</td>
                    <td>${reg.event ? reg.event.title : 'Unknown Event'}</td>
                    <td>${reg.email}</td>
                    <td><span class="badge bg-${getStatusColor(reg.status)}">${reg.status}</span></td>
                    <td>
                        ${reg.status === 'pending' ? `
                        <button class="btn btn-sm btn-success" onclick="updateStatus('${reg._id}', 'approved')"><i class="fas fa-check"></i></button>
                        <button class="btn btn-sm btn-danger" onclick="updateStatus('${reg._id}', 'rejected')"><i class="fas fa-times"></i></button>
                        ` : ''}
                        <button class="btn btn-sm btn-outline-danger" onclick="deleteRegistration('${reg._id}')"><i class="fas fa-trash"></i></button>
                    </td>
                `;
                tbody.appendChild(tr);
            });
        }
    } catch (err) {
        console.error(err);
    }
}

function getStatusColor(status) {
    if (status === 'approved') return 'success';
    if (status === 'rejected') return 'danger';
    return 'warning';
}

async function updateStatus(id, status) {
    if (!confirm(`Mark this registration as ${status}?`)) return;
    try {
        await fetch(`${API_URL}/registrations/${id}`, {
            method: 'PUT',
            headers,
            body: JSON.stringify({ status })
        });
        loadRegistrations();
        loadDashboardStats();
    } catch (err) {
        alert('Error updating status');
    }
}

async function deleteRegistration(id) {
    if (!confirm('Are you sure? This cannot be undone.')) return;
    try {
        await fetch(`${API_URL}/registrations/${id}`, { method: 'DELETE', headers });
        loadRegistrations();
        loadDashboardStats();
    } catch (err) {
        alert('Error deleting registration');
    }
}

async function loadEvents() {
    try {
        const res = await fetch(`${API_URL}/events`);
        const data = await res.json();
        const container = document.getElementById('events-admin-container');
        container.innerHTML = '';

        if (data.success) {
            data.data.forEach(event => {
                const div = document.createElement('div');
                div.className = 'col-md-6';
                div.innerHTML = `
                    <div class="card">
                        <div class="card-body">
                            <h5 class="card-title">${event.title}</h5>
                            <p class="card-text">${event.description}</p>
                            <div class="d-flex justify-content-between align-items-center">
                                <small class="text-muted">${new Date(event.date).toLocaleDateString()}</small>
                                <button class="btn btn-sm btn-danger" onclick="deleteEvent('${event._id}')">Delete</button>
                            </div>
                        </div>
                    </div>
                `;
                container.appendChild(div);
            });
        }
    } catch (err) {
        console.error(err);
    }
}

async function deleteEvent(id) {
    if (!confirm('Are you sure?')) return;
    try {
        await fetch(`${API_URL}/events/${id}`, { method: 'DELETE', headers });
        loadEvents();
        loadDashboardStats();
    } catch (err) {
        alert('Error deleting event');
    }
}

// Add Event Form
document.getElementById('addEventForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());

    try {
        const res = await fetch(`${API_URL}/events`, {
            method: 'POST',
            headers,
            body: JSON.stringify(data)
        });
        
        const result = await res.json();
        if (result.success) {
            bootstrap.Modal.getInstance(document.getElementById('addEventModal')).hide();
            e.target.reset();
            loadEvents();
            loadDashboardStats();
        } else {
            alert(result.error);
        }
    } catch (err) {
        alert('Error adding event');
    }
});

// Initial Load
document.addEventListener('DOMContentLoaded', () => {
    loadDashboardStats();
});
