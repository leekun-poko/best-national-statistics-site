// JAPAN IN NUMBERS — routing and interaction.
// Hash routes, so the whole site works from static files with no server rewrites:
//   #/          the cover        #/people    Chapter 01
//   #/economy   Chapter 02       #/land      Chapter 03
//   #/sources   Chapter 04
// The three controls (population chart mode, prefecture order, source search) hold their
// state here and re-render only their own page. window.__shotReady follows the starter's
// convention: false while a page renders, true once it is on screen.

import { cover, economy, land, missing, people, sourcesPage } from './views.js';

const app = document.getElementById('app');
const state = { popMode: 'total', prefSort: 'pop', sourceQuery: '' };

const routes = [
  { hash: '#/people', title: 'People', view: () => people(state) },
  { hash: '#/economy', title: 'Economy', view: () => economy() },
  { hash: '#/land', title: 'Land & Life', view: () => land() },
  { hash: '#/sources', title: 'Sources', view: () => sourcesPage(state) },
];

function render() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const route = routes.find((r) => hash === r.hash || hash.startsWith(`${r.hash}/`));
  if (hash === '#/' || hash === '#') {
    document.title = 'Japan in Numbers — national statistics';
    app.innerHTML = cover(state);
  } else if (route) {
    document.title = `${route.title} | Japan in Numbers`;
    app.innerHTML = route.view();
  } else {
    document.title = 'Not found | Japan in Numbers';
    app.innerHTML = missing();
  }
  for (const link of document.querySelectorAll('nav a')) {
    link.classList.toggle('here', link.getAttribute('href') === (route ? route.hash : '#/'));
  }
  wire();
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

// Controls are re-wired after every render because the page HTML is replaced wholesale.
function wire() {
  for (const btn of app.querySelectorAll('[data-popmode]')) {
    btn.addEventListener('click', () => {
      state.popMode = btn.dataset.popmode;
      render();
      // Keep the reader at the chart they just changed, not back at the top.
      document.getElementById('popchart')?.scrollIntoView({ block: 'center' });
    });
  }
  for (const btn of app.querySelectorAll('[data-prefsort]')) {
    btn.addEventListener('click', () => {
      state.prefSort = btn.dataset.prefsort;
      render();
    });
  }
  const search = app.querySelector('#source-search');
  if (search) {
    search.addEventListener('input', () => {
      state.sourceQuery = search.value;
      const pos = search.selectionStart;
      render();
      const again = app.querySelector('#source-search');
      again.focus();
      again.setSelectionRange(pos, pos);
    });
  }
}

window.addEventListener('hashchange', render);
render();
