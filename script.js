const cases = {
  dess: {
    name: 'December “Dess” Holiday',
    number: 'NMPIC-25-1206',
    info: [
      ['Full name', 'December Holiday'],
      ['Known as', 'Dess'],
      ['Age', 'To be confirmed'],
      ['Gender', 'Female'],
      ['Last known location', 'Hometown, [State]'],
      ['Date reported missing', 'December 6, 2025'],
      ['Investigating agency', 'Hometown Police Department'],
      ['Local case number', 'HPD-25-1206']
    ],
    description: 'December Holiday was reported missing by her family. The circumstances surrounding her disappearance are currently under investigation. Anyone with relevant information is asked to contact the Hometown Police Department.',
    physical: 'Height, eye colour, and clothing details have not yet been added to this public notice.'
  },
  elena: {
    name: 'Elena Marlowe', number: 'NMPIC-25-1102',
    info: [['Full name','Elena Marlowe'],['Age','34'],['Last known location','Alder Creek, West County'],['Date reported missing','November 2, 2025'],['Investigating agency','Alder Creek County Sheriff’s Office']],
    description: 'Elena Marlowe was reported missing after failing to arrive for a scheduled family visit. Her disappearance is being investigated by the Alder Creek County Sheriff’s Office.',
    physical: 'Approximately 5 ft 6 in; brown hair; hazel eyes. Last reported wearing a dark green jacket and jeans.'
  },
  martin: {
    name: 'Martin Bell', number: 'NMPIC-25-0918',
    info: [['Full name','Martin Bell'],['Age','51'],['Last known location','Bellweather, South County'],['Date reported missing','September 18, 2025'],['Investigating agency','Bellweather Police Department']],
    description: 'Martin Bell was reported missing by a relative. Investigators are asking anyone who may have seen him in or around Bellweather to contact the local police department.',
    physical: 'Approximately 5 ft 10 in; greying hair; blue eyes. Last seen wearing a tan coat.'
  },
  ruth: {
    name: 'Ruth Calder', number: 'NMPIC-25-0821',
    info: [['Full name','Ruth Calder'],['Age','67'],['Last known location','Cedar Falls, East County'],['Date reported missing','August 21, 2025'],['Investigating agency','East County Sheriff’s Office']],
    description: 'Ruth Calder was reported missing after she could not be located by family members. The East County Sheriff’s Office is coordinating the search and requests public assistance.',
    physical: 'Approximately 5 ft 3 in; short silver hair; wears glasses. Last seen in a light blue cardigan.'
  },
  jonah: {
    name: 'Jonah Whitaker', number: 'NMPIC-25-0714',
    info: [['Full name','Jonah Whitaker'],['Age','16'],['Last known location','Morrow Bay, North County'],['Date reported missing','July 14, 2025'],['Investigating agency','Morrow Bay Police Department']],
    description: 'Jonah Whitaker was reported missing by his guardian. The Morrow Bay Police Department is seeking information that may help establish his whereabouts.',
    physical: 'Approximately 5 ft 8 in; dark blond hair; green eyes. Last seen wearing a grey sweatshirt and dark trousers.'
  }
};

const grid = document.getElementById('caseGrid');
const search = document.getElementById('searchInput');
const sort = document.getElementById('sortSelect');
const noResults = document.getElementById('noResults');
const count = document.getElementById('caseCount');

function filterCases() {
  const query = search.value.trim().toLowerCase();
  const cards = [...grid.querySelectorAll('.case-card')];
  cards.sort((a,b) => {
    if (sort.value === 'name') return a.dataset.name.localeCompare(b.dataset.name);
    const diff = new Date(a.dataset.date) - new Date(b.dataset.date);
    return sort.value === 'newest' ? -diff : diff;
  });
  cards.forEach(card => grid.appendChild(card));
  let visible = 0;
  cards.forEach(card => {
    const matches = (card.dataset.name + ' ' + card.dataset.number).toLowerCase().includes(query);
    card.hidden = !matches;
    if (matches) visible++;
  });
  count.textContent = visible;
  noResults.hidden = visible !== 0;
}
search.addEventListener('input', filterCases);
sort.addEventListener('change', filterCases);

const modal = document.getElementById('caseModal');
const modalName = document.getElementById('modalName');
const modalNo = document.getElementById('modalCaseNo');
const modalContent = document.getElementById('modalContent');

function openCase(key) {
  const item = cases[key];
  if (!item) return;
  modalName.textContent = item.name;
  modalNo.textContent = item.number;
  const rows = item.info.map(([label,value]) => `<dt>${label}</dt><dd>${value}</dd>`).join('');
  modalContent.innerHTML = `<h3>Personal information</h3><dl>${rows}</dl><h3>Circumstances</h3><p>${item.description}</p><h3>Physical description</h3><p>${item.physical}</p>`;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('modalClose').focus();
}
function closeCase() {
  modal.hidden = true;
  document.body.style.overflow = '';
}
document.querySelectorAll('[data-open-case]').forEach(button => button.addEventListener('click', () => openCase(button.dataset.openCase)));
document.getElementById('modalClose').addEventListener('click', closeCase);
document.getElementById('modalDone').addEventListener('click', closeCase);
modal.addEventListener('click', event => { if (event.target === modal) closeCase(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape' && !modal.hidden) closeCase(); });

const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(open));
});
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  navLinks.classList.remove('open');
  navToggle.setAttribute('aria-expanded','false');
}));
