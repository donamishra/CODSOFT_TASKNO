/* ==========================================================================
   Blogly Client Side Interactivity Script
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // ==========================================================================
  // Mock Database of Articles for Search & Pagination
  // ==========================================================================
  const articlesDatabase = [
    {
      title: "The Power of a Morning Routine",
      category: "Writing",
      badgeClass: "bg-writing",
      readTime: "5 min read",
      author: "Aditi Kumar",
      authorImg: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80",
      image: "https://images.unsplash.com/photo-1517842645767-c639042777db?auto=format&fit=crop&w=600&q=80",
      page: 1
    },
    {
      title: "Colours That Inspire: A Designer's Guide",
      category: "Design",
      badgeClass: "bg-design",
      readTime: "6 min read",
      author: "Rhea Nair",
      authorImg: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80",
      image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=600&q=80",
      page: 1
    },
    {
      title: "Top 10 Productivity Tools for Creators",
      category: "Tech",
      badgeClass: "bg-tech",
      readTime: "7 min read",
      author: "Arjun Dev",
      authorImg: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
      page: 1
    },
    {
      title: "Hidden Places You Must Visit Once",
      category: "Travel",
      badgeClass: "bg-travel",
      readTime: "8 min read",
      author: "Meera Iyer",
      authorImg: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=80&q=80",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
      page: 1
    },
    {
      title: "Slow Living in a Fast World",
      category: "Lifestyle",
      badgeClass: "bg-lifestyle",
      readTime: "4 min read",
      author: "Diya Verma",
      authorImg: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80",
      image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80",
      page: 1
    },
    {
      title: "Why slow blogging is making a comeback",
      category: "Writing",
      badgeClass: "bg-writing",
      readTime: "5 min read",
      author: "Aditi Kumar",
      authorImg: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80",
      image: "https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?auto=format&fit=crop&w=800&q=80",
      page: 1
    },
    // Page 1 grid items
    {
      title: "Designing calmer interfaces",
      category: "Design",
      badgeClass: "bg-design",
      readTime: "4 min read",
      author: "Rhea Nair",
      authorImg: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80",
      image: "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=600&q=80",
      page: 1,
      isGrid: true
    },
    {
      title: "Finding your voice online",
      category: "Writing",
      badgeClass: "bg-writing",
      readTime: "6 min read",
      author: "Kabir Shah",
      authorImg: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80",
      image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=600&q=80",
      page: 1,
      isGrid: true
    },
    {
      title: "Hidden places you must visit once",
      category: "Travel",
      badgeClass: "bg-travel",
      readTime: "7 min read",
      author: "Meera Iyer",
      authorImg: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=80&q=80",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
      page: 1,
      isGrid: true
    },
    {
      title: "Slowing down on purpose",
      category: "Life",
      badgeClass: "bg-life",
      readTime: "7 min read",
      author: "Meera Iyer",
      authorImg: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=80&q=80",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=600&q=80",
      page: 1,
      isGrid: true
    },
    {
      title: "10 productivity tools for creators",
      category: "Tech",
      badgeClass: "bg-tech",
      readTime: "5 min read",
      author: "Arjun Dev",
      authorImg: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80",
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80",
      page: 1,
      isGrid: true
    },
    {
      title: "A slow morning can change your day",
      category: "Lifestyle",
      badgeClass: "bg-lifestyle",
      readTime: "4 min read",
      author: "Diya Verma",
      authorImg: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80",
      image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=600&q=80",
      page: 1,
      isGrid: true
    },
    // Page 2 grid items
    {
      title: "Minimalism in Workspaces: The Less is More Philosophy",
      category: "Design",
      badgeClass: "bg-design",
      readTime: "5 min read",
      author: "Rhea Nair",
      authorImg: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80",
      image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=600&q=80",
      page: 2,
      isGrid: true
    },
    {
      title: "The Daily Writing Craft: Building Consistent Habits",
      category: "Writing",
      badgeClass: "bg-writing",
      readTime: "8 min read",
      author: "Kabir Shah",
      authorImg: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80",
      image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=600&q=80",
      page: 2,
      isGrid: true
    },
    {
      title: "Unexplored Paths of Europe: True Hidden Gems",
      category: "Travel",
      badgeClass: "bg-travel",
      readTime: "11 min read",
      author: "Meera Iyer",
      authorImg: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=80&q=80",
      image: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=600&q=80",
      page: 2,
      isGrid: true
    },
    {
      title: "Healthy Habits: Nourishing Your Body & Mind",
      category: "Life",
      badgeClass: "bg-life",
      readTime: "6 min read",
      author: "Meera Iyer",
      authorImg: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=80&q=80",
      image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=600&q=80",
      page: 2,
      isGrid: true
    },
    {
      title: "Building a Second Brain: Digital Organization",
      category: "Tech",
      badgeClass: "bg-tech",
      readTime: "9 min read",
      author: "Arjun Dev",
      authorImg: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80",
      image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80",
      page: 2,
      isGrid: true
    },
    {
      title: "Cozy Evening Routines for Restful Nights",
      category: "Lifestyle",
      badgeClass: "bg-lifestyle",
      readTime: "5 min read",
      author: "Diya Verma",
      authorImg: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80",
      image: "https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=600&q=80",
      page: 2,
      isGrid: true
    }
  ];

  // ==========================================================================
  // Light / Dark Mode Toggle
  // ==========================================================================
  const themeToggleBtn = document.getElementById('theme-toggle');
  const body = document.body;

  // Initialize theme from storage
  const savedTheme = localStorage.getItem('theme') || 'light';
  if (savedTheme === 'dark') {
    body.classList.remove('light-mode');
    body.classList.add('dark-mode');
    themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
  } else {
    body.classList.remove('dark-mode');
    body.classList.add('light-mode');
    themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
  }

  themeToggleBtn.addEventListener('click', () => {
    if (body.classList.contains('light-mode')) {
      body.classList.replace('light-mode', 'dark-mode');
      themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
      localStorage.setItem('theme', 'dark');
    } else {
      body.classList.replace('dark-mode', 'light-mode');
      themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
      localStorage.setItem('theme', 'light');
    }
  });

  // ==========================================================================
  // Header Dropdowns Keyboard Navigation
  // ==========================================================================
  const dropdowns = document.querySelectorAll('.dropdown');
  dropdowns.forEach(dropdown => {
    const toggle = dropdown.querySelector('.dropdown-toggle');
    const menu = dropdown.querySelector('.dropdown-menu');

    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      const isExpanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', !isExpanded);
    });

    // Close on clicking outside
    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target)) {
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  });

  // ==========================================================================
  // Mobile Hamburger Navigation Menu Toggle
  // ==========================================================================
  const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
  const mobileNavPanel = document.getElementById('mobile-nav-panel');

  mobileMenuToggle.addEventListener('click', () => {
    const isOpen = mobileNavPanel.classList.contains('open');
    if (isOpen) {
      mobileNavPanel.classList.remove('open');
      mobileMenuToggle.classList.remove('active');
      mobileMenuToggle.setAttribute('aria-expanded', 'false');
      mobileNavPanel.setAttribute('aria-hidden', 'true');
    } else {
      mobileNavPanel.classList.add('open');
      mobileMenuToggle.classList.add('active');
      mobileMenuToggle.setAttribute('aria-expanded', 'true');
      mobileNavPanel.setAttribute('aria-hidden', 'false');
    }
  });

  // Close mobile nav when link is clicked
  const mobileNavLinks = mobileNavPanel.querySelectorAll('.mobile-nav-item:not(.mobile-dropdown-toggle)');
  mobileNavLinks.forEach(link => {
    link.addEventListener('click', () => {
      mobileNavPanel.classList.remove('open');
      mobileMenuToggle.classList.remove('active');
      mobileMenuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  // Mobile Accordion Sub-menus
  const mobileDropdowns = document.querySelectorAll('.mobile-dropdown');
  mobileDropdowns.forEach(dropdown => {
    const toggle = dropdown.querySelector('.mobile-dropdown-toggle');
    toggle.addEventListener('click', () => {
      dropdown.classList.toggle('open');
    });
  });

  // ==========================================================================
  // Interactive Search Modal & Filtering
  // ==========================================================================
  const searchBtn = document.getElementById('search-btn');
  const searchModal = document.getElementById('search-modal');
  const closeSearchBtn = document.getElementById('close-search-btn');
  const searchBackdrop = document.getElementById('search-backdrop');
  const searchInput = document.getElementById('search-input');
  const searchResults = document.getElementById('search-results');

  const openSearch = () => {
    searchModal.classList.add('active');
    searchModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // prevent page scrolling
    setTimeout(() => searchInput.focus(), 150);
  };

  const closeSearch = () => {
    searchModal.classList.remove('active');
    searchModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; // restore scrolling
    searchInput.value = '';
    searchResults.innerHTML = '';
  };

  searchBtn.addEventListener('click', openSearch);
  closeSearchBtn.addEventListener('click', closeSearch);
  searchBackdrop.addEventListener('click', closeSearch);

  // Close modal on escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchModal.classList.contains('active')) {
      closeSearch();
    }
  });

  // Render match list as user types
  searchInput.addEventListener('input', (e) => {
    const query = e.target.value.toLowerCase().trim();
    if (query.length < 2) {
      searchResults.innerHTML = '';
      return;
    }

    // Search matches in mock database
    const matches = articlesDatabase.filter(article => 
      article.title.toLowerCase().includes(query) || 
      article.category.toLowerCase().includes(query) || 
      article.author.toLowerCase().includes(query)
    );

    if (matches.length === 0) {
      searchResults.innerHTML = '<p class="search-no-results">No articles found. Try another query.</p>';
      return;
    }

    searchResults.innerHTML = matches.map(article => `
      <a href="#" class="search-result-item">
        <img class="search-result-img" src="${article.image}" alt="${article.title}">
        <div class="search-result-info">
          <h4 class="search-result-title">${article.title}</h4>
          <span class="search-result-meta">${article.category} • By ${article.author} • ${article.readTime}</span>
        </div>
      </a>
    `).join('');
  });

  // ==========================================================================
  // Trending Section Slider Scroll Action
  // ==========================================================================
  const trendingSlider = document.getElementById('trending-slider');
  const sliderNextBtn = document.getElementById('slider-next-btn');

  if (trendingSlider && sliderNextBtn) {
    sliderNextBtn.addEventListener('click', () => {
      const scrollAmount = 300; // rough width of cards
      const maxScroll = trendingSlider.scrollWidth - trendingSlider.clientWidth;
      
      // Loop slider back if at end
      if (trendingSlider.scrollLeft >= maxScroll - 5) {
        trendingSlider.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        trendingSlider.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    });
  }

  // ==========================================================================
  // Latest Articles Page Rendering & Carousel pagination dots
  // ==========================================================================
  const articlesGrid = document.getElementById('articles-grid');
  const prevPageBtn = document.getElementById('prev-page-btn');
  const nextPageBtn = document.getElementById('next-page-btn');
  const paginationDotsContainer = document.getElementById('pagination-dots');
  const dots = paginationDotsContainer.querySelectorAll('.dot');
  
  let currentPage = 1;

  const renderArticlesPage = (page) => {
    currentPage = page;
    const pageArticles = articlesDatabase.filter(art => art.isGrid && art.page === page);
    
    // Animate opacity transition
    articlesGrid.style.opacity = '0';
    
    setTimeout(() => {
      articlesGrid.innerHTML = pageArticles.map(article => `
        <article class="article-card" data-category="${article.category.toLowerCase()}">
          <div class="card-image-wrapper">
            <img src="${article.image}" alt="${article.title}" loading="lazy">
          </div>
          <div class="article-card-content">
            <span class="card-badge ${article.badgeClass}">${article.category}</span>
            <h3 class="article-title"><a href="#">${article.title}</a></h3>
            <div class="article-card-footer">
              <div class="author-info">
                <img src="${article.authorImg}" alt="${article.author}" class="author-img">
                <span class="author-name">${article.author}</span>
              </div>
              <span class="read-time">${article.readTime}</span>
            </div>
          </div>
        </article>
      `).join('');
      
      articlesGrid.style.opacity = '1';
      articlesGrid.style.transition = 'opacity 0.3s ease';
    }, 200);

    // Disable/Enable arrow states
    prevPageBtn.disabled = page === 1;
    nextPageBtn.disabled = page === 2;

    // Toggle active state dots
    dots.forEach(dot => {
      const dotPage = parseInt(dot.getAttribute('data-page'));
      if (dotPage === page) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  };

  // Add event triggers to navigation
  if (prevPageBtn && nextPageBtn) {
    prevPageBtn.addEventListener('click', () => {
      if (currentPage > 1) renderArticlesPage(currentPage - 1);
    });

    nextPageBtn.addEventListener('click', () => {
      if (currentPage < 2) renderArticlesPage(currentPage + 1);
    });

    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        const dotPage = parseInt(dot.getAttribute('data-page'));
        renderArticlesPage(dotPage);
      });
    });
  }

  // ==========================================================================
  // Newsletter form signup micro-animation & verification
  // ==========================================================================
  const newsletterForm = document.getElementById('newsletter-form');
  const newsletterEmail = document.getElementById('newsletter-email');
  const newsletterSubmitBtn = document.getElementById('newsletter-submit-btn');
  const newsletterSuccess = document.getElementById('newsletter-success');
  const btnText = newsletterSubmitBtn.querySelector('.btn-text');
  const spinnerIcon = newsletterSubmitBtn.querySelector('.spinner-icon');

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailValue = newsletterEmail.value.trim();
    const inputContainer = newsletterEmail.parentElement;

    if (!emailRegex.test(emailValue)) {
      inputContainer.classList.add('invalid');
      return;
    }

    inputContainer.classList.remove('invalid');
    
    // Micro-animation loading spinner state
    newsletterEmail.disabled = true;
    newsletterSubmitBtn.disabled = true;
    btnText.textContent = 'Joining...';
    spinnerIcon.classList.remove('hidden');

    // Simulate API request call
    setTimeout(() => {
      newsletterForm.classList.add('hidden');
      newsletterSuccess.classList.remove('hidden');
    }, 1500);
  });

  // Remove invalid state when typing new symbols
  newsletterEmail.addEventListener('input', () => {
    newsletterEmail.parentElement.classList.remove('invalid');
  });

  // ==========================================================================
  // Scroll back-to-top handler
  // ==========================================================================
  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn.style.opacity = '1';
      backToTopBtn.style.pointerEvents = 'auto';
      backToTopBtn.style.transform = 'translateY(0)';
    } else {
      backToTopBtn.style.opacity = '0';
      backToTopBtn.style.pointerEvents = 'none';
      backToTopBtn.style.transform = 'translateY(10px)';
    }
  });

  // Initial style setting for back to top
  backToTopBtn.style.opacity = '0';
  backToTopBtn.style.pointerEvents = 'none';
  backToTopBtn.style.transform = 'translateY(10px)';
  backToTopBtn.style.transition = 'opacity 0.2s ease, transform 0.2s ease, background-color 0.2s ease';

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

});
