import {
  RELATIONSHIP_LABELS,
  RELATIONSHIP_TYPES,
  addRelationship,
  getDemandRelationships,
  isDemandBlocked,
  relationshipSummary,
  removeRelationship,
} from './relationships.js';

const DEMANDS = [
  { id: 'DM-101', title: 'Real-time fleet overview', status: 'In discovery' },
  { id: 'DM-102', title: 'Offline incident capture', status: 'Planned' },
  { id: 'DM-103', title: 'Automated compliance evidence', status: 'In delivery' },
  { id: 'DM-104', title: 'Partner API event feed', status: 'Backlog' },
];

const STORAGE_KEY = 'e3i-demand-relationships';
let selectedDemandId = DEMANDS[0].id;
let relationships = loadRelationships();

function loadRelationships() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
  } catch (_error) {
    return [];
  }
}

function persistRelationships() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(relationships));
}

function demandById(id) {
  return DEMANDS.find((demand) => demand.id === id);
}

function renderDemandList() {
  const list = document.querySelector('#demand-list');
  list.innerHTML = '';

  DEMANDS.forEach((demand) => {
    const button = document.createElement('button');
    button.className = `demand-list-item ${demand.id === selectedDemandId ? 'active' : ''} ${
      isDemandBlocked(demand.id, relationships) ? 'blocked' : ''
    }`;
    button.type = 'button';
    button.innerHTML = `<strong>${demand.id}</strong><span>${demand.title}</span>`;
    button.addEventListener('click', () => {
      selectedDemandId = demand.id;
      render();
    });
    list.append(button);
  });
}

function renderHeader() {
  const demand = demandById(selectedDemandId);
  const summary = relationshipSummary(selectedDemandId, relationships);
  const blocked = isDemandBlocked(selectedDemandId, relationships);

  document.querySelector('#demand-title').textContent = `${demand.id}: ${demand.title}`;
  document.querySelector('#demand-status').textContent = demand.status;
  document.querySelector('#relationship-summary').textContent = `${summary.total} total relationship${
    summary.total === 1 ? '' : 's'
  } • ${summary.outboundCount} outbound • ${summary.inboundCount} inbound`;

  const warning = document.querySelector('#blocked-warning');
  warning.hidden = !blocked;
  warning.textContent = blocked
    ? `Blocked: ${summary.blockers} demand${summary.blockers === 1 ? '' : 's'} block this work.`
    : '';
}

function renderRelationshipForm() {
  const demandSelect = document.querySelector('#target-demand');
  demandSelect.innerHTML = DEMANDS.filter((demand) => demand.id !== selectedDemandId)
    .map((demand) => `<option value="${demand.id}">${demand.id} — ${demand.title}</option>`)
    .join('');

  const typeSelect = document.querySelector('#relationship-type');
  typeSelect.innerHTML = RELATIONSHIP_TYPES.map(
    (type) => `<option value="${type}">${RELATIONSHIP_LABELS[type]}</option>`,
  ).join('');
}

function relationshipCard(relationship, direction) {
  const relatedId = direction === 'outbound' ? relationship.targetId : relationship.sourceId;
  const relatedDemand = demandById(relatedId);
  const article = document.createElement('article');
  article.className = `relationship-card ${relationship.type === 'blocks' ? 'blocks' : ''}`;
  article.innerHTML = `
    <div>
      <span class="relationship-type">${RELATIONSHIP_LABELS[relationship.type]}</span>
      <h4>${relatedDemand.id}: ${relatedDemand.title}</h4>
      <p>${direction === 'outbound' ? 'This demand relates to' : 'Related demand points to'} ${relatedDemand.id}</p>
    </div>
    <button type="button" class="remove-relationship" aria-label="Remove relationship">Remove</button>
  `;
  article.querySelector('button').addEventListener('click', () => {
    relationships = removeRelationship(relationships, relationship.id);
    persistRelationships();
    render();
  });
  return article;
}

function renderRelationships() {
  const { outbound, inbound } = getDemandRelationships(selectedDemandId, relationships);
  const outboundList = document.querySelector('#outbound-relationships');
  const inboundList = document.querySelector('#inbound-relationships');

  outboundList.innerHTML = '';
  inboundList.innerHTML = '';

  if (outbound.length === 0) {
    outboundList.innerHTML = '<p class="empty-state">No outbound relationships yet.</p>';
  } else {
    outbound.forEach((relationship) => outboundList.append(relationshipCard(relationship, 'outbound')));
  }

  if (inbound.length === 0) {
    inboundList.innerHTML = '<p class="empty-state">No inbound relationships yet.</p>';
  } else {
    inbound.forEach((relationship) => inboundList.append(relationshipCard(relationship, 'inbound')));
  }
}

function render() {
  renderDemandList();
  renderHeader();
  renderRelationshipForm();
  renderRelationships();
}

document.querySelector('#relationship-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  relationships = addRelationship(relationships, {
    sourceId: selectedDemandId,
    targetId: formData.get('targetDemand'),
    type: formData.get('relationshipType'),
  });
  persistRelationships();
  render();
});

render();
