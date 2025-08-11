window.addEventListener('message', function(event) {
    const data = event.data;
    console.log('[NUI] Received message:', data);
    if (data.type === 'openReport') {
        console.log('[NUI] Showing report form');
        showReportForm();
    } else if (data.type === 'openPanel') {
        console.log('[NUI] Showing admin panel');
        showAdminPanel(data.reports);
    } else if (data.type === 'updatePanel') {
        console.log('[NUI] Updating report list');
        updateReportList(data.reports);
        showNotification('New report received!', 'fa-user-shield');
    } else if (data.type === 'closeUI') {
        console.log('[NUI] Closing all UI');
        closeAll();
    } else if (data.type === 'reportSubmitted') {
        showNotification('Report submitted!', 'fa-check-circle');
    }
});

function showReportForm() {
    document.getElementById('overlay').classList.remove('hidden');
    document.getElementById('reportForm').classList.remove('hidden');
    document.getElementById('adminPanel').classList.add('hidden');
    document.getElementById('subject').value = '';
    document.getElementById('description').value = '';
    document.getElementById('urgency').value = 'Low';
    fetchCategories();
}

function showAdminPanel(reports) {
    document.getElementById('overlay').classList.remove('hidden');
    document.getElementById('adminPanel').classList.remove('hidden');
    document.getElementById('reportForm').classList.add('hidden');
    updateReportList(reports);
}

function closeAll() {
    document.getElementById('overlay').classList.add('hidden');
    document.getElementById('reportForm').classList.add('hidden');
    document.getElementById('adminPanel').classList.add('hidden');
}

function fetchCategories() {
    const categories = ['Cheating', 'Abuse', 'Bug', 'Other'];
    const select = document.getElementById('category');
    select.innerHTML = '';
    categories.forEach(cat => {
        const opt = document.createElement('option');
        opt.value = cat;
        opt.textContent = cat;
        select.appendChild(opt);
    });
}

document.getElementById('submitReport').onclick = function() {
    const data = {
        category: document.getElementById('category').value,
        subject: document.getElementById('subject').value,
        description: document.getElementById('description').value,
        urgency: document.getElementById('urgency').value
    };
    fetch('https://report/submitReport', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data)
    });
    showNotification('Submitting report...', 'fa-paper-plane');
};

document.getElementById('closeReport').onclick = function() {
    fetch('https://report/closeUI', {method: 'POST'});
};
document.getElementById('closePanel').onclick = function() {
    fetch('https://report/closeUI', {method: 'POST'});
};

document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        fetch('https://report/closeUI', {method: 'POST'});
    }
});

function updateReportList(reports) {
    const list = document.getElementById('reportList');
    list.innerHTML = '';
    if (!reports || reports.length === 0) {
        list.innerHTML = '<p>No active reports.</p>';
        return;
    }
    reports.forEach(rep => {
        const div = document.createElement('div');
        div.className = 'reportItem';
        div.innerHTML = `<strong><i class='fas fa-flag'></i> ${rep.subject}</strong> <span style='color:#3a7afe'>[${rep.category}]</span> <span style='color:${rep.urgency==='High'?'#ff4d4d':rep.urgency==='Medium'?'#ffd700':'#4dff4d'}'>${rep.urgency}</span><br><small>${rep.description}</small><br><small><i class='fas fa-user'></i> ${rep.player} | <i class='fas fa-clock'></i> ${rep.time}</small>`;
        list.appendChild(div);
    });
}

function showNotification(msg, icon) {
    const n = document.getElementById('notification');
    n.innerHTML = `<i class='fas ${icon}'></i> ${msg}`;
    n.classList.remove('hidden');
    setTimeout(() => {
        n.classList.add('hidden');
    }, 2200);
}
