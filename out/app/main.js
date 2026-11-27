// Entry point: hash router that maps #/ routes to their view builders and
// keeps the header navigation in step with the page shown.

import { overviewView, populationView, economyView, wellbeingView, regionsView } from './views.js';

const ROUTES = {
  '/': overviewView,
  '/population': populationView,
  '/economy': economyView,
  '/wellbeing': wellbeingView,
  '/regions': regionsView,
};

function currentRoute() {
  const hash = location.hash.replace(/^#/, '') || '/';
  return ROUTES[hash] ? hash : '/';
}

function render() {
  const route = currentRoute();
  const mount = document.getElementById('app');
  mount.replaceChildren(ROUTES[route]());
  mount.scrollTop = 0;
  document.querySelectorAll('#topnav a').forEach((link) => {
    link.classList.toggle('active', link.dataset.route === route);
  });
  document.title = `${{
    '/': 'Overview',
    '/population': 'Population',
    '/economy': 'Economy',
    '/wellbeing': 'Education & Health',
    '/regions': 'Provinces',
  }[route]} · Veridia National Statistics Office`;
}

window.addEventListener('hashchange', render);
render();
