// DPI Pyramid - main app

function escapeHtml(str) {
  if (str == null) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

// ============ Render the pyramid ============
const pyramidEl = document.getElementById('pyramid');

PYRAMID_DATA.layers.forEach((layer, idx) => {
  const wrapper = document.createElement('div');
  wrapper.className = 'layer-wrapper';

  const layerDiv = document.createElement('div');
  layerDiv.className = `layer layer-${layer.id}`;
  layerDiv.style.width = layer.width + '%';
  layerDiv.style.minWidth = '300px';

  // Header
  const header = document.createElement('div');
  header.className = 'layer-header';
  header.innerHTML = `
    <div class="layer-title-group">
      <div class="layer-category">${escapeHtml(layer.category)}</div>
      <div class="layer-subtitle">${escapeHtml(layer.subtitle)}</div>
    </div>
  `;
  layerDiv.appendChild(header);

  // Nodes
  const nodesRow = document.createElement('div');
  nodesRow.className = 'nodes-row';
  layer.nodes.forEach(node => {
    const nodeEl = document.createElement('div');
    nodeEl.className = 'node';
    nodeEl.setAttribute('data-node-id', node.id);
    nodeEl.innerHTML = `
      <div class="node-name">${escapeHtml(node.name)}</div>
      ${node.detail ? `<div class="node-detail">${escapeHtml(node.detail)}</div>` : ''}
    `;
    nodeEl.addEventListener('click', () => openNodeModal(node.id));
    nodesRow.appendChild(nodeEl);
  });
  layerDiv.appendChild(nodesRow);

  // Quote
  const quote = PYRAMID_DATA.quotes[layer.id];
  if (quote) {
    const quoteEl = document.createElement('div');
    quoteEl.className = 'layer-quote';
    quoteEl.innerHTML = `
      "${escapeHtml(quote.text)}"
      <span class="quote-attr">— ${escapeHtml(quote.attr)}</span>
    `;
    layerDiv.appendChild(quoteEl);
  }

  wrapper.appendChild(layerDiv);
  pyramidEl.appendChild(wrapper);

  // Down-pointing arrow between layers (flow goes from funders at top to citizens at bottom)
  if (idx < PYRAMID_DATA.layers.length - 1) {
    const arrow = document.createElement('div');
    arrow.className = 'flow-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '▼';
    pyramidEl.appendChild(arrow);
  }
});

// ============ Harms ============
const harmsList = document.getElementById('harms-list');
PYRAMID_DATA.harms.forEach(harm => {
  const chip = document.createElement('div');
  chip.className = 'harm-chip';
  chip.textContent = harm.label;
  chip.addEventListener('click', () => openHarmModal(harm.id));
  harmsList.appendChild(chip);
});

// ============ Agendas ============
const agendaList = document.getElementById('agenda-list');
PYRAMID_DATA.agendas.forEach(agenda => {
  const card = document.createElement('div');
  card.className = 'agenda-card';
  card.innerHTML = `
    <div class="agenda-title">${escapeHtml(agenda.title)}</div>
    <div class="agenda-summary">${escapeHtml(agenda.summary)}</div>
  `;
  card.addEventListener('click', () => openAgendaModal(agenda.id));
  agendaList.appendChild(card);
});

// ============ Trajectories ============
const trajectoryGrid = document.getElementById('trajectory-grid');
if (trajectoryGrid && PYRAMID_DATA.trajectories) {
  PYRAMID_DATA.trajectories.forEach(t => {
    const card = document.createElement('div');
    card.className = 'trajectory-card';
    card.innerHTML = `
      <div class="trajectory-title">${escapeHtml(t.title)}</div>
      <div class="trajectory-summary">${escapeHtml(t.summary)}</div>
    `;
    card.addEventListener('click', () => openTrajectoryModal(t.id));
    trajectoryGrid.appendChild(card);
  });
}

// ============ Ideology strip ============
const ideologyGrid = document.getElementById('ideology-grid');
PYRAMID_DATA.funderIdeologies.forEach(item => {
  const cell = document.createElement('div');
  cell.className = 'ideology-cell';
  cell.innerHTML = `
    <div class="name">${escapeHtml(item.label)}</div>
    <div class="desc">${escapeHtml(item.ideology)}</div>
  `;
  ideologyGrid.appendChild(cell);
});

// ============ Modal logic ============
const modalBackdrop = document.getElementById('modal-backdrop');
const modalContent = document.getElementById('modal-content');
const modalClose = document.getElementById('modal-close');

function showModal(html) {
  modalContent.innerHTML = html;
  modalBackdrop.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalBackdrop.classList.remove('open');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

function renderSourcesList(sources) {
  if (!sources || !sources.length) return '';
  let html = `<h3>Sources</h3><div class="modal-sources">`;
  sources.forEach(s => {
    html += `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener">${escapeHtml(s.label)} ↗</a>`;
  });
  html += `</div>`;
  return html;
}

function renderQuoteBlock(quote) {
  if (!quote) return '';
  return `
    <div class="modal-quote">
      "${escapeHtml(quote.text)}"
      <span class="modal-quote-attr">— ${escapeHtml(quote.attr)}</span>
    </div>
  `;
}

function openNodeModal(nodeId) {
  const d = PYRAMID_DATA.nodeDetails[nodeId];
  if (!d) {
    console.warn('No details for node', nodeId);
    return;
  }

  let html = `<h2>${escapeHtml(d.name)}</h2>`;

  if (d.sections && d.sections.length) {
    d.sections.forEach(section => {
      html += `<h3>${escapeHtml(section.heading)}</h3>`;
      html += `<p>${escapeHtml(section.body)}</p>`;
    });
  }

  html += renderQuoteBlock(d.quote);
  html += renderSourcesList(d.sources);

  showModal(html);
}

function openHarmModal(harmId) {
  const h = PYRAMID_DATA.harms.find(x => x.id === harmId);
  if (!h) return;

  let html = `<h2>${escapeHtml(h.label)}</h2>`;
  html += `<p>${escapeHtml(h.detail)}</p>`;
  html += renderSourcesList(h.sources);

  showModal(html);
}

function openAgendaModal(agendaId) {
  const a = PYRAMID_DATA.agendas.find(x => x.id === agendaId);
  if (!a) return;

  let html = `<h2>${escapeHtml(a.title)}</h2>`;
  html += `<p>${escapeHtml(a.summary)}</p>`;

  if (a.targetLayer) {
    const layer = PYRAMID_DATA.layers.find(l => l.id === a.targetLayer);
    if (layer) {
      html += `<h3>Operates at the layer of</h3><p>${escapeHtml(layer.category)}</p>`;
    }
  }

  html += renderSourcesList(a.sources);

  showModal(html);
}

function openTrajectoryModal(trajId) {
  const t = PYRAMID_DATA.trajectories.find(x => x.id === trajId);
  if (!t) return;

  let html = `<h2>${escapeHtml(t.title)}</h2>`;
  html += `<p>${escapeHtml(t.summary)}</p>`;

  if (t.signals && t.signals.length) {
    html += `<h3>Signals already visible</h3><ul>`;
    t.signals.forEach(s => {
      html += `<li>${escapeHtml(s)}</li>`;
    });
    html += `</ul>`;
  }

  html += renderSourcesList(t.sources);

  showModal(html);
}
