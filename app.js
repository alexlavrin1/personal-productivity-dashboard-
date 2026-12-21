/* All names, companies, and activity in this demo are invented. */
const initial = {
  campaigns: [
    { name: 'Thoughtful introductions', person: 'Jamie Vale', company: 'Northstar Studio', stage: 'Ready to follow up', step: 1, paused: false },
    { name: 'Creative collaborators', person: 'Riley Finch', company: 'Willow Works', stage: 'Connection requested', step: 0, paused: false },
    { name: 'Community conversations', person: 'Taylor Reed', company: 'Brightfield Labs', stage: 'Replied', step: 2, paused: true }
  ],
  jobs: [
    { role: 'Product Designer', company: 'Juniper Labs', status: 'Researching', note: 'Explore the team and tailor the introduction.' },
    { role: 'Design Lead', company: 'Pebble & Pine', status: 'Applied', note: 'Application prepared and marked as submitted in the demo.' },
    { role: 'Senior Designer', company: 'Lumen Grove', status: 'Interview', note: 'Prepare examples of collaborative product work.' }
  ],
  memories: ['I enjoy turning complex workflows into clear, useful experiences.', 'My preferred writing style is warm, direct, and specific.'],
  draft: '', activity: ['A follow-up is ready to review for Jamie Vale.', 'A fictional application moved to interview.', 'Two notes are available in your central brain.']
};
const key = 'daybook-demo-v1';
let state;
try { state = JSON.parse(localStorage.getItem(key)) || structuredClone(initial); } catch { state = structuredClone(initial); }
let view = 'overview';
let expanded = null;
const content = document.querySelector('#content');
const escapeHtml = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const save = () => localStorage.setItem(key, JSON.stringify(state));
function toast(message) { const el = document.querySelector('#notice'); el.textContent = message; el.classList.add('show'); clearTimeout(toast.timer); toast.timer = setTimeout(() => el.classList.remove('show'), 3000); }
function heading(kicker, title, subtitle) { return `<div class="heading"><div><p class="eyebrow">${kicker}</p><h1>${title}</h1><p class="subtitle">${subtitle}</p></div><div class="heading-right">Your personal workspace &nbsp; ✳</div></div>`; }
function overview() {
  const ready = state.campaigns.filter(c => c.stage === 'Ready to follow up').length;
  return `${heading('YOUR WORKSPACE', 'A little more clarity, every day.', 'Your work, conversations, and next steps — all in one place.')}
  <div class="metrics"><div class="card metric"><div class="metric-label">ACTIVE CAMPAIGNS</div><div class="metric-number">${state.campaigns.filter(c => !c.paused).length}</div><div class="metric-note">Fictional outreach sequences</div></div><div class="card metric"><div class="metric-label">FOLLOW-UPS READY</div><div class="metric-number">${ready}</div><div class="metric-note">Waiting for your review</div></div><div class="card metric"><div class="metric-label">BRAIN NOTES</div><div class="metric-number">${state.memories.length}</div><div class="metric-note">Ideas to draw from</div></div><div class="card metric"><div class="metric-label">APPLICATIONS</div><div class="metric-number">${state.jobs.length}</div><div class="metric-note">Opportunities in your pipeline</div></div></div>
  <div class="grid"><section class="card panel"><div class="panel-head"><div><h2>Recent activity</h2><p class="description">A quick look at what’s happening.</p></div><span class="badge">LOCAL ONLY</span></div>${state.activity.slice(0,5).map((a,i)=>`<div class="activity"><span class="activity-icon">${['↗','▤','✳'][i%3]}</span><div><p><strong>${escapeHtml(a)}</strong></p><small>Demo activity</small></div></div>`).join('')}</section><section class="card panel"><div class="panel-head"><div><h2>Your next step</h2><p class="description">Make a little progress today.</p></div></div><div class="focus"><p class="eyebrow">A MOMENT FOR OUTREACH</p><h3>Keep the conversation going.</h3><p>Review a fictional follow-up and see how a campaign moves forward.</p><button class="primary" data-nav="outreach">Open outreach →</button></div><div class="quick">Capture a thought <button class="text-button" data-nav="brain">Open brain →</button></div><div class="quick">Review your opportunities <button class="text-button" data-nav="jobs">View jobs →</button></div></section></div>`;
}
function outreach() {
 return `${heading('BUILD MEANINGFUL CONNECTIONS','Outreach, made thoughtful.','Review fictional campaigns and simulate the next step in a sequence.')}<div class="list">${state.campaigns.map((c,i)=>`<article class="card item"><div><h3>${escapeHtml(c.name)}</h3><p>${escapeHtml(c.person)} · ${escapeHtml(c.company)} &nbsp; / &nbsp; Step ${c.step+1} of 3</p>${expanded===i?`<div class="detail"><strong>Sequence</strong><p>1. Introduce yourself → 2. Follow up → 3. Continue the conversation</p><p>Draft: “Hi ${escapeHtml(c.person.split(' ')[0])}, I enjoyed learning about your work. Would you be open to a short conversation?”</p><p>Simulation only: no message or connection request is sent.</p></div>`:''}</div><div class="item-actions"><span class="pill ${c.paused?'warm':''}">${escapeHtml(c.paused?'Paused':c.stage)}</span><button class="secondary" data-action="details" data-index="${i}">${expanded===i?'Close':'Review'}</button><button class="secondary" data-action="pause" data-index="${i}">${c.paused?'Resume':'Pause'}</button>${!c.paused&&c.step<2?`<button class="primary" data-action="advance" data-index="${i}">Simulate next step</button>`:''}</div></article>`).join('')}</div><p class="hint">Sequence progress and campaign status are saved in this browser only. Nothing is sent or scheduled.</p>`;
}
function brain() {
 return `${heading('YOUR CENTRAL BRAIN','Make room for your ideas.','Save context and turn it into a simple, editable draft.')}<div class="brain-layout"><section class="card form-card"><div class="panel-head"><div><h2>Memory</h2><p class="description">A little context to carry forward.</p></div><span class="badge">${state.memories.length} NOTES</span></div><div>${state.memories.map((m,i)=>`<div class="activity"><span class="activity-icon">✳</span><p>${escapeHtml(m)} <button class="text-button" data-action="remove-memory" data-index="${i}" aria-label="Remove note ${i+1}">Remove</button></p></div>`).join('')}</div><form id="memory-form"><label for="memory">Add a note</label><textarea id="memory" required maxlength="500" placeholder="A thought, preference, or piece of context…"></textarea><div class="form-actions"><button class="primary">Save note</button></div></form></section><section class="card form-card"><h2>Drafting desk</h2><p class="description">Create a starting point from your first saved note.</p><label for="topic">What are you writing about?</label><input id="topic" maxlength="120" placeholder="e.g. a new collaboration"><div class="form-actions"><button class="secondary" data-action="generate">Create sample draft</button></div><label for="draft">Your draft</label><textarea id="draft" placeholder="Your draft will appear here…">${escapeHtml(state.draft)}</textarea><div class="form-actions"><button class="primary" data-action="save-draft">Save draft</button></div><p class="hint">Draft generation uses a fixed local template, not an AI service. You can edit the result.</p></section></div>`;
}
function jobs() {
 return `${heading('YOUR NEXT CHAPTER','Opportunities in motion.','Keep a clear view of your fictional applications and next steps.')}<div class="list">${state.jobs.map((j,i)=>`<article class="card item"><div><h3>${escapeHtml(j.role)}</h3><p>${escapeHtml(j.company)} · ${escapeHtml(j.note)}</p></div><div class="item-actions"><span class="pill">${escapeHtml(j.status)}</span><button class="secondary" data-action="job-next" data-index="${i}">Move to next stage</button></div></article>`).join('')}</div><p class="section-label">ADD AN OPPORTUNITY</p><form id="job-form" class="card form-card"><div class="brain-layout"><div><label for="role">Role</label><input id="role" required maxlength="100" placeholder="e.g. Product Designer"></div><div><label for="company">Company</label><input id="company" required maxlength="100" placeholder="e.g. Juniper Labs"></div></div><div class="form-actions"><button class="primary">Add to pipeline</button><span class="hint">Tracking only; no application is submitted.</span></div></form>`;
}
function render() { document.querySelector('#breadcrumb').textContent = {overview:'Overview',outreach:'Outreach',brain:'Central brain',jobs:'Job applications'}[view]; document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('active',b.dataset.view===view)); content.innerHTML = ({overview,outreach,brain,jobs})[view](); }
document.addEventListener('click', e => {
 const button = e.target.closest('button'); if (!button) return;
 if (button.dataset.view || button.dataset.nav) { view = button.dataset.view || button.dataset.nav; expanded = null; render(); return; }
 const i = Number(button.dataset.index), action = button.dataset.action;
 if (action==='details') expanded = expanded===i ? null : i;
 if (action==='pause') { state.campaigns[i].paused = !state.campaigns[i].paused; toast('Campaign status updated locally.'); }
 if (action==='advance') { const c=state.campaigns[i]; c.step++; c.stage=c.step===1?'Ready to follow up':'Follow-up simulated'; state.activity.unshift(`A sequence step was simulated for ${c.person}.`); toast('Step simulated. No message was sent.'); }
 if (action==='remove-memory') state.memories.splice(i,1);
 if (action==='generate') { const topic=document.querySelector('#topic').value.trim() || 'a new opportunity'; const draft=`A thought on ${topic}:\n\n${state.memories[0] || 'I value thoughtful collaboration.'}\n\nI would love to explore what we could create together.`; document.querySelector('#draft').value=draft; toast('Sample draft created. Edit and save it when ready.'); return; }
 if (action==='save-draft') { state.draft=document.querySelector('#draft').value; toast('Draft saved in this browser.'); }
 if (action==='job-next') { const j=state.jobs[i]; const stages=['Researching','Applied','Interview','Offer']; j.status=stages[Math.min(stages.indexOf(j.status)+1,stages.length-1)]; state.activity.unshift(`${j.role} at ${j.company} moved to ${j.status}.`); toast('Application stage updated locally.'); }
 if (action) { save(); render(); }
});
document.addEventListener('submit', e => { e.preventDefault(); if(e.target.id==='memory-form'){ state.memories.push(document.querySelector('#memory').value.trim()); toast('Note saved in this browser.'); } if(e.target.id==='job-form'){ state.jobs.push({role:document.querySelector('#role').value.trim(),company:document.querySelector('#company').value.trim(),status:'Researching',note:'Research the role and plan your next step.'}); toast('Opportunity added locally.'); } save(); render(); });
render();
