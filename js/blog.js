
//     // Default public blog articles
//     const blogPosts = [
//       {
//         title: "Understanding Commercial Property Valuation Methodologies in Nigeria",
//         category: "Valuation",
//         date: "December 10, 2026",
//         excerpt: "A clear breakdown of the Investment, Depreciated Replacement Cost, and Comparable methods used by chartered surveyors for corporate assets."
//       },
//       {
//         title: "5 Ways Preventive Facility Management Cuts Long-Term Operating Costs",
//         category: "Facility Management",
//         date: "November 28, 2026",
//         excerpt: "Transitioning from reactive repairs to scheduled lifecycle maintenance extends equipment lifespan and safeguards tenant satisfaction."
//       },
//       {
//         title: "Lagos Mixed-Use Developments: Key Feasibility Metrics for Investors",
//         category: "Feasibility",
//         date: "November 12, 2026",
//         excerpt: "Evaluating absorption rates, construction escalation buffers, and financing costs before breaking ground in Ikoyi, Lekki, or Ikeja."
//       }
//     ];

//     // Render public blog posts
//     function renderBlogPosts() {
//       const grid = document.getElementById('blog-posts-grid');
//       if (!grid) return;
//       grid.innerHTML = blogPosts.map(post => `
//         <article class="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col justify-between">
//           <div>
//             <div class="flex items-center justify-between text-xs mb-3">
//               <span class="px-2.5 py-1 rounded-full bg-navy-900/5 text-navy-900 font-semibold">${post.category}</span>
//               <span class="text-slate-400">${post.date}</span>
//             </div>
//             <h3 class="font-serif text-lg font-bold text-navy-900 leading-snug mb-3">${post.title}</h3>
//             <p class="text-sm text-slate-600 leading-relaxed">${post.excerpt}</p>
//           </div>
//           <button onclick="showToast('Full article reader coming soon.', 'info')" class="mt-5 text-sm font-semibold text-gold-600 hover:text-navy-900 inline-flex items-center gap-1.5 self-start transition">
//             Read Article <i class="fa-solid fa-arrow-right text-xs"></i>
//           </button>
//         </article>
//       `).join('');
//     }

//     renderBlogPosts();
// fetch('/api/posts').then(r=>r.ok?r.json():[]).then(l=>{blogPosts.unshift(...l.map(p=>({title:esc(p.title),category:'Update',date:new Date(p.date).toLocaleDateString('en-GB',{dateStyle:'long'}),excerpt:esc(p.body)})));renderBlogPosts()}).catch(()=>{});
// function esc(v){const d=document.createElement('div');d.textContent=v;return d.innerHTML}


const grid = document.getElementById('blog-posts-grid');
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text !== undefined) e.textContent = text; return e; };
const fmt = d => new Date(d).toLocaleDateString('en-GB', { dateStyle: 'long' });

function openArticle(p) {
  const overlay = el('div', 'fixed inset-0 z-[70] bg-navy-900/80 overflow-y-auto p-4');
  const panel = el('article', 'max-w-3xl mx-auto bg-white rounded-2xl p-6 md:p-10 my-8');
  const close = el('button', 'float-right text-sm font-semibold text-navy-900', 'Close ✕');
  const done = () => { overlay.remove(); document.body.style.overflow = ''; removeEventListener('keydown', esc); };
  const esc = e => { if (e.key === 'Escape') done(); };
  close.onclick = done;
  overlay.onclick = e => { if (e.target === overlay) done(); };
  addEventListener('keydown', esc);
  panel.append(close, el('p', 'text-xs text-slate-400 mb-2', fmt(p.date)), el('h2', 'font-serif text-3xl font-bold text-navy-900 mb-6', p.title));
  if (p.image) { const i = el('img', 'rounded-xl mb-6 w-full'); i.src = p.image; i.alt = ''; panel.append(i); }
  panel.append(el('div', 'text-slate-700 leading-relaxed whitespace-pre-wrap', p.body));
  overlay.append(panel);
  document.body.append(overlay);
  document.body.style.overflow = 'hidden';
}

function render(list) {
  grid.replaceChildren();
  if (!list.length) { grid.append(el('p', 'text-slate-500 md:col-span-3', 'No articles yet. Please check back soon.')); return; }
  list.forEach(p => {
    const card = el('article', 'bg-white rounded-2xl p-7 border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col justify-between');
    const top = el('div');
    if (p.image) { const i = el('img', 'rounded-xl mb-4 w-full h-40 object-cover'); i.src = p.image; i.alt = ''; top.append(i); }
    top.append(el('p', 'text-xs text-slate-400 mb-2', fmt(p.date)), el('h3', 'font-serif text-lg font-bold text-navy-900 leading-snug mb-3', p.title),
      el('p', 'text-sm text-slate-600 leading-relaxed', p.body.length > 160 ? p.body.slice(0, 160) + '…' : p.body));
    const btn = el('button', 'mt-5 text-sm font-semibold text-gold-600 hover:text-navy-900 self-start transition', 'Read Article →');
    btn.onclick = () => openArticle(p);
    card.append(top, btn);
    grid.append(card);
  });
}

fetch('/api/posts').then(r => r.ok ? r.json() : Promise.reject()).then(render)
  .catch(() => grid.replaceChildren(el('p', 'text-slate-500 md:col-span-3', 'Articles could not load. Please refresh.')));