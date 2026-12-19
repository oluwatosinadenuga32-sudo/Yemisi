
    // Default public blog articles
    const blogPosts = [
      {
        title: "Understanding Commercial Property Valuation Methodologies in Nigeria",
        category: "Valuation",
        date: "December 10, 2026",
        excerpt: "A clear breakdown of the Investment, Depreciated Replacement Cost, and Comparable methods used by chartered surveyors for corporate assets."
      },
      {
        title: "5 Ways Preventive Facility Management Cuts Long-Term Operating Costs",
        category: "Facility Management",
        date: "November 28, 2026",
        excerpt: "Transitioning from reactive repairs to scheduled lifecycle maintenance extends equipment lifespan and safeguards tenant satisfaction."
      },
      {
        title: "Lagos Mixed-Use Developments: Key Feasibility Metrics for Investors",
        category: "Feasibility",
        date: "November 12, 2026",
        excerpt: "Evaluating absorption rates, construction escalation buffers, and financing costs before breaking ground in Ikoyi, Lekki, or Ikeja."
      }
    ];

    // Render public blog posts
    function renderBlogPosts() {
      const grid = document.getElementById('blog-posts-grid');
      if (!grid) return;
      grid.innerHTML = blogPosts.map(post => `
        <article class="bg-white rounded-2xl p-7 border border-slate-200 shadow-sm hover:shadow-md transition flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between text-xs mb-3">
              <span class="px-2.5 py-1 rounded-full bg-navy-900/5 text-navy-900 font-semibold">${post.category}</span>
              <span class="text-slate-400">${post.date}</span>
            </div>
            <h3 class="font-serif text-lg font-bold text-navy-900 leading-snug mb-3">${post.title}</h3>
            <p class="text-sm text-slate-600 leading-relaxed">${post.excerpt}</p>
          </div>
          <button onclick="showToast('Full article reader coming soon.', 'info')" class="mt-5 text-sm font-semibold text-gold-600 hover:text-navy-900 inline-flex items-center gap-1.5 self-start transition">
            Read Article <i class="fa-solid fa-arrow-right text-xs"></i>
          </button>
        </article>
      `).join('');
    }

    renderBlogPosts();
fetch('/api/posts').then(r=>r.ok?r.json():[]).then(l=>{blogPosts.unshift(...l.map(p=>({title:esc(p.title),category:'Update',date:new Date(p.date).toLocaleDateString('en-GB',{dateStyle:'long'}),excerpt:esc(p.body)})));renderBlogPosts()}).catch(()=>{});
function esc(v){const d=document.createElement('div');d.textContent=v;return d.innerHTML}
