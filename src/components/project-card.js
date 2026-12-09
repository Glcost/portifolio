/** Escape plain text before inserting it into markup. */
export function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

export function renderProjectCard(project, index) {
  const number = String(index + 2).padStart(2, '0');
  const primaryLink = project.links[0];
  const links = project.links.map(({ label, url }) => `
    <a class="project-link" href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">
      ${escapeHtml(label)} <span aria-hidden="true">↗</span>
    </a>`).join('');

  return `
    <article class="project-card">
      <a class="project-preview preview" href="${escapeHtml(primaryLink.url)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir ${escapeHtml(project.title)} em uma nova aba">
        <div class="browser-bar" aria-hidden="true"><div class="browser-dots"><i></i><i></i><i></i></div><span>${escapeHtml(new URL(primaryLink.url).hostname)}</span><span>↗</span></div>
        <img src="${escapeHtml(project.image)}" alt="${escapeHtml(project.imageAlt)}" width="1440" height="960" loading="lazy" decoding="async">
      </a>
      <div class="project-info">
        <div class="card-top"><span>${escapeHtml(project.category)}</span><span>${number}</span></div>
        <h3>${escapeHtml(project.title)}</h3>
        <p>${escapeHtml(project.description)}</p>
        <div class="project-links">${links}</div>
      </div>
    </article>`;
}
