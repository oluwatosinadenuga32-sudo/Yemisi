function navigateTo(id){location.href=(id==="home"?"index":id)+".html"}
// Mobile menu toggle
    function toggleMobileMenu(forceState) {
      const menu = document.getElementById('mobile-menu');
      const icon = document.getElementById('mobile-menu-icon');
      const shouldShow = typeof forceState === 'boolean' ? forceState : menu.classList.contains('hidden');

      if (shouldShow) {
        menu.classList.remove('hidden');
        icon.classList.replace('fa-bars', 'fa-xmark');
      } else {
        menu.classList.add('hidden');
        icon.classList.replace('fa-xmark', 'fa-bars');
      }
    }

    // Custom toast notification helper
    function showToast(message, type = 'info') {
      const container = document.getElementById('toast-container');
      const toast = document.createElement('div');
      const colors = {
        success: 'bg-navy-900 border-emerald-500 text-white',
        error: 'bg-red-900 border-red-400 text-white',
        info: 'bg-navy-900 border-gold-500 text-white'
      };
      toast.className = `pointer-events-auto px-4 py-3 rounded-xl border-l-4 shadow-xl text-sm font-medium max-w-sm transition-all duration-300 ${colors[type] || colors.info}`;
      toast.textContent = message;
      container.appendChild(toast);

      setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(8px)';
        setTimeout(() => toast.remove(), 300);
      }, 3500);
    }

    
function submitContactForm(e){e.preventDefault();const t=[...e.target.querySelectorAll('input,select,textarea')].map(x=>x.value.trim()).filter(Boolean).join('\n');location.href='https://wa.me/2348034466153?text='+encodeURIComponent(t)}
const page=location.pathname.split('/').pop().replace('.html','')||'index';
document.querySelectorAll('.nav-link').forEach(b=>{if(b.dataset.nav===(page==='index'?'home':page))b.classList.add('text-gold-400','bg-navy-800')});
