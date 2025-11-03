// ============================================
// Main JavaScript - PlayWorld
// ============================================

let currentFilter = 'all';
let currentSearch = '';

// ============================================
// Initialize App
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    renderGames();
    initializeEventListeners();
});

// ============================================
// Render Games Grid
// ============================================
function renderGames() {
    const gamesGrid = document.getElementById('gamesGrid');
    const noResults = document.getElementById('noResults');
    
    // Filter games based on category and search
    let filteredGames = gamesData.filter(game => {
        const matchesCategory = currentFilter === 'all' || game.category === currentFilter;
        const matchesSearch = game.title.toLowerCase().includes(currentSearch.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    // Clear grid
    gamesGrid.innerHTML = '';

    // Show no results message if needed
    if (filteredGames.length === 0) {
        noResults.style.display = 'block';
        return;
    } else {
        noResults.style.display = 'none';
    }

    // Render each game card
    filteredGames.forEach((game, index) => {
        const gameCard = createGameCard(game, index);
        gamesGrid.appendChild(gameCard);
    });
}

// ============================================
// Create Game Card Element
// ============================================
function createGameCard(game, index) {
    const card = document.createElement('div');
    card.className = 'game-card';
    card.style.animationDelay = `${index * 0.05}s`;
    
    card.innerHTML = `
        <div class="game-thumbnail">
            ${game.badge ? `<span class="game-badge">${game.badge}</span>` : ''}
            <span style="font-size: 4rem;">${game.emoji}</span>
        </div>
        <div class="game-info">
            <h3 class="game-title">${game.title}</h3>
            <span class="game-category">${game.category}</span>
        </div>
    `;

    // Add click event to open game
    card.addEventListener('click', () => openGame(game));

    return card;
}

// ============================================
// Open Game in Modal
// ============================================
function openGame(game) {
    const modal = document.getElementById('gameModal');
    const modalTitle = document.getElementById('modalGameTitle');
    const gameFrame = document.getElementById('gameFrame');

    modalTitle.textContent = game.title;
    gameFrame.src = game.file;
    modal.classList.add('active');

    // Prevent body scroll when modal is open
    document.body.style.overflow = 'hidden';

    // Auto-focus iframe when game loads so keyboard works immediately
    gameFrame.onload = function() {
        gameFrame.contentWindow.focus();
    };

    // Also try to focus immediately
    setTimeout(() => {
        gameFrame.contentWindow.focus();
    }, 100);
}

// ============================================
// Close Modal
// ============================================
function closeModal() {
    const modal = document.getElementById('gameModal');
    const gameFrame = document.getElementById('gameFrame');

    modal.classList.remove('active');
    gameFrame.src = '';

    // Restore body scroll
    document.body.style.overflow = 'auto';
}

// ============================================
// Initialize Event Listeners
// ============================================
function initializeEventListeners() {
    // Search functionality
    const searchBar = document.getElementById('searchBar');
    searchBar.addEventListener('input', (e) => {
        currentSearch = e.target.value;
        renderGames();
    });

    // Category filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterBtns.forEach(b => b.classList.remove('active'));
            
            // Add active class to clicked button
            btn.classList.add('active');
            
            // Update filter
            currentFilter = btn.getAttribute('data-category');
            renderGames();
        });
    });

    // Navigation filter links
    const navLinks = document.querySelectorAll('.nav-link[data-filter]');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const filterType = link.getAttribute('data-filter');
            
            if (filterType === 'new') {
                currentFilter = 'all';
                currentSearch = '';
                renderGames();
                highlightNewGames();
            } else if (filterType === 'popular') {
                currentFilter = 'all';
                currentSearch = '';
                renderGames();
                highlightPopularGames();
            }
        });
    });

    // Random game button
    const randomBtn = document.getElementById('randomGameBtn');
    randomBtn.addEventListener('click', playRandomGame);

    // Modal close button
    const closeBtn = document.getElementById('closeModal');
    closeBtn.addEventListener('click', closeModal);

    // Close modal when clicking outside
    const modal = document.getElementById('gameModal');
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // Download button removed
}

// ============================================
// Play Random Game
// ============================================
function playRandomGame() {
    const randomIndex = Math.floor(Math.random() * gamesData.length);
    const randomGame = gamesData[randomIndex];
    openGame(randomGame);
}

// ============================================
// Highlight New Games
// ============================================
function highlightNewGames() {
    const cards = document.querySelectorAll('.game-card');
    cards.forEach(card => {
        const badge = card.querySelector('.game-badge');
        if (badge && badge.textContent === 'new') {
            card.style.animation = 'none';
            setTimeout(() => {
                card.style.animation = 'pulse 1s ease infinite';
            }, 10);
        }
    });

    setTimeout(() => {
        renderGames();
    }, 3000);
}

// ============================================
// Highlight Popular Games
// ============================================
function highlightPopularGames() {
    const cards = document.querySelectorAll('.game-card');
    cards.forEach(card => {
        const badge = card.querySelector('.game-badge');
        if (badge && badge.textContent === 'popular') {
            card.style.animation = 'none';
            setTimeout(() => {
                card.style.animation = 'pulse 1s ease infinite';
            }, 10);
        }
    });

    setTimeout(() => {
        renderGames();
    }, 3000);
}

// Download feature removed

// ============================================
// Pulse Animation (for highlighting)
// ============================================
const style = document.createElement('style');
style.textContent = `
    @keyframes pulse {
        0%, 100% {
            transform: scale(1);
            box-shadow: 0 4px 16px rgba(108, 92, 231, 0.3);
        }
        50% {
            transform: scale(1.05);
            box-shadow: 0 8px 32px rgba(108, 92, 231, 0.5);
        }
    }
`;
document.head.appendChild(style);
