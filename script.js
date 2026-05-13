/* ── MMTTC Data Collection Portal — script.js ── */

let courseCount = 0;

const SUBJECTS = [
  "Arts & Humanities", "Biological Sciences", "Chemistry", "Commerce",
  "Computer Science", "Economics", "Education", "Engineering",
  "Environmental Science", "Geography", "History", "Law", "Life Sciences",
  "Management", "Mathematics", "Medicine", "Philosophy", "Physics",
  "Political Science", "Psychology", "Social Sciences", "Sociology",
  "Statistics", "Zoology", "Other"
];

/* ── Helpers ── */
function makeSubjectOptions() {
  return `<option value="">— Select Subject —</option>` +
    SUBJECTS.map(s => `<option>${s}</option>`).join('');
}

function yearOptions(from = 2000) {
  let opts = `<option value="">— Year —</option>`;
  for (let y = from; y <= 2025; y++) opts += `<option>${y}</option>`;
  return opts;
}

function numOptions(max, label = "— Select —") {
  let opts = `<option value="">${label}</option>`;
  for (let i = 1; i <= max; i++) opts += `<option>${i}</option>`;
  return opts;
}

/* ── Toggle conditional date field ── */
function toggleDate(elId, val) {
  const el = document.getElementById(elId);
  if (!el) return;
  el.style.opacity      = val === 'yes' ? '1'    : '0.35';
  el.style.pointerEvents = val === 'yes' ? 'auto' : 'none';
}

/* ── Auto-calculate course duration ── */
function calcDuration(id) {
  const from = document.getElementById(`${id}_from`)?.value;
  const to   = document.getElementById(`${id}_to`)?.value;
  const dur  = document.getElementById(`${id}_dur`);
  if (from && to && dur) {
    const days = Math.ceil((new Date(to) - new Date(from)) / (1000 * 60 * 60 * 24));
    dur.value = days > 0 ? days : '';
  }
}

/* ── Add a new course card ── */
function addCourse() {
  courseCount++;
  const id        = `course_${courseCount}`;
  const container = document.getElementById('coursesContainer');

  const card = document.createElement('div');
  card.className = 'course-card';
  card.id        = id;

  card.innerHTML = `
    <div class="course-card-head">
      <div class="course-card-title">
        <span class="course-badge">Course ${courseCount}</span>
        Course Entry #${courseCount}
      </div>
      <button type="button" class="btn-remove-course" onclick="removeCourse('${id}')">✕ Remove</button>
    </div>
    <div class="course-card-body">
      <div class="form-grid">
        <div class="form-group">
          <label class="form-label">Year</label>
          <select>${yearOptions(2000)}</select>
        </div>
        <div class="form-group">
          <label class="form-label">Course Type</label>
          <select>
            <option value="">— Select Course Type —</option>
            <option>Refresher Course</option>
            <option>Orientation Course</option>
            <option>Short Term Course</option>
            <option>Faculty Induction Programme (FIP)</option>
            <option>Faculty Development Programme (FDP)</option>
            <option>NEP Orientation Programme</option>
            <option>Workshop</option>
          </select>
        </div>
        <div class="form-group">
          <label class="form-label">Course Code</label>
          <input type="text" placeholder="e.g. MMC-RC-2024-001">
        </div>
        <div class="form-group">
          <label class="form-label">Course Title</label>
          <input type="text" placeholder="Full title of the course">
        </div>
      </div>

      <div class="sub-section">
        <div class="sub-label">Duration & Period</div>
        <div class="form-grid cols-3">
          <div class="form-group">
            <label class="form-label">From Date</label>
            <input type="date" id="${id}_from" onchange="calcDuration('${id}')">
          </div>
          <div class="form-group">
            <label class="form-label">To Date</label>
            <input type="date" id="${id}_to" onchange="calcDuration('${id}')">
          </div>
          <div class="form-group">
            <label class="form-label">Duration (Days)</label>
            <input type="number" id="${id}_dur" placeholder="Auto-calculated" class="auto-fill" readonly>
            <p class="field-hint">Auto-filled from dates</p>
          </div>
        </div>
      </div>

      <div class="sub-section">
        <div class="sub-label">Subject & Coordinator</div>
        <div class="form-grid cols-3">
          <div class="form-group">
            <label class="form-label">Subject 1</label>
            <select>${makeSubjectOptions()}</select>
          </div>
          <div class="form-group">
            <label class="form-label">Subject 2</label>
            <select>${makeSubjectOptions()}</select>
          </div>
          <div class="form-group">
            <label class="form-label">Subject 3</label>
            <select>${makeSubjectOptions()}</select>
          </div>
        </div>
        <div class="form-grid" style="margin-top:16px;">
          <div class="form-group">
            <label class="form-label">Coordinator Name</label>
            <input type="text" placeholder="Course coordinator name">
          </div>
          <div class="form-group">
            <label class="form-label">Department</label>
            <input type="text" placeholder="Department">
          </div>
          <div class="form-group">
            <label class="form-label">Coordinator Qualification</label>
            <select>
              <option value="">— Select —</option>
              <option>PhD</option>
              <option>Professor</option>
              <option>Associate Professor</option>
              <option>Assistant Professor</option>
              <option>MTech</option>
              <option>MSc</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Eligibility Criteria</label>
            <input type="text" placeholder="e.g. UG/PG Faculty, Research Scholars">
          </div>
        </div>
      </div>

      <div class="sub-section">
        <div class="sub-label">Participants</div>
        <div class="participant-grid">
          <div class="form-group">
            <label class="form-label">Total Participants</label>
            <select>${numOptions(100, '— Total —')}</select>
          </div>
          <div class="form-group">
            <label class="form-label">Outside University</label>
            <select>${numOptions(100, '— Count —')}</select>
          </div>
          <div class="form-group">
            <label class="form-label">Outside State</label>
            <select>${numOptions(100, '— Count —')}</select>
          </div>
          <div class="form-group">
            <label class="form-label">Outside India</label>
            <select>${numOptions(100, '— Count —')}</select>
          </div>
        </div>
        <div class="form-grid" style="margin-top:14px;">
          <div class="form-group">
            <label class="form-label">Faculty Members Participated</label>
            <input type="number" placeholder="Number" min="0">
          </div>
          <div class="form-group">
            <label class="form-label">Mode</label>
            <div class="radio-group">
              <label class="radio-option">
                <input type="radio" name="mode_${id}" value="Online">
                <span class="radio-dot"></span> Online
              </label>
              <label class="radio-option">
                <input type="radio" name="mode_${id}" value="Offline">
                <span class="radio-dot"></span> Offline
              </label>
              <label class="radio-option">
                <input type="radio" name="mode_${id}" value="Hybrid">
                <span class="radio-dot"></span> Hybrid
              </label>
            </div>
          </div>
        </div>
      </div>

      <div class="sub-section">
        <div class="sub-label">Financial & Publications</div>
        <div class="form-grid cols-3">
          <div class="form-group">
            <label class="form-label">Funding Source</label>
            <select>
              <option value="">— Source —</option>
              <option>Government</option>
              <option>Private</option>
              <option>Trust</option>
              <option>UGC Grant</option>
              <option>Self-funded</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Expenditure (Rs.)</label>
            <input type="text" placeholder="Total expenditure">
          </div>
          <div class="form-group">
            <label class="form-label">Publications (if any)</label>
            <input type="text" placeholder="No. of publications or titles">
          </div>
        </div>
        <div class="form-grid cols-1" style="margin-top:16px;">
          <div class="form-group">
            <label class="form-label">Feedback Form</label>
            <div class="file-upload-area">
              <input type="file" accept=".pdf,.doc,.docx,.xlsx">
              <div class="file-upload-icon">📎</div>
              <div class="file-upload-text">
                <strong>Click to upload</strong> or drag & drop feedback form<br>
                <span style="font-size:11px;">PDF, DOC, DOCX, XLSX accepted</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

  container.appendChild(card);
  card.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

/* ── Remove a course card ── */
function removeCourse(id) {
  const el = document.getElementById(id);
  if (el) {
    el.style.opacity    = '0';
    el.style.transform  = 'scale(0.97)';
    el.style.transition = 'all 0.2s';
    setTimeout(() => el.remove(), 200);
  }
}

/* ── Toast notification ── */
function showToast(msg, icon = '✓', duration = 3000) {
  const t = document.getElementById('toast');
  document.getElementById('toastMsg').textContent  = msg;
  document.getElementById('toastIcon').textContent = icon;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), duration);
}

function saveDraft()   { showToast('Draft saved successfully', '💾'); }
function previewForm() { showToast('Preview mode — coming soon', '👁'); }

function handleSubmit(e) {
  e.preventDefault();
  showToast('Form submitted to UGC MMTTC Portal!', '✓', 4000);
}

/* ── Scroll to section (progress bar click) ── */
function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const headerH = document.querySelector('.site-header').offsetHeight;
  const top = el.getBoundingClientRect().top + window.scrollY - headerH - 16;
  window.scrollTo({ top, behavior: 'smooth' });
}

/* ── Scroll spy — syncs sidebar + progress bar ── */
const SECTIONS  = ['sec-general', 'sec-director', 'sec-infra', 'sec-courses', 'sec-impact'];
const navLinks  = document.querySelectorAll('.sidebar-nav a');
const progSteps = document.querySelectorAll('.prog-step');

window.addEventListener('scroll', () => {
  const headerH = document.querySelector('.site-header').offsetHeight;
  let cur = '';

  SECTIONS.forEach(id => {
    const el = document.getElementById(id);
    if (el && window.scrollY >= el.offsetTop - headerH - 32) cur = id;
  });

  // Sidebar
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + cur);
  });

  // Progress bar
  const curIdx = SECTIONS.indexOf(cur);
  progSteps.forEach((s, i) => {
    s.classList.remove('active', 'done');
    if (i === curIdx)       s.classList.add('active');
    else if (i < curIdx)    s.classList.add('done');
  });
});

/* ── Init: populate year dropdowns & add first course ── */
document.addEventListener('DOMContentLoaded', () => {
  // Year of Establishment dropdown
  const yearSel = document.getElementById('yearEstablished');
  if (yearSel) {
    for (let y = 1980; y <= 2025; y++) {
      const opt = document.createElement('option');
      opt.value = opt.textContent = y;
      yearSel.appendChild(opt);
    }
  }

  // Infrastructure dropdowns populated by ID
  const ddConfig = [
    { id: 'numClassrooms',   max: 30 },
    { id: 'numLabs',         max: 20 },
    { id: 'numProjectors',   max: 20 },
    { id: 'numStaff',        max: 50 },
    { id: 'numRooms',        max: 100 },
    { id: 'numStayCapacity', max: 200 },
  ];
  ddConfig.forEach(({ id, max }) => {
    const sel = document.getElementById(id);
    if (!sel) return;
    for (let i = 0; i <= max; i++) {
      const opt = document.createElement('option');
      opt.value = opt.textContent = i;
      sel.appendChild(opt);
    }
  });

  addCourse();
});
