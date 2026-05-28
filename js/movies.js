// js/movies.js
// ── Movie data + card rendering + filter logic ──

// ──────────────────────────────────────────────
// MASTER MOVIE LIST — your full curated collection
// Add posterUrl once you have images in Firebase Storage
// themes: divine | unconditional | sacrifice | longing | reunion | courage
// ──────────────────────────────────────────────
export const MOVIES = [
  // ── KOLLYWOOD / TAMIL ──
  { id:"alaipayuthey",      title:"Alaipayuthey",                  year:2000, language:"Tamil",   studio:"Kollywood", type:"film",   themes:["longing","unconditional"], songs:["Ennodu Nee Irundhaal","Snehithane","Pachai Nirame"], synopsis:"Two young strangers fall headlong into each other, learning the weight and grace of love through every storm of early marriage.", posterUrl:"posters/Alaipayuthey.jpg" },
  { id:"roja",              title:"Roja",                           year:1992, language:"Tamil",   studio:"Kollywood", type:"film",   themes:["unconditional","sacrifice"], songs:["Roja Jaaneman","Kadhal Rojave","Chinna Chinna Aasai"], synopsis:"A young bride crosses borders and fear itself to reclaim her husband, discovering the fierce power of devoted love.", posterUrl:"posters/Roja.jpg" },
  { id:"bombay",            title:"Bombay",                         year:1995, language:"Tamil",   studio:"Kollywood", type:"film",   themes:["divine","unconditional"], songs:["Kehna Hi Kya","Uyire Uyire","Hamma Hamma"], synopsis:"A Hindu boy and a Muslim girl bind their love in a city that then tears itself apart — yet their family holds.", posterUrl:"posters/Bombay.jpg" },
  { id:"kandukondain",      title:"Kandukondain Kandukondain",      year:2000, language:"Tamil",   studio:"Kollywood", type:"film",   themes:["longing","reunion"], songs:["Uyirin Uyire","Kannamoochi Yenada"], synopsis:"Three sisters, three different loves — a Tamil retelling of Sense and Sensibility soaked in music and longing.", posterUrl:"posters/Kandukondain Kandukondain.jpg" },
  { id:"vinnaithandivaruvaaya", title:"Vinnaithaandi Varuvaayaa",  year:2010, language:"Tamil",   studio:"Kollywood", type:"film",   themes:["longing","divine"], songs:["Omana Penne","Mannipaaya","Hosanna"], synopsis:"A filmmaker and a devout Christian girl fall in love across an impossible distance — part longing, part miracle.", posterUrl:"posters/Vinnaithaandi Varuvaayaa.jpg" },
  { id:"ohkaadhalkanmani",  title:"Oh Kaadhal Kanmani",            year:2015, language:"Tamil",   studio:"Kollywood", type:"film",   themes:["unconditional","reunion"], songs:["Nenjukulle","Mental Manadhil","Kaara Aatakkaara"], synopsis:"Two city souls swear to never love forever — then fall irrevocably into exactly that.", posterUrl:"posters/Oh Kaadhal Kanmani.jpg" },
  { id:"kaatruveliyidai",   title:"Kaatru Veliyidai",              year:2017, language:"Tamil",   studio:"Kollywood", type:"film",   themes:["sacrifice","longing"], songs:["Vaan Varuvaan","Azhagiye"], synopsis:"A turbulent love story set against war — beautiful, bruising, and achingly real about what love asks of us.", posterUrl:"posters/Kaatru Veliyidai.jpg" },
  { id:"anbesivam",         title:"Anbe Sivam",                    year:2003, language:"Tamil",   studio:"Kollywood", type:"film",   themes:["divine","unconditional"], songs:["Anbe Anbe Kollave","Uyirile Kalanthathu"], synopsis:"A journey across India becomes a meditation on love as the highest form of God — warm, funny, and profound.", posterUrl:"posters/Anbe Sivam.jpg" },
  { id:"sillunu",           title:"Sillunu Oru Kaadhal",           year:2006, language:"Tamil",   studio:"Kollywood", type:"film",   themes:["unconditional","reunion"], songs:["Munbe Vaa","Antha Arabi Kadaloram"], synopsis:"A married man meets his first love — a gentle, searching film about what we choose and what we carry.", posterUrl:"posters/Sillunu Oru Kaadhal.jpg" },
  { id:"neethanae",         title:"Neethanae En Ponvasantham",     year:2012, language:"Tamil",   studio:"Kollywood", type:"film",   themes:["longing","reunion"], songs:["Neethanae","Pogadhey","Oru Maalai"], synopsis:"Ten years apart cannot erase what was written in the first glance — a layered portrait of love returning.", posterUrl:"posters/Neethanae En Ponvasandham.jpg" },
  { id:"nilavuku",          title:"Nilavuku En Mel Ennadi Kobam",  year:2017, language:"Tamil",   studio:"Kollywood", type:"film",   themes:["longing"], songs:["Kaadhale Kaadhale"], synopsis:"Young love tested by circumstances — a bittersweet film that holds beauty and heartbreak with equal tenderness.", posterUrl:"posters/Nilavuku En Mel Ennadi Kobam.jpg" },
  { id:"mudhalneemudivumnee",title:"Mudhal Nee Mudivum Nee",       year:2013, language:"Tamil",   studio:"Kollywood", type:"film",   themes:["unconditional","longing"], songs:["Mudhal Nee Mudivum Nee","Naan Yaar"], synopsis:"A quiet, sincere love story — two people, honest and imperfect, choosing each other.", posterUrl:"posters/Mudhal Nee Mudivum Nee.jpg" },
  { id:"vaaranam",          title:"Vaaranam Aayiram",              year:2008, language:"Tamil",   studio:"Kollywood", type:"film",   themes:["divine","sacrifice"], songs:["Mundhinam Paarthene","Sahana","Aaromale"], synopsis:"A father's love, a soldier's love — a son carrying both across time and loss.", posterUrl:"posters/Vaaranam Aayiram.jpg" },
  { id:"uyirae",            title:"Uyirae",                        year:2000, language:"Tamil",   studio:"Kollywood", type:"film",   themes:["sacrifice","divine"], songs:["Ennai Konjam Maatri","Nenjukulle Nee"], synopsis:"Love confronting fate — a film about staying when staying is the hardest thing.", posterUrl:"posters/Dil se.jpg" },
  { id:"kaadhalarDhinam",   title:"Kaadhalar Dhinam",              year:1999, language:"Tamil",   studio:"Kollywood", type:"film",   themes:["longing","reunion"], songs:["Kaadhalar Dhinam Vaazga","Un Peyar Devathai"], synopsis:"Valentine's Day seen through Tamil eyes — sweet, earnest, and irresistibly romantic.", posterUrl:"posters/Kaadhalar Dhinam.jpg" },
  { id:"raavanan",          title:"Raavanan",                      year:2010, language:"Tamil",   studio:"Kollywood", type:"film",   themes:["sacrifice","divine"], songs:["Usure Pogudhey","Nikkale Nikkale"], synopsis:"The Ramayana retold — a woman drawn into the forest finds her understanding of love remade entirely.", posterUrl:"posters/Raavanan.jpg" },
  { id:"sitaRamam",         title:"Sita Ramam",                    year:2022, language:"Telugu",  studio:"Telugu",    type:"film",   themes:["divine","unconditional"], songs:["Sita Ramam","Raj Tarun","O Priya"], synopsis:"A letter written to an unknown address finds the one soul it was always meant for — across war and time.", posterUrl:"posters/Sita Ramam.jpg" },
  { id:"premalu",           title:"Premalu",                       year:2024, language:"Malayalam",studio:"Malayalam", type:"film",  themes:["unconditional","longing"], songs:["Ennathe Penne","Prabha Morning"], synopsis:"Clumsy, funny, and deeply felt — a love that grows slowly in the warmth of ordinary moments.", posterUrl:"posters/Premalu.jpg" },
  { id:"hridayam",          title:"Hridayam",                      year:2022, language:"Malayalam",studio:"Malayalam", type:"film",  themes:["reunion","longing"], songs:["Hridayam","Odum Kaalam Odum"], synopsis:"A young man's entire heart laid open — falling, failing, growing — the fullest portrait of first love.", posterUrl:"posters/Hridayam.jpg" },
  { id:"shyamSinghaRoy",    title:"Shyam Singha Roy",              year:2021, language:"Telugu",  studio:"Telugu",    type:"film",   themes:["divine","sacrifice"], songs:["Priya Priya","Oka Pranam"], synopsis:"Love that transcends lives — a filmmaker discovers his past self in 1970s Bengal, and the woman he died for.", posterUrl:"posters/Shyam Singha Roy.jpg" },

  // ── BOLLYWOOD ──
  { id:"ddlj",              title:"Dilwale Dulhania Le Jayenge",   year:1995, language:"Hindi",   studio:"Bollywood", type:"film",   themes:["unconditional","reunion"], songs:["Tujhe Dekha To","Mere Khwabon Mein","Zara Sa Jhoom Loon"], synopsis:"Two strangers on a Europass holiday fall into something they cannot name — then fight an entire tradition for it.", posterUrl:"posters/Diwale Dulhania Le Jayenge.jpg" },
  { id:"bajiraoMastani",    title:"Bajirao Mastani",               year:2015, language:"Hindi",   studio:"Bollywood", type:"film",   themes:["divine","sacrifice"], songs:["Deewani Mastani","Mohe Rang Do Laal","Malhari"], synopsis:"A warrior and a warrior princess love each other with a force that neither politics nor God can fully stop.", posterUrl:"posters/Bajirao Mastani.jpg" },
  { id:"jodhaAkbar",        title:"Jodhaa Akbar",                  year:2008, language:"Hindi",   studio:"Bollywood", type:"film",   themes:["divine","unconditional"], songs:["Jashn-e-Bahaara","Khwaja Mere Khwaja","In Lamhon Ke Daaman Mein"], synopsis:"An emperor and a Rajput princess — a marriage of politics slowly transformed by genuine, tender respect and love.", posterUrl:"posters/Jodhaa Akbar.jpg" },
  { id:"raanjhanaa",        title:"Raanjhanaa",                    year:2013, language:"Hindi",   studio:"Bollywood", type:"film",   themes:["sacrifice","longing"], songs:["Tum Tak","Banarasiya","Aise Na Mujhe Tum Dekho"], synopsis:"A Banaras boy loves one woman his entire life — obsessively, faithfully, at terrible cost.", posterUrl:"posters/Raanjhanaa.jpg" },
  { id:"swades",            title:"Swades",                        year:2004, language:"Hindi",   studio:"Bollywood", type:"film",   themes:["sacrifice","divine"], songs:["Yeh Tara Woh Tara","Yun Hi Chala Chal"], synopsis:"A NASA scientist returns home — love of country and love of a woman braided together in this quiet, moving film.", posterUrl:"posters/Swades.jpg" },

  // ── HOLLYWOOD ──
  { id:"laLaLand",          title:"La La Land",                    year:2016, language:"English", studio:"Hollywood", type:"film",   themes:["sacrifice","longing"], songs:["City of Stars","Another Day of Sun","Audition"], synopsis:"Two dreamers in Los Angeles love each other — and what they give up for their dreams is both loss and grace.", posterUrl:"" },
  { id:"meBeforeYou",       title:"Me Before You",                 year:2016, language:"English", studio:"Hollywood", type:"film",   themes:["unconditional","sacrifice"], songs:["Not About Angels"], synopsis:"A young woman full of colour brings life back to a man who has chosen to let go — and must honour his choice.", posterUrl:"" },
  { id:"meetJoeBlack",      title:"Meet Joe Black",                year:1998, language:"English", studio:"Hollywood", type:"film",   themes:["divine","longing"], songs:["That Next Place"], synopsis:"Death takes a human form and falls in love — a meditation on mortality and what makes a moment eternal.", posterUrl:"" },
  { id:"itEndsWithUs",      title:"It Ends With Us",               year:2024, language:"English", studio:"Hollywood", type:"film",   themes:["sacrifice","unconditional"], songs:["Lacy","Only Girl"], synopsis:"A woman must choose what love truly asks of her — a brave, painful portrait of cycles and courage to break them.", posterUrl:"" },
  { id:"afterSeries",       title:"After",                         year:2019, language:"English", studio:"Hollywood", type:"film",   themes:["longing","unconditional"], songs:["Shameless","cardigan"], synopsis:"A good girl and a brooding boy — first love at its most chaotic, tender, and consuming.", posterUrl:"" },
  { id:"materialists",      title:"Materialists",                  year:2025, language:"English", studio:"Hollywood", type:"film",   themes:["reunion","unconditional"], songs:[], synopsis:"A matchmaker navigates her own heart while pairing others — quiet, witty, and deeply felt.", posterUrl:"" },

  // ── ANIMATION ──
  { id:"httyd",             title:"How to Train Your Dragon",      year:2010, language:"English", studio:"Animation", type:"animation", themes:["unconditional","divine"], songs:["Test Drive","Forbidden Friendship"], synopsis:"A boy and a dragon teach each other that the bravest thing is trust — a love story disguised as adventure.", posterUrl:"" },
  { id:"tangled",           title:"Tangled",                       year:2010, language:"English", studio:"Animation", type:"animation", themes:["reunion","unconditional"], songs:["I See the Light","When Will My Life Begin"], synopsis:"A girl who has only known one room finds the world — and someone worth trusting with her hair and her heart.", posterUrl:"" },
  { id:"zootopia",          title:"Zootopia",                      year:2016, language:"English", studio:"Animation", type:"animation", themes:["unconditional","divine"], songs:["Try Everything"], synopsis:"Partnership, trust, and the choice to believe the best of someone — wrapped in a joyful, playful world.", posterUrl:"" },
  { id:"kungfupanda",       title:"Kung Fu Panda",                 year:2008, language:"English", studio:"Animation", type:"animation", themes:["divine","unconditional"], songs:["Kung Fu Fighting"], synopsis:"Love of oneself and love of a calling — a gentle giant learns that he is already everything he needs to be.", posterUrl:"" },

  // ── SERIES ──
  { id:"harryPotter",       title:"Harry Potter",                  year:2001, language:"English", studio:"Series",    type:"series",  themes:["sacrifice","unconditional"], songs:["Hedwig's Theme"], synopsis:"Love as the one magic that darkness cannot touch — woven through seven stories of loyalty, loss, and return.", posterUrl:"" },
  { id:"strangerThings",    title:"Stranger Things",               year:2016, language:"English", studio:"Series",    type:"series",  themes:["unconditional","sacrifice"], songs:["Running Up That Hill","Never Ending Story"], synopsis:"Friendship and first love forged in the dark — a reminder that the most powerful force is who we fight for.", posterUrl:"" },
  { id:"gameOfThrones",     title:"Game of Thrones",               year:2011, language:"English", studio:"Series",    type:"series",  themes:["sacrifice","longing"], songs:["The Rains of Castamere","Light of the Seven"], synopsis:"Across a world of ash and ambition, love erupts — and pays the price of existing in a world made for iron.", posterUrl:"" },
];

// ─── Local progress store (upgrades to Firestore when logged in) ───
function getProgress() {
  try { return JSON.parse(localStorage.getItem('kc_progress') || '{}'); }
  catch { return {}; }
}
function saveProgress(data) {
  localStorage.setItem('kc_progress', JSON.stringify(data));
}

export function isWatched(id)   { return !!getProgress()[id]?.watched; }
export function isWatchlisted(id){ return !!getProgress()[id]?.watchlist; }

export function toggleWatched(id) {
  const p = getProgress();
  p[id] = p[id] || {};
  p[id].watched = !p[id].watched;
  saveProgress(p);
  return p[id].watched;
}

export function toggleWatchlist(id) {
  const p = getProgress();
  p[id] = p[id] || {};
  p[id].watchlist = !p[id].watchlist;
  saveProgress(p);
  return p[id].watchlist;
}

export function getWatchedMovies()    { return MOVIES.filter(m => isWatched(m.id)); }
export function getWatchlistMovies()  { return MOVIES.filter(m => isWatchlisted(m.id)); }

// ─── Card HTML builder ───
function buildCard(movie) {
  const watched   = isWatched(movie.id);
  const wlisted   = isWatchlisted(movie.id);

  const posterEl = movie.posterUrl
    ? `<img class="card-poster" src="${movie.posterUrl}" alt="${movie.title}" loading="lazy"/>`
    : `<div class="card-poster-placeholder">
         <span class="placeholder-icon">♡</span>
         <span class="placeholder-title">${movie.title}</span>
       </div>`;

  const songsEl = movie.songs.length
    ? `<div class="card-songs">
         <div class="card-songs-label">♪ Featured songs</div>
         <ul class="card-songs-list">
           ${movie.songs.map(s => `<li>${s}</li>`).join('')}
         </ul>
       </div>`
    : '';

  return `
  <div class="movie-card" data-id="${movie.id}" data-studio="${movie.studio}" data-year="${movie.year}" data-themes="${movie.themes.join(' ')}">
    <div style="position:relative">
      ${posterEl}
      <span class="card-badge">${movie.studio}</span>
      ${watched ? '<span class="card-watched-badge">✓</span>' : ''}
    </div>
    <div class="card-body">
      <div class="card-title">${movie.title}</div>
      <div class="card-meta">${movie.year} · ${movie.language} · ${movie.type}</div>
      <div class="card-synopsis">${movie.synopsis}</div>
      ${songsEl}
      <div class="card-actions">
        <button class="btn-watched ${watched ? 'done' : ''}" data-id="${movie.id}">
          ${watched ? '✓ Watched' : '○ Mark watched'}
        </button>
        <button class="btn-watchlist ${wlisted ? 'saved' : ''}" data-id="${movie.id}" title="${wlisted ? 'Remove from watchlist' : 'Add to watchlist'}">♡</button>
      </div>
    </div>
  </div>`;
}

// ─── Render grid with optional filters ───
export function renderGrid(opts = {}) {
  const grid = document.getElementById('movie-grid');
  if (!grid) return;

  let list = [...MOVIES];

  if (opts.studio && opts.studio !== 'all')
    list = list.filter(m => m.studio === opts.studio);

  if (opts.decade)
    list = list.filter(m => String(m.year).startsWith(opts.decade.slice(0,3)));

  if (opts.theme)
    list = list.filter(m => m.themes.includes(opts.theme));

  if (opts.watchedOnly)
    list = list.filter(m => isWatched(m.id));

  grid.innerHTML = list.length
    ? list.map(buildCard).join('')
    : `<div style="grid-column:1/-1;text-align:center;padding:60px;color:var(--text-dim)">No films found — try a different filter.</div>`;

  // Attach action listeners
  grid.querySelectorAll('.btn-watched').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const id = btn.dataset.id;
      const now = toggleWatched(id);
      btn.textContent = now ? '✓ Watched' : '○ Mark watched';
      btn.classList.toggle('done', now);
      // update badge on card
      const card = btn.closest('.movie-card');
      let badge = card.querySelector('.card-watched-badge');
      if (now && !badge) {
        badge = document.createElement('span');
        badge.className = 'card-watched-badge';
        badge.textContent = '✓';
        card.querySelector('[style]').appendChild(badge);
      } else if (!now && badge) {
        badge.remove();
      }
    });
  });

  grid.querySelectorAll('.btn-watchlist').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      const id = btn.dataset.id;
      const now = toggleWatchlist(id);
      btn.textContent = now ? '♥' : '♡';
      btn.classList.toggle('saved', now);
    });
  });
}
