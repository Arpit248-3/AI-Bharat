// ===== SETTINGS PAGE =====
Pages['settings'] = () => `
<div class="tabs" id="settings-tabs">
    <div class="tab active" onclick="switchSettingsTab(this,'general')">General</div>
    <div class="tab" onclick="switchSettingsTab(this,'notifications-config')">Notifications</div>
    <div class="tab" onclick="switchSettingsTab(this,'ai-config')">AI Configuration</div>
    <div class="tab" onclick="switchSettingsTab(this,'security')">Security</div>
</div>
<div id="settings-general">
    <div class="card"><div class="card-body">
        <div class="settings-section">
            <div class="settings-section-title">Organization Profile</div>
            <div class="form-group"><label class="form-label">Organization Name</label><input class="form-input" value="SignalRx Pharma Ltd."></div>
            <div class="form-group"><label class="form-label">Contact Email</label><input class="form-input" value="admin@signalrx.ai"></div>
            <div class="form-group"><label class="form-label">Timezone</label><select class="form-input"><option>Asia/Kolkata (UTC+5:30)</option><option>America/New_York</option><option>Europe/London</option></select></div>
        </div>
        <div class="settings-section">
            <div class="settings-section-title">Display Preferences</div>
            <div class="settings-row"><div><div class="settings-row-label">Dark Mode</div><div class="settings-row-desc">Enable dark theme</div></div><label class="toggle"><input type="checkbox"><span class="toggle-slider"></span></label></div>
            <div class="settings-row"><div><div class="settings-row-label">Compact Tables</div><div class="settings-row-desc">Reduce row padding in tables</div></div><label class="toggle"><input type="checkbox" checked><span class="toggle-slider"></span></label></div>
            <div class="settings-row"><div><div class="settings-row-label">Show KPI Trends</div><div class="settings-row-desc">Display trend arrows on KPI cards</div></div><label class="toggle"><input type="checkbox" checked><span class="toggle-slider"></span></label></div>
        </div>
        <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:20px"><button class="btn btn-ghost">Reset</button><button class="btn btn-primary">Save Changes</button></div>
    </div></div>
</div>
<div id="settings-notifications-config" style="display:none">
    <div class="card"><div class="card-body">
        <div class="settings-section">
            <div class="settings-section-title">Email Notifications</div>
            <div class="settings-row"><div><div class="settings-row-label">Critical Alerts</div><div class="settings-row-desc">Immediate email for critical signals</div></div><label class="toggle"><input type="checkbox" checked><span class="toggle-slider"></span></label></div>
            <div class="settings-row"><div><div class="settings-row-label">Daily Digest</div><div class="settings-row-desc">Summary of daily activity</div></div><label class="toggle"><input type="checkbox" checked><span class="toggle-slider"></span></label></div>
            <div class="settings-row"><div><div class="settings-row-label">Report Reminders</div><div class="settings-row-desc">Notify before report deadlines</div></div><label class="toggle"><input type="checkbox" checked><span class="toggle-slider"></span></label></div>
            <div class="settings-row"><div><div class="settings-row-label">Weekly Summary</div><div class="settings-row-desc">Weekly pharmacovigilance summary</div></div><label class="toggle"><input type="checkbox"><span class="toggle-slider"></span></label></div>
        </div>
        <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:20px"><button class="btn btn-primary">Save</button></div>
    </div></div>
</div>
<div id="settings-ai-config" style="display:none">
    <div class="card"><div class="card-body">
        <div class="settings-section">
            <div class="settings-section-title">AI Model Settings</div>
            <div class="form-group"><label class="form-label">Detection Sensitivity</label><select class="form-input"><option>High (More signals, some false positives)</option><option selected>Medium (Balanced)</option><option>Low (Fewer signals, high precision)</option></select></div>
            <div class="form-group"><label class="form-label">PRR Threshold</label><input class="form-input" type="number" value="2.0" step="0.1"></div>
            <div class="form-group"><label class="form-label">Minimum Case Count</label><input class="form-input" type="number" value="3"></div>
            <div class="settings-row"><div><div class="settings-row-label">Auto-Signal Detection</div><div class="settings-row-desc">Automatically flag new signals</div></div><label class="toggle"><input type="checkbox" checked><span class="toggle-slider"></span></label></div>
            <div class="settings-row"><div><div class="settings-row-label">Duplicate Detection</div><div class="settings-row-desc">AI-powered duplicate case detection</div></div><label class="toggle"><input type="checkbox" checked><span class="toggle-slider"></span></label></div>
        </div>
        <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:20px"><button class="btn btn-primary">Save</button></div>
    </div></div>
</div>
<div id="settings-security" style="display:none">
    <div class="card"><div class="card-body">
        <div class="settings-section">
            <div class="settings-section-title">Security Settings</div>
            <div class="settings-row"><div><div class="settings-row-label">Two-Factor Auth</div><div class="settings-row-desc">Require 2FA for all users</div></div><label class="toggle"><input type="checkbox" checked><span class="toggle-slider"></span></label></div>
            <div class="settings-row"><div><div class="settings-row-label">Session Timeout</div><div class="settings-row-desc">Auto-logout after inactivity</div></div><select class="filter-select"><option>30 minutes</option><option>1 hour</option><option>4 hours</option></select></div>
            <div class="settings-row"><div><div class="settings-row-label">Audit Logging</div><div class="settings-row-desc">Log all user actions</div></div><label class="toggle"><input type="checkbox" checked><span class="toggle-slider"></span></label></div>
            <div class="settings-row"><div><div class="settings-row-label">IP Whitelisting</div><div class="settings-row-desc">Restrict access by IP</div></div><label class="toggle"><input type="checkbox"><span class="toggle-slider"></span></label></div>
        </div>
        <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:20px"><button class="btn btn-primary">Save</button></div>
    </div></div>
</div>`;

function switchSettingsTab(el, tabId) {
    el.parentElement.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    el.classList.add('active');
    ['general','notifications-config','ai-config','security'].forEach(id => {
        const el = document.getElementById('settings-' + id);
        if (el) el.style.display = id === tabId ? 'block' : 'none';
    });
}
