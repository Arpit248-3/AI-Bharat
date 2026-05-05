// ===== TREND ANALYSIS PAGE =====
Pages['trend-analysis'] = () => `
<div class="filter-bar">
    <select class="filter-select"><option>All Therapeutic Areas</option><option>Oncology</option><option>Cardiology</option><option>Neurology</option><option>Immunology</option></select>
    <select class="filter-select"><option>Monthly</option><option>Weekly</option><option>Quarterly</option></select>
    <select class="filter-select"><option>2026</option><option>2025</option><option>2024</option></select>
    <button class="btn btn-primary btn-sm"><span class="material-icons-outlined">analytics</span>Generate Report</button>
</div>
<div class="kpi-grid">
    ${[
        {label:'Emerging Signals',value:'47',change:'+18.2%',dir:'up'},
        {label:'Avg Detection Time',value:'2.3 days',change:'-15.4%',dir:'down'},
        {label:'Confirmed Signals',value:'156',change:'+7.8%',dir:'up'},
        {label:'False Positive Rate',value:'8.4%',change:'-2.1%',dir:'down'}
    ].map(k=>`<div class="kpi-card"><div class="kpi-label">${k.label}</div><div class="kpi-value">${k.value}</div>
        <span class="kpi-change ${k.dir==='down'&&k.label!=='Avg Detection Time'?'down':'up'}"><span class="material-icons-outlined">${k.dir==='up'?'arrow_upward':'arrow_downward'}</span>${k.change}</span></div>`).join('')}
</div>
<div class="grid-2">
    <div class="card">
        <div class="card-header"><span class="card-title">Signal Trend Over Time</span></div>
        <div class="card-body"><div class="chart-area" id="ta-chart-1"></div></div>
    </div>
    <div class="card">
        <div class="card-header"><span class="card-title">Top Drugs by Signal Count</span></div>
        <div class="card-body">
            ${[
                {name:'Lisinopril',count:42,pct:85},{name:'Metformin',count:38,pct:76},{name:'Atorvastatin',count:31,pct:62},
                {name:'Omeprazole',count:28,pct:56},{name:'Amoxicillin',count:24,pct:48}
            ].map(d=>`<div style="margin-bottom:14px">
                <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:500;margin-bottom:4px"><span>${d.name}</span><span>${d.count} signals</span></div>
                <div class="progress"><div class="progress-fill" style="width:${d.pct}%;background:var(--blue)"></div></div>
            </div>`).join('')}
        </div>
    </div>
</div>
<div class="card" style="margin-top:24px">
    <div class="card-header"><span class="card-title">Monthly Signal Detection Summary</span></div>
    <div class="card-body" style="padding:0"><div class="table-container"><table>
        <thead><tr><th>Month</th><th>New Signals</th><th>Confirmed</th><th>Dismissed</th><th>Under Review</th><th>Detection Rate</th></tr></thead>
        <tbody>
            ${[
                {m:'April 2026',n:47,c:32,d:8,u:7,r:'94.2%'},{m:'March 2026',n:42,c:28,d:10,u:4,r:'92.8%'},
                {m:'February 2026',n:38,c:25,d:7,u:6,r:'91.5%'},{m:'January 2026',n:35,c:22,d:9,u:4,r:'90.1%'},
                {m:'December 2025',n:41,c:30,d:6,u:5,r:'93.4%'}
            ].map(r=>`<tr><td><strong>${r.m}</strong></td><td>${r.n}</td><td><span class="badge badge-success">${r.c}</span></td>
                <td><span class="badge badge-neutral">${r.d}</span></td><td><span class="badge badge-warning">${r.u}</span></td><td><strong>${r.r}</strong></td></tr>`).join('')}
        </tbody>
    </table></div></div>
</div>`;

Pages['trend-analysisInit'] = () => {
    const c=document.getElementById('ta-chart-1');
    if(c) c.innerHTML=[30,45,38,52,48,60,55,68,62,75,70,82].map(v=>`<div class="chart-bar" style="height:${v}%;background:var(--blue)"></div>`).join('');
};
