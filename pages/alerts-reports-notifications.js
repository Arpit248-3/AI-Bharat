// ===== ALERTS PAGE =====
Pages['alerts'] = () => `
<div class="filter-bar">
    <select class="filter-select" id="alert-severity"><option>All Severities</option><option>Critical</option><option>High</option><option>Medium</option><option>Low</option></select>
    <select class="filter-select" id="alert-status"><option>All Status</option><option>Active</option><option>Acknowledged</option><option>Resolved</option></select>
    <button class="btn btn-primary btn-sm" onclick="App.openModal('Create Alert Rule','<div class=\\'form-group\\'><label class=\\'form-label\\'>Alert Name</label><input class=\\'form-input\\' placeholder=\\'Enter alert name\\'></div><div class=\\'form-group\\'><label class=\\'form-label\\'>Condition</label><select class=\\'form-input\\'><option>PRR Score exceeds threshold</option><option>New signal detected</option><option>Case count spike</option></select></div><div class=\\'form-group\\'><label class=\\'form-label\\'>Threshold</label><input class=\\'form-input\\' type=\\'number\\' placeholder=\\'e.g. 3.0\\'></div><div class=\\'form-group\\'><label class=\\'form-label\\'>Severity</label><select class=\\'form-input\\'><option>Critical</option><option>High</option><option>Medium</option></select></div>','<button class=\\'btn btn-ghost\\' onclick=\\'App.closeModal()\\'>Cancel</button><button class=\\'btn btn-primary\\' onclick=\\'App.closeModal()\\'>Create Rule</button>')">
        <span class="material-icons-outlined">add_alert</span>Create Alert Rule
    </button>
</div>
<div class="kpi-grid">
    ${[{label:'Active Alerts',value:'12',change:'+3',dir:'up'},{label:'Critical',value:'4',change:'+1',dir:'up'},
       {label:'Acknowledged',value:'8',change:'-2',dir:'down'},{label:'Avg Response Time',value:'1.4h',change:'-18%',dir:'down'}
    ].map(k=>`<div class="kpi-card"><div class="kpi-label">${k.label}</div><div class="kpi-value">${k.value}</div>
        <span class="kpi-change ${(k.label==='Critical'||k.label==='Active Alerts')?k.dir==='up'?'down':'up':k.dir==='down'?'up':'down'}">
        <span class="material-icons-outlined">${k.dir==='up'?'arrow_upward':'arrow_downward'}</span>${k.change}</span></div>`).join('')}
</div>
<div class="card">
    <div class="card-header"><span class="card-title">Active Alerts</span></div>
    <div class="card-body" style="padding:0"><div class="table-container"><table>
        <thead><tr><th>Alert ID</th><th>Description</th><th>Drug</th><th>Severity</th><th>Status</th><th>Triggered</th><th>Actions</th></tr></thead>
        <tbody>
            ${[
                {id:'ALT-401',desc:'PRR threshold exceeded for Angioedema',drug:'Lisinopril',sev:'Critical',sevC:'danger',stat:'Active',statC:'danger',time:'2h ago'},
                {id:'ALT-400',desc:'Unusual case volume spike detected',drug:'Metformin',sev:'High',sevC:'warning',stat:'Active',statC:'danger',time:'4h ago'},
                {id:'ALT-399',desc:'New signal: Hepatotoxicity cluster',drug:'Atorvastatin',sev:'Critical',sevC:'danger',stat:'Acknowledged',statC:'warning',time:'6h ago'},
                {id:'ALT-398',desc:'ROR increase above baseline',drug:'Warfarin',sev:'Medium',sevC:'info',stat:'Acknowledged',statC:'warning',time:'12h ago'},
                {id:'ALT-397',desc:'Periodic safety report overdue',drug:'Omeprazole',sev:'High',sevC:'warning',stat:'Active',statC:'danger',time:'1d ago'},
                {id:'ALT-396',desc:'Duplicate case detected',drug:'Amoxicillin',sev:'Low',sevC:'neutral',stat:'Resolved',statC:'success',time:'2d ago'}
            ].map(r=>`<tr><td><strong>${r.id}</strong></td><td>${r.desc}</td><td>${r.drug}</td>
                <td><span class="badge badge-${r.sevC}">${r.sev}</span></td>
                <td><span class="badge badge-${r.statC}">${r.stat}</span></td><td>${r.time}</td>
                <td><button class="btn btn-ghost btn-sm"><span class="material-icons-outlined">check_circle</span></button>
                    <button class="btn btn-ghost btn-sm"><span class="material-icons-outlined">visibility</span></button></td></tr>`).join('')}
        </tbody>
    </table></div></div>
</div>`;

// ===== REPORTS PAGE =====
Pages['reports'] = () => `
<div class="filter-bar">
    <select class="filter-select"><option>All Types</option><option>PSUR</option><option>DSUR</option><option>PBRER</option><option>Ad-hoc</option></select>
    <select class="filter-select"><option>All Status</option><option>Draft</option><option>Under Review</option><option>Approved</option><option>Submitted</option></select>
    <button class="btn btn-primary btn-sm" onclick="App.openModal('Generate Report','<div class=\\'form-group\\'><label class=\\'form-label\\'>Report Type</label><select class=\\'form-input\\'><option>PSUR</option><option>DSUR</option><option>PBRER</option><option>Ad-hoc Analysis</option></select></div><div class=\\'form-group\\'><label class=\\'form-label\\'>Drug</label><select class=\\'form-input\\'><option>Lisinopril</option><option>Metformin</option><option>Atorvastatin</option></select></div><div class=\\'form-group\\'><label class=\\'form-label\\'>Period</label><div style=\\'display:flex;gap:8px\\'><input class=\\'form-input\\' type=\\'date\\'><input class=\\'form-input\\' type=\\'date\\'></div></div><div class=\\'form-group\\'><label class=\\'form-label\\'>Notes</label><textarea class=\\'form-input\\' rows=\\'3\\'></textarea></div>','<button class=\\'btn btn-ghost\\' onclick=\\'App.closeModal()\\'>Cancel</button><button class=\\'btn btn-primary\\' onclick=\\'App.closeModal()\\'>Generate</button>')">
        <span class="material-icons-outlined">add</span>Generate Report
    </button>
</div>
<div class="card">
    <div class="card-header"><span class="card-title">Reports</span><span style="font-size:13px;color:var(--text-secondary)">24 reports</span></div>
    <div class="card-body" style="padding:0"><div class="table-container"><table>
        <thead><tr><th>Report ID</th><th>Title</th><th>Type</th><th>Drug</th><th>Status</th><th>Due Date</th><th>Author</th><th>Actions</th></tr></thead>
        <tbody>
            ${[
                {id:'RPT-112',title:'Q1 2026 PSUR - Lisinopril',type:'PSUR',drug:'Lisinopril',stat:'Submitted',statC:'success',due:'2026-04-30',author:'Dr. Rajesh K.'},
                {id:'RPT-111',title:'Annual DSUR - Metformin',type:'DSUR',drug:'Metformin',stat:'Approved',statC:'info',due:'2026-05-15',author:'Dr. Priya S.'},
                {id:'RPT-110',title:'Hepatotoxicity Signal Report',type:'Ad-hoc',drug:'Atorvastatin',stat:'Under Review',statC:'warning',due:'2026-05-10',author:'Dr. Rajesh K.'},
                {id:'RPT-109',title:'PBRER - Omeprazole',type:'PBRER',drug:'Omeprazole',stat:'Draft',statC:'neutral',due:'2026-06-01',author:'Dr. Anita M.'},
                {id:'RPT-108',title:'Q4 2025 PSUR - Warfarin',type:'PSUR',drug:'Warfarin',stat:'Submitted',statC:'success',due:'2026-01-31',author:'Dr. Vikram P.'}
            ].map(r=>`<tr><td><strong>${r.id}</strong></td><td>${r.title}</td><td><span class="badge badge-neutral">${r.type}</span></td>
                <td>${r.drug}</td><td><span class="badge badge-${r.statC}">${r.stat}</span></td><td>${r.due}</td><td>${r.author}</td>
                <td><button class="btn btn-ghost btn-sm"><span class="material-icons-outlined">download</span></button>
                    <button class="btn btn-ghost btn-sm"><span class="material-icons-outlined">edit</span></button>
                    <button class="btn btn-ghost btn-sm"><span class="material-icons-outlined">visibility</span></button></td></tr>`).join('')}
        </tbody>
    </table></div></div>
</div>`;

// ===== NOTIFICATIONS PAGE =====
Pages['notifications'] = () => `
<div class="filter-bar">
    <div class="tabs" style="border:none;margin:0">
        <div class="tab active" onclick="this.parentElement.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));this.classList.add('active')">All</div>
        <div class="tab" onclick="this.parentElement.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));this.classList.add('active')">Unread (5)</div>
        <div class="tab" onclick="this.parentElement.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));this.classList.add('active')">System</div>
        <div class="tab" onclick="this.parentElement.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));this.classList.add('active')">Signals</div>
    </div>
    <div style="margin-left:auto"><button class="btn btn-ghost btn-sm">Mark All Read</button></div>
</div>
<div class="card">
    <div class="card-body" style="padding:0">
        ${[
            {icon:'warning',iconBg:'var(--danger-bg)',iconC:'var(--danger)',title:'Critical Signal Detected',desc:'New critical signal SIG-2847 for Lisinopril — Angioedema. PRR score 4.82 exceeds threshold.',time:'2 hours ago',unread:true},
            {icon:'show_chart',iconBg:'var(--warning-bg)',iconC:'var(--warning)',title:'PRR Threshold Alert',desc:'Drug Metformin has exceeded the configured PRR threshold of 3.0 for Lactic Acidosis.',time:'4 hours ago',unread:true},
            {icon:'assignment_turned_in',iconBg:'var(--success-bg)',iconC:'var(--success)',title:'Report Approved',desc:'RPT-112 Q1 2026 PSUR - Lisinopril has been approved by Dr. Priya S.',time:'6 hours ago',unread:true},
            {icon:'group_add',iconBg:'var(--info-bg)',iconC:'var(--info)',title:'New Team Member',desc:'Dr. Anita M. has joined the Pharmacovigilance team as a Safety Analyst.',time:'1 day ago',unread:true},
            {icon:'update',iconBg:'var(--info-bg)',iconC:'var(--info)',title:'System Update',desc:'SignalRx AI v3.2.1 has been deployed. New features: Enhanced PRR calculation, batch case processing.',time:'1 day ago',unread:true},
            {icon:'check_circle',iconBg:'var(--success-bg)',iconC:'var(--success)',title:'Signal Resolved',desc:'SIG-2844 Omeprazole — Hypomagnesemia has been marked as resolved after review.',time:'2 days ago',unread:false},
            {icon:'schedule',iconBg:'var(--warning-bg)',iconC:'var(--warning)',title:'Report Deadline Approaching',desc:'PBRER - Omeprazole (RPT-109) is due in 28 days. Current status: Draft.',time:'3 days ago',unread:false},
            {icon:'backup',iconBg:'var(--info-bg)',iconC:'var(--info)',title:'Data Import Complete',desc:'Batch import of 1,247 FAERS records completed successfully. 3 duplicates found.',time:'4 days ago',unread:false}
        ].map(n=>`
            <div class="notification-item ${n.unread?'unread':''}">
                <div class="notification-icon" style="background:${n.iconBg};color:${n.iconC}"><span class="material-icons-outlined">${n.icon}</span></div>
                <div class="notification-content">
                    <div class="notification-title">${n.title}</div>
                    <div class="notification-desc">${n.desc}</div>
                    <div class="notification-time">${n.time}</div>
                </div>
                ${n.unread?'<div style="width:8px;height:8px;background:var(--blue);border-radius:50%;flex-shrink:0;margin-top:4px"></div>':''}
            </div>
        `).join('')}
    </div>
</div>`;
