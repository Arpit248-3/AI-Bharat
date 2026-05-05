// ===== USER MANAGEMENT PAGE =====
Pages['user-management'] = () => {
const users = [
    {name:'Dr. Rajesh Kumar',init:'RK',email:'rajesh.k@signalrx.ai',role:'Admin',dept:'PV',stat:'Active',last:'Now'},
    {name:'Dr. Priya Sharma',init:'PS',email:'priya.s@signalrx.ai',role:'Safety Officer',dept:'Drug Safety',stat:'Active',last:'5m ago'},
    {name:'Dr. Anita Menon',init:'AM',email:'anita.m@signalrx.ai',role:'Analyst',dept:'PV',stat:'Active',last:'1h ago'},
    {name:'Dr. Vikram Patel',init:'VP',email:'vikram.p@signalrx.ai',role:'Reviewer',dept:'Regulatory',stat:'Inactive',last:'5d ago'}
];
return `<div class="filter-bar">
    <select class="filter-select"><option>All Roles</option><option>Admin</option><option>Safety Officer</option><option>Analyst</option></select>
    <button class="btn btn-primary btn-sm" onclick="App.openModal('Add User','<div class=\\'form-group\\'><label class=\\'form-label\\'>Name</label><input class=\\'form-input\\'></div><div class=\\'form-group\\'><label class=\\'form-label\\'>Email</label><input class=\\'form-input\\' type=\\'email\\'></div><div class=\\'form-group\\'><label class=\\'form-label\\'>Role</label><select class=\\'form-input\\'><option>Analyst</option><option>Safety Officer</option><option>Admin</option></select></div>','<button class=\\'btn btn-ghost\\' onclick=\\'App.closeModal()\\'>Cancel</button><button class=\\'btn btn-primary\\' onclick=\\'App.closeModal()\\'>Add</button>')"><span class="material-icons-outlined">person_add</span>Add User</button>
</div>
<div class="card"><div class="card-header"><span class="card-title">Team Members</span></div>
<div class="card-body" style="padding:0"><table>
<thead><tr><th>User</th><th>Email</th><th>Role</th><th>Dept</th><th>Status</th><th>Last Active</th><th>Actions</th></tr></thead>
<tbody>${users.map(u=>`<tr><td><div style="display:flex;align-items:center;gap:8px"><div style="width:30px;height:30px;border-radius:50%;background:var(--blue);color:#fff;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700">${u.init}</div><strong>${u.name}</strong></div></td><td>${u.email}</td><td><span class="badge badge-info">${u.role}</span></td><td>${u.dept}</td><td><span class="badge badge-${u.stat==='Active'?'success':'neutral'}">${u.stat}</span></td><td>${u.last}</td><td><button class="btn btn-ghost btn-sm"><span class="material-icons-outlined">edit</span></button><button class="btn btn-ghost btn-sm"><span class="material-icons-outlined">delete</span></button></td></tr>`).join('')}</tbody>
</table></div></div>`;
};

// ===== PROJECTS PAGE =====
Pages['projects'] = () => {
const projects = [
    {name:'Lisinopril Safety Review',stat:'Active',statC:'success',progress:72,signals:42},
    {name:'Metformin PSUR Q2',stat:'Active',statC:'success',progress:45,signals:38},
    {name:'Atorvastatin Investigation',stat:'Active',statC:'success',progress:30,signals:31},
    {name:'Omeprazole PBRER',stat:'On Hold',statC:'warning',progress:60,signals:28},
    {name:'Warfarin Annual Review',stat:'Completed',statC:'info',progress:100,signals:24},
    {name:'Amoxicillin Safety Signal',stat:'Active',statC:'success',progress:15,signals:19}
];
return `<div class="filter-bar">
    <select class="filter-select"><option>All Status</option><option>Active</option><option>Completed</option></select>
    <button class="btn btn-primary btn-sm" onclick="App.openModal('New Project','<div class=\\'form-group\\'><label class=\\'form-label\\'>Name</label><input class=\\'form-input\\'></div><div class=\\'form-group\\'><label class=\\'form-label\\'>Description</label><textarea class=\\'form-input\\' rows=\\'3\\'></textarea></div>','<button class=\\'btn btn-ghost\\' onclick=\\'App.closeModal()\\'>Cancel</button><button class=\\'btn btn-primary\\' onclick=\\'App.closeModal()\\'>Create</button>')"><span class="material-icons-outlined">add</span>New Project</button>
</div>
<div class="grid-3">${projects.map(p=>`<div class="card" style="cursor:pointer"><div class="card-body">
    <div style="display:flex;justify-content:space-between;margin-bottom:12px"><h3 style="font-size:15px;font-weight:600">${p.name}</h3><span class="badge badge-${p.statC}">${p.stat}</span></div>
    <div style="margin-bottom:12px"><div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:4px"><span>Progress</span><span>${p.progress}%</span></div><div class="progress"><div class="progress-fill" style="width:${p.progress}%;background:${p.progress===100?'var(--success)':'var(--blue)'}"></div></div></div>
    <div style="font-size:12px;color:var(--text-secondary)"><strong>${p.signals}</strong> signals detected</div>
</div></div>`).join('')}</div>`;
};
