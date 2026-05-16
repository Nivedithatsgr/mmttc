/* ── MMTTC Data Collection Portal — script.js ── */

/* ════════════════════════════
   WIZARD NAVIGATION
════════════════════════════ */
let cur = 0;
const T = 5;

const tabs  = document.querySelectorAll('.tab');
const dots  = document.querySelectorAll('.dot');
const bkBtn = document.getElementById('bk');
const nxBtn = document.getElementById('nx');
const sl    = document.getElementById('sl');

function goTo(i) {
  if (i < 0 || i >= T) return;
  document.getElementById('s' + cur).classList.remove('active');
  cur = i;
  document.getElementById('s' + cur).classList.add('active');

  tabs.forEach((t, x) => {
    t.classList.remove('active', 'done');
    if (x === i)      t.classList.add('active');
    else if (x < i)   t.classList.add('done');
  });

  dots.forEach((d, x) => {
    d.classList.remove('active', 'done');
    if (x === i)      d.classList.add('active');
    else if (x < i)   d.classList.add('done');
  });

  sl.textContent   = i + 1;
  bkBtn.disabled   = i === 0;

  if (i === T - 1) {
    nxBtn.textContent      = 'Submit ↗';
    nxBtn.style.background = 'var(--blue)';
    nxBtn.onclick          = submit;
  } else {
    nxBtn.textContent      = 'Next →';
    nxBtn.style.background = '';
    nxBtn.onclick          = nxt;
  }

  document.querySelector('.content').scrollTop = 0;
}

function nxt()  { if (cur < T - 1) goTo(cur + 1); }
function prev() { if (cur > 0)     goTo(cur - 1); }


/* ════════════════════════════
   HELPERS
════════════════════════════ */
function td(id, v) {
  const el = document.getElementById(id);
  if (!el) return;
  el.style.opacity       = v === 'yes' ? '1'    : '0.35';
  el.style.pointerEvents = v === 'yes' ? 'auto' : 'none';
}

function showToast(msg, icon = '✓', d = 3000) {
  const t = document.getElementById('toast');
  document.getElementById('tm').textContent = msg;
  document.getElementById('ti').textContent = icon;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), d);
}

function saveDraft() { showToast('Draft saved successfully', '💾'); }
function submit()    { showToast('Form submitted to UGC MMTTC Portal!', '✓', 4000); }


/* ════════════════════════════
   COURSE CARDS
════════════════════════════ */
let cc = 0;

const SBJ = [
  "Arts & Humanities","Biological Sciences","Chemistry","Commerce",
  "Computer Science","Economics","Education","Engineering",
  "Environmental Science","Geography","History","Law","Life Sciences",
  "Management","Mathematics","Medicine","Philosophy","Physics",
  "Political Science","Psychology","Social Sciences","Sociology",
  "Statistics","Zoology","Other"
];

function mso() {
  return `<option value="">— Subject —</option>` +
    SBJ.map(s => `<option>${s}</option>`).join('');
}

function yo(from = 2000) {
  let o = `<option value="">— Year —</option>`;
  for (let y = from; y <= 2025; y++) o += `<option>${y}</option>`;
  return o;
}

function no(max, label = '— Select —') {
  let o = `<option value="">${label}</option>`;
  for (let i = 1; i <= max; i++) o += `<option>${i}</option>`;
  return o;
}

function calcDur(id) {
  const f = document.getElementById(id + '_f')?.value;
  const t = document.getElementById(id + '_t')?.value;
  const d = document.getElementById(id + '_d');
  if (f && t && d) {
    const v = Math.ceil((new Date(t) - new Date(f)) / 86400000);
    d.value = v > 0 ? v : '';
  }
}

function addCourse() {
  cc++;
  const id  = 'c' + cc;
  const con = document.getElementById('cCon');
  const el  = document.createElement('div');
  el.className = 'cc';
  el.id = id;

  el.innerHTML = `
    <div class="cc-h">
      <div class="cc-t"><span class="cbg">Course ${cc}</span> Course Entry #${cc}</div>
      <button class="rm-btn" onclick="rmC('${id}')">✕ Remove</button>
    </div>
    <div class="cc-b">

      <div class="fg">
        <div class="fgrp"><label class="lbl">Year</label><select>${yo()}</select></div>
        <div class="fgrp"><label class="lbl">Course Type</label>
          <select>
            <option value="">— Select Type —</option>
            <option>Refresher Course</option>
            <option>Orientation Course</option>
            <option>Short Term Course</option>
            <option>Faculty Induction Programme (FIP)</option>
            <option>Faculty Development Programme (FDP)</option>
            <option>NEP Orientation Programme</option>
            <option>Workshop</option>
          </select>
        </div>
        <div class="fgrp"><label class="lbl">Course Code</label><input type="text" placeholder="e.g. MMC-RC-2024-001"></div>
        <div class="fgrp"><label class="lbl">Course Title</label><input type="text" placeholder="Full title of the course"></div>
      </div>

      <div class="ss">
        <div class="ss-lbl">Duration & Period</div>
        <div class="fg c3">
          <div class="fgrp"><label class="lbl">From Date</label><input type="date" id="${id}_f" onchange="calcDur('${id}')"></div>
          <div class="fgrp"><label class="lbl">To Date</label><input type="date" id="${id}_t" onchange="calcDur('${id}')"></div>
          <div class="fgrp">
            <label class="lbl">Duration (Days)</label>
            <input type="number" id="${id}_d" placeholder="Auto-calculated" class="af" readonly>
            <p class="fh">Auto-filled from dates above</p>
          </div>
        </div>
      </div>

      <div class="ss">
        <div class="ss-lbl">Subject & Coordinator</div>
        <div class="fg c3">
          <div class="fgrp"><label class="lbl">Subject 1</label><select>${mso()}</select></div>
          <div class="fgrp"><label class="lbl">Subject 2</label><select>${mso()}</select></div>
          <div class="fgrp"><label class="lbl">Subject 3</label><select>${mso()}</select></div>
        </div>
        <div class="fg" style="margin-top:12px">
          <div class="fgrp"><label class="lbl">Coordinator Name</label><input type="text" placeholder="Coordinator name"></div>
          <div class="fgrp"><label class="lbl">Department</label><input type="text" placeholder="Department"></div>
          <div class="fgrp"><label class="lbl">Qualification</label>
            <select>
              <option value="">— Select —</option>
              <option>PhD</option><option>Professor</option>
              <option>Associate Professor</option><option>Assistant Professor</option>
              <option>MTech</option><option>MSc</option>
            </select>
          </div>
          <div class="fgrp"><label class="lbl">Eligibility Criteria</label><input type="text" placeholder="e.g. UG/PG Faculty, Research Scholars"></div>
        </div>
      </div>

      <div class="ss">
        <div class="ss-lbl">Participants</div>
        <div class="pgrid">
          <div class="fgrp"><label class="lbl">Total Participants</label><select>${no(100,'— Total —')}</select></div>
          <div class="fgrp"><label class="lbl">Outside University</label><select>${no(100,'— Count —')}</select></div>
          <div class="fgrp"><label class="lbl">Outside State</label><select>${no(100,'— Count —')}</select></div>
          <div class="fgrp"><label class="lbl">Outside India</label><select>${no(100,'— Count —')}</select></div>
        </div>
        <div class="fg" style="margin-top:12px">
          <div class="fgrp"><label class="lbl">Faculty Members Participated</label><input type="number" placeholder="Number" min="0"></div>
          <div class="fgrp"><label class="lbl">Mode</label>
            <div class="rg">
              <label class="ro"><input type="radio" name="m_${id}" value="Online"><span class="rd"></span> Online</label>
              <label class="ro"><input type="radio" name="m_${id}" value="Offline"><span class="rd"></span> Offline</label>
              <label class="ro"><input type="radio" name="m_${id}" value="Hybrid"><span class="rd"></span> Hybrid</label>
            </div>
          </div>
        </div>
      </div>

      <div class="ss">
        <div class="ss-lbl">Financial & Publications</div>
        <div class="fg c3">
          <div class="fgrp"><label class="lbl">Funding Source</label>
            <select>
              <option value="">— Source —</option>
              <option>Government</option><option>Private</option>
              <option>Trust</option><option>UGC Grant</option><option>Self-funded</option>
            </select>
          </div>
          <div class="fgrp"><label class="lbl">Expenditure (Rs.)</label><input type="text" placeholder="Total expenditure"></div>
          <div class="fgrp"><label class="lbl">Publications (if any)</label><input type="text" placeholder="No. of publications or titles"></div>
        </div>
        <div class="fg c1" style="margin-top:12px">
          <div class="fgrp"><label class="lbl">Feedback Form Upload</label>
            <div class="fu">
              <input type="file" accept=".pdf,.doc,.docx,.xlsx">
              <div class="fu-ic">📎</div>
              <div class="fu-tx"><strong>Click to upload</strong> feedback form<br><span style="font-size:11px">PDF, DOC, DOCX, XLSX accepted</span></div>
            </div>
          </div>
        </div>
      </div>

    </div>
  `;

  con.appendChild(el);
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function rmC(id) {
  const el = document.getElementById(id);
  if (el) {
    el.style.transition = 'all .2s';
    el.style.opacity    = '0';
    el.style.transform  = 'scale(.97)';
    setTimeout(() => el.remove(), 200);
  }
}


/* ════════════════════════════
   INIT
════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {

  // Year of Establishment dropdown
  const ys = document.getElementById('yearEst');
  for (let y = 1980; y <= 2025; y++) {
    const o = document.createElement('option');
    o.value = o.textContent = y;
    ys.appendChild(o);
  }

  // Infrastructure dropdowns
  [
    { id: 'nCls',  max: 30  },
    { id: 'nLab',  max: 20  },
    { id: 'nProj', max: 20  },
    { id: 'nStf',  max: 50  },
    { id: 'nRms',  max: 100 },
    { id: 'nCap',  max: 200 },
  ].forEach(({ id, max }) => {
    const s = document.getElementById(id);
    if (!s) return;
    for (let i = 0; i <= max; i++) {
      const o = document.createElement('option');
      o.value = o.textContent = i;
      s.appendChild(o);
    }
  });

  // Add first course card by default
  addCourse();
});