// ===== DATA EXPLORER PAGE =====
Pages['data-explorer'] = () => `
<div class="filter-bar">
    <select class="filter-select" id="de-source"><option>All Sources</option><option>FAERS</option><option>EudraVigilance</option><option>VigiBase</option></select>
    <select class="filter-select" id="de-drug"><option>All Drugs</option><option>Lisinopril</option><option>Metformin</option><option>Atorvastatin</option></select>
    <select class="filter-select" id="de-period"><option>Last 30 Days</option><option>Last 90 Days</option><option>Last Year</option></select>
    <input type="text" class="form-input" placeholder="Search adverse events..." style="max-width:240px;padding:8px 12px;font-size:13px">
    <button class="btn btn-primary btn-sm"><span class="material-icons-outlined">filter_list</span>Apply Filters</button>
    <button class="btn btn-secondary btn-sm"><span class="material-icons-outlined">download</span>Export CSV</button>
</div>
<div class="grid-2">
    <div class="card">
        <div class="card-header"><span class="card-title">Event Distribution by System Organ Class</span></div>
        <div class="card-body"><div class="chart-area" id="de-chart-1"></div></div>
    </div>
    <div class="card">
        <div class="card-header"><span class="card-title">Reporting Rate Over Time</span></div>
        <div class="card-body"><div class="chart-area" id="de-chart-2"></div></div>
    </div>
</div>
<div class="card" style="margin-top:24px">
    <div class="card-header">
        <span class="card-title">Adverse Event Records</span>
        <span style="font-size:13px;color:var(--text-secondary)">18,432 records found</span>
    </div>
    <div class="card-body" style="padding:0">
        <div class="table-container"><table>
            <thead><tr><th>Case ID</th><th>Drug</th><th>Event (PT)</th><th>SOC</th><th>Outcome</th><th>Report Date</th><th>Source</th></tr></thead>
            <tbody>
                ${[
                    {id:'AE-90421',drug:'Lisinopril',event:'Angioedema',soc:'Immune System',outcome:'Recovered',date:'2026-04-28',src:'FAERS'},
                    {id:'AE-90420',drug:'Metformin',event:'Nausea',soc:'Gastrointestinal',outcome:'Recovering',date:'2026-04-27',src:'EudraVigilance'},
                    {id:'AE-90419',drug:'Warfarin',event:'Hemorrhage',soc:'Blood/Lymphatic',outcome:'Not Recovered',date:'2026-04-27',src:'FAERS'},
                    {id:'AE-90418',drug:'Atorvastatin',event:'Myalgia',soc:'Musculoskeletal',outcome:'Recovered',date:'2026-04-26',src:'VigiBase'},
                    {id:'AE-90417',drug:'Omeprazole',event:'Headache',soc:'Nervous System',outcome:'Recovered',date:'2026-04-25',src:'FAERS'},
                    {id:'AE-90416',drug:'Amoxicillin',event:'Rash',soc:'Skin/Subcutaneous',outcome:'Recovering',date:'2026-04-25',src:'EudraVigilance'}
                ].map(r=>`<tr><td><strong>${r.id}</strong></td><td>${r.drug}</td><td>${r.event}</td><td>${r.soc}</td>
                    <td><span class="badge badge-${r.outcome==='Recovered'?'success':r.outcome==='Not Recovered'?'danger':'warning'}">${r.outcome}</span></td>
                    <td>${r.date}</td><td><span class="badge badge-neutral">${r.src}</span></td></tr>`).join('')}
            </tbody>
        </table></div>
        <div class="pagination" style="padding:12px 16px">
            <span>Showing 1-6 of 18,432 records</span>
            <div class="pagination-btns"><button class="active">1</button><button>2</button><button>3</button><button>...</button><button>3072</button>
                <button><span class="material-icons-outlined" style="font-size:16px">chevron_right</span></button></div>
        </div>
    </div>
</div>`;

Pages['data-explorerInit'] = () => {
    const c1=document.getElementById('de-chart-1');
    const c2=document.getElementById('de-chart-2');
    if(c1) c1.innerHTML=[75,60,50,40,35,65,55,45].map(v=>`<div class="chart-bar" style="height:${v}%;background:var(--blue)"></div>`).join('');
    if(c2) c2.innerHTML=[20,30,25,45,40,55,50,60,55,70,65,75,60,80,70,85,75,90,80,72,68,82,78,88].map(v=>`<div class="chart-bar" style="height:${v}%;background:var(--info)"></div>`).join('');
};
