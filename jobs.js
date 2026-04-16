document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const jobsGrid = document.getElementById('jobsGrid');
    const searchInput = document.getElementById('searchInput');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const noResultsDiv = document.getElementById('noResults');
    
    let allJobCards = [];
    
    // Initialize - get all job cards
    function getAllJobCards() {
        return document.querySelectorAll('.job-card');
    }
    
    // Update the job cards reference
    function updateJobCards() {
        allJobCards = getAllJobCards();
    }
    
    // Filter jobs based on category and search text
    function filterJobs() {
        updateJobCards();
        
        const activeFilter = document.querySelector('.filter-btn.active-filter');
        const currentFilter = activeFilter ? activeFilter.getAttribute('data-filter') : 'all';
        
        const searchTerm = searchInput.value.toLowerCase().trim();
        
        let visibleCount = 0;
        
        allJobCards.forEach(card => {
            const cardCategory = card.getAttribute('data-category');
            const cardTitle = card.getAttribute('data-title') || '';
            const jobTitleElement = card.querySelector('.job-title');
            const jobTitle = jobTitleElement ? jobTitleElement.textContent.toLowerCase() : cardTitle.toLowerCase();
            
            // Check category match
            let categoryMatch = false;
            if (currentFilter === 'all') {
                categoryMatch = true;
            } else if (currentFilter === 'developer' && cardCategory === 'developer') {
                categoryMatch = true;
            } else if (currentFilter === 'worker' && cardCategory === 'worker') {
                categoryMatch = true;
            }
            
            // Check search match
            const searchMatch = searchTerm === '' || jobTitle.includes(searchTerm);
            
            // Show/hide card
            if (categoryMatch && searchMatch) {
                card.classList.remove('hide-card');
                visibleCount++;
            } else {
                card.classList.add('hide-card');
            }
        });
        
        // Show/hide no results message
        if (visibleCount === 0) {
            noResultsDiv.style.display = 'block';
        } else {
            noResultsDiv.style.display = 'none';
        }
    }
    
    // Apply button handler
    function handleApplyClick(jobTitle) {
        alert(`✅ You applied for "${jobTitle}"!\n\nThe employer will review your application and contact you soon.`);
    }
    
    // Attach event listeners to all apply buttons
    function attachApplyButtonListeners() {
        const applyBtns = document.querySelectorAll('.apply-btn');
        applyBtns.forEach(btn => {
            // Remove existing listener to avoid duplicates
            btn.removeEventListener('click', applyButtonHandler);
            btn.addEventListener('click', applyButtonHandler);
        });
    }
    
    function applyButtonHandler(e) {
        e.preventDefault();
        e.stopPropagation();
        const jobTitle = this.getAttribute('data-job');
        if (jobTitle) {
            handleApplyClick(jobTitle);
        } else {
            // Fallback: try to get job title from card
            const card = this.closest('.job-card');
            const titleElement = card?.querySelector('.job-title');
            const title = titleElement ? titleElement.textContent : 'this job';
            handleApplyClick(title);
        }
    }
    
    // Filter button click handlers
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active class
            filterBtns.forEach(b => b.classList.remove('active-filter'));
            btn.classList.add('active-filter');
            
            // Apply filters
            filterJobs();
        });
    });
    
    // Search input handler (real-time)
    searchInput.addEventListener('input', () => {
        filterJobs();
    });
    
    // Initialize
    function init() {
        updateJobCards();
        attachApplyButtonListeners();
        filterJobs(); // Apply initial filter
        
        // Watch for dynamically added cards (if any)
        const observer = new MutationObserver(() => {
            updateJobCards();
            attachApplyButtonListeners();
            filterJobs();
        });
        
        observer.observe(jobsGrid, { childList: true, subtree: true });
    }
    
    init();
    
    // Optional: Add keyboard support for search (Enter key not needed as it's real-time)
    console.log('[GigFlow] Jobs section initialized with filter and search');
});