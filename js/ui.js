// js/ui.js
// Filter bar interactions + grid state management

import { renderGrid } from './movies.js';

const state = {
  studio:      'all',
  decade:      '',
  theme:       '',
  watchedOnly: false
};

document.addEventListener('DOMContentLoaded', () => {
  renderGrid(state);

  // Studio filter buttons
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      state.studio = btn.dataset.filter;
      renderGrid(state);
    });
  });

  // Decade select
  const decadeEl = document.getElementById('decade-filter');
  if (decadeEl) {
    decadeEl.addEventListener('change', () => {
      state.decade = decadeEl.value;
      renderGrid(state);
    });
  }

  // Theme select
  const themeEl = document.getElementById('theme-filter');
  if (themeEl) {
    themeEl.addEventListener('change', () => {
      state.theme = themeEl.value;
      renderGrid(state);
    });
  }

  // Watched only toggle
  const watchedEl = document.getElementById('watched-only');
  if (watchedEl) {
    watchedEl.addEventListener('change', () => {
      state.watchedOnly = watchedEl.checked;
      renderGrid(state);
    });
  }
});
