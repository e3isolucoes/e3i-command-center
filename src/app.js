const PHASE_QUESTIONS = {
  Evidence: [
    'What real problem is being solved?',
    'What evidence proves this problem exists?',
    'Who is affected?',
    'What is the current impact?',
  ],
  Structure: [
    'Is the scope clear?',
    'Is the process mapped?',
    'Are acceptance criteria defined?',
    'Are dependencies identified?',
  ],
  Intelligence: [
    'Is there automation potential?',
    'Is there AI potential?',
    'Are data sources available?',
    'Are business rules defined?',
  ],
  Impact: [
    'What metric will prove success?',
    'What is the expected gain?',
    'How will before and after be measured?',
    'Who approves the delivery?',
  ],
};

const STATUSES = ['pending', 'partial', 'approved', 'rejected'];
const COMPLETED_STATUS = 'approved';
const ANSWERED_STATUSES = ['partial', 'approved', 'rejected'];
const STORAGE_KEY = 'e3i-demand-validations';

const createValidations = () =>
  Object.entries(PHASE_QUESTIONS).flatMap(([phase, questions]) =>
    questions.map((question, index) => ({
      id: `${phase.toLowerCase()}-${index + 1}`,
      phase,
      question,
      status: 'pending',
      answer: '',
    })),
  );

const defaultDemand = {
  id: 'DM-1042',
  title: 'Reduce manual onboarding checks',
  owner: 'Operations Excellence',
  stage: 'Discovery',
  summary:
    'Demand to streamline customer onboarding review work while preserving auditability and business control.',
  validations: createValidations(),
};

let demand = loadDemand();
let activeTab = 'validations';

function loadDemand() {
  const storedDemand = window.localStorage.getItem(STORAGE_KEY);
  if (!storedDemand) return defaultDemand;

  try {
    const parsedDemand = JSON.parse(storedDemand);
    const validationById = new Map(parsedDemand.validations?.map((item) => [item.id, item]));
    return {
      ...defaultDemand,
      ...parsedDemand,
      validations: createValidations().map((item) => ({ ...item, ...validationById.get(item.id) })),
    };
  } catch {
    return defaultDemand;
  }
}

function saveDemand() {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(demand));
}

function phaseProgress(phase) {
  const phaseItems = demand.validations.filter((item) => item.phase === phase);
  const completed = phaseItems.filter(
    (item) => item.status === COMPLETED_STATUS && item.answer.trim().length > 0,
  ).length;
  return Math.round((completed / phaseItems.length) * 100);
}

function missingItems() {
  return demand.validations.filter(
    (item) => !ANSWERED_STATUSES.includes(item.status) || item.answer.trim().length === 0,
  );
}

function overallProgress() {
  const completed = demand.validations.filter(
    (item) => item.status === COMPLETED_STATUS && item.answer.trim().length > 0,
  ).length;
  return Math.round((completed / demand.validations.length) * 100);
}

function saveValidationAnswer(id, answer) {
  demand = {
    ...demand,
    validations: demand.validations.map((item) => (item.id === id ? { ...item, answer } : item)),
  };
  saveDemand();
}

function updateValidation(id, updates) {
  demand = {
    ...demand,
    validations: demand.validations.map((item) => (item.id === id ? { ...item, ...updates } : item)),
  };
  saveDemand();
  render();
}

function render() {
  const app = document.querySelector('#app');
  const missing = missingItems();
  const progress = overallProgress();

  app.innerHTML = `
    <main class="page-shell">
      <section class="demand-header">
        <div>
          <span class="eyebrow">Demand detail</span>
          <h1>${demand.title}</h1>
          <p>${demand.summary}</p>
        </div>
        <dl class="meta-grid">
          <div><dt>ID</dt><dd>${demand.id}</dd></div>
          <div><dt>Owner</dt><dd>${demand.owner}</dd></div>
          <div><dt>Stage</dt><dd>${demand.stage}</dd></div>
          <div><dt>E3I ready</dt><dd>${progress}%</dd></div>
        </dl>
      </section>
      <nav class="tabs" aria-label="Demand sections">
        <button class="${activeTab === 'overview' ? 'active' : ''}" data-tab="overview">Overview</button>
        <button class="${activeTab === 'validations' ? 'active' : ''}" data-tab="validations">Validations</button>
      </nav>
      ${activeTab === 'overview' ? renderOverview() : renderValidations(missing, progress)}
    </main>`;

  app.querySelectorAll('[data-tab]').forEach((button) => {
    button.addEventListener('click', () => {
      activeTab = button.dataset.tab;
      render();
    });
  });

  app.querySelectorAll('[data-status-id]').forEach((select) => {
    select.addEventListener('change', (event) => updateValidation(select.dataset.statusId, { status: event.target.value }));
  });

  app.querySelectorAll('[data-answer-id]').forEach((textarea) => {
    textarea.addEventListener('input', (event) => saveValidationAnswer(textarea.dataset.answerId, event.target.value));
    textarea.addEventListener('blur', render);
  });
}

function renderOverview() {
  return '<section class="card"><h2>Overview</h2><p>Use the Validations tab to complete Evidence, Structure, Intelligence and Impact before this demand advances.</p></section>';
}

function renderValidations(missing, progress) {
  return `
    <section class="validations-layout">
      <aside class="card readiness-card">
        <h2>Validation progress</h2>
        <div class="overall-meter"><span style="width: ${progress}%"></span></div>
        <strong>${progress}% approved</strong>
        <p>${missing.length === 0 ? 'All E3I validation answers are complete and approved.' : `${missing.length} validation item${missing.length === 1 ? '' : 's'} must be answered or approved before advancement.`}</p>
        <h3>Missing before advance</h3>
        <ul class="missing-list">${missing.length === 0 ? '<li>No missing validation items.</li>' : missing.map((item) => `<li><b>${item.phase}:</b> ${item.question}</li>`).join('')}</ul>
      </aside>
      <div class="phase-stack">${Object.keys(PHASE_QUESTIONS).map(renderPhase).join('')}</div>
    </section>`;
}

function renderPhase(phase) {
  const progress = phaseProgress(phase);
  const questions = demand.validations.filter((item) => item.phase === phase);
  return `
    <section class="card phase-card">
      <header class="phase-header">
        <div><span class="eyebrow">E3I phase</span><h2>${phase}</h2></div>
        <div class="phase-progress" aria-label="${phase} completion ${progress}%"><span>${progress}%</span><div><i style="width: ${progress}%"></i></div></div>
      </header>
      ${questions.map(renderQuestion).join('')}
    </section>`;
}

function renderQuestion(item) {
  return `
    <article class="question-row ${item.status}">
      <label for="${item.id}-answer">${item.question}</label>
      <div class="question-controls">
        <select data-status-id="${item.id}" aria-label="Status for ${item.question}">
          ${STATUSES.map((status) => `<option value="${status}" ${status === item.status ? 'selected' : ''}>${status}</option>`).join('')}
        </select>
        <textarea id="${item.id}-answer" data-answer-id="${item.id}" placeholder="Add validation evidence, decision notes, or delivery criteria...">${item.answer}</textarea>
      </div>
    </article>`;
}

render();
