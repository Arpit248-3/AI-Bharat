// ===== DASHBOARD PAGE =====
Pages['dashboard'] = () => `
<div class="kpi-grid">
    ${[
        {label:'Active Signals',value:'1,284',change:'+12.5%',dir:'up',icon:'show_chart'},
        {label:'Adverse Events',value:'3,847',change:'+8.3%',dir:'up',icon:'warning'},
        {label:'Cases Reviewed',value:'892',change:'-3.1%',dir:'down',icon:'fact_check'},
        {label:'AI Confidence',value:'94.2%',change:'+2.1%',dir:'up',icon:'psychology'}
    ].map(k => `
        <div class="kpi-card">
            <div class="kpi-label">${k.label}</div>
            <div class="kpi-value">${k.value}</div>
            <span class="kpi-change ${k.dir}">
                <span class="material-icons-outlined">${k.dir==='up'?'arrow_upward':'arrow_downward'}</span>${k.change}
            </span>
        </div>
    `).join('')}
</div>
<div class="grid-2">
    <div class="card">
        <div class="card-header">
            <span class="card-title">Signal Detection Trend</span>
            <select class="filter-select" id="dash-period"><option>Last 30 Days</option><option>Last 90 Days</option><option>Last Year</option></select>
        </div>
        <div class="card-body">
            <div class="chart-area" id="dash-chart-trend"></div>
        </div>
    </div>
    <div class="card">
        <div class="card-header">
            <span class="card-title">Risk Distribution</span>
            <select class="filter-select"><option>All Drugs</option><option>Oncology</option><option>Cardiology</option></select>
        </div>
        <div class="card-body">
            <div class="chart-area" id="dash-chart-risk"></div>
        </div>
    </div>
</div>
<div class="card" style="margin-top:24px">
    <div class="card-header">
        <span class="card-title">Recent AI-Detected Signals</span>
        <button class="btn btn-primary btn-sm" onclick="App.openModal('New Signal','<div class=\\'form-group\\'><label class=\\'form-label\\'>Drug Name</label><input class=\\'form-input\\' placeholder=\\'Enter drug name\\'></div><div class=\\'form-group\\'><label class=\\'form-label\\'>Event Type</label><select class=\\'form-input\\'><option>Adverse Reaction</option><option>Drug Interaction</option><option>Overdose</option></select></div><div class=\\'form-group\\'><label class=\\'form-label\\'>Severity</label><select class=\\'form-input\\'><option>Critical</option><option>High</option><option>Medium</option><option>Low</option></select></div><div class=\\'form-group\\'><label class=\\'form-label\\'>Description</label><textarea class=\\'form-input\\' rows=\\'3\\' placeholder=\\'Describe the signal...\\'></textarea></div>','<button class=\\'btn btn-ghost\\' onclick=\\'App.closeModal()\\'>Cancel</button><button class=\\'btn btn-primary\\' onclick=\\'App.closeModal()\\'>Submit Signal</button>')">
            <span class="material-icons-outlined">add</span>New Signal
        </button>
    </div>
    <div class="card-body" style="padding:0">
        <div class="table-container">
            <table>
                <thead><tr><th>Signal ID</th><th>Drug</th><th>Event</th><th>PRR Score</th><th>Severity</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                    ${[
                        {id:'SIG-2847',drug:'Lisinopril',event:'Angioedema',prr:'4.82',sev:'Critical',sevClass:'danger',status:'Under Review',statClass:'warning'},
                        {id:'SIG-2846',drug:'Metformin',event:'Lactic Acidosis',prr:'3.21',sev:'High',sevClass:'warning',status:'Confirmed',statClass:'danger'},
                        {id:'SIG-2845',drug:'Atorvastatin',event:'Rhabdomyolysis',prr:'2.95',sev:'High',sevClass:'warning',status:'Investigating',statClass:'info'},
                        {id:'SIG-2844',drug:'Omeprazole',event:'Hypomagnesemia',prr:'2.14',sev:'Medium',sevClass:'info',status:'Resolved',statClass:'success'},
                        {id:'SIG-2843',drug:'Amoxicillin',event:'Anaphylaxis',prr:'5.67',sev:'Critical',sevClass:'danger',status:'Under Review',statClass:'warning'}
                    ].map(r => `<tr>
                        <td><strong>${r.id}</strong></td><td>${r.drug}</td><td>${r.event}</td>
                        <td><strong>${r.prr}</strong></td>
                        <td><span class="badge badge-${r.sevClass}">${r.sev}</span></td>
                        <td><span class="badge badge-${r.statClass}">${r.status}</span></td>
                        <td><button class="btn btn-ghost btn-sm" data-tooltip="View Details"><span class="material-icons-outlined">visibility</span></button>
                            <button class="btn btn-ghost btn-sm" data-tooltip="Edit"><span class="material-icons-outlined">edit</span></button></td>
                    </tr>`).join('')}
                </tbody>
            </table>
        </div>
        <div class="pagination" style="padding:12px 16px">
            <span>Showing 1-5 of 1,284 signals</span>
            <div class="pagination-btns">
                <button class="active">1</button><button>2</button><button>3</button>
                <button><span class="material-icons-outlined" style="font-size:16px">chevron_right</span></button>
            </div>
        </div>
    </div>
</div>`;

Pages['dashboardInit'] = () => {
    const c1 = document.getElementById('dash-chart-trend');
    const c2 = document.getElementById('dash-chart-risk');
    if(c1) { const vals=[40,55,35,65,50,70,60,80,55,75,90,85,70,95,65,80,72,88,78,92,68,74,82,86,90,78,84,95,88,82];
        c1.innerHTML = vals.map(v=>`<div class="chart-bar" style="height:${v}%"></div>`).join(''); }
    if(c2) { const vals=[{h:85,c:'var(--danger)'},{h:60,c:'var(--warning)'},{h:45,c:'var(--blue)'},{h:30,c:'var(--success)'},{h:70,c:'var(--danger)'},{h:50,c:'var(--warning)'},{h:35,c:'var(--blue)'},{h:25,c:'var(--success)'}];
        c2.innerHTML = vals.map(v=>`<div class="chart-bar" style="height:${v.h}%;background:${v.c}"></div>`).join(''); }
};
