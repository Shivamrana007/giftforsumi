let currentPage = 1;
const totalPages = 8;

function nextPage() {
    if (currentPage < totalPages) {
        // 1. Hide current page
        const currentScreen = document.getElementById(`page-${currentPage}`);
        currentScreen.classList.remove('active');
        currentScreen.classList.add('hidden');
        
        // 2. Increment
        currentPage++;
        
        // 3. Show next page
        const nextScreen = document.getElementById(`page-${currentPage}`);
        nextScreen.classList.remove('hidden');
        // Force Reflow
        void nextScreen.offsetWidth;
        nextScreen.classList.add('active');
        
        // 4. Update Progress Bar
        updateProgress();
    }
}

function updateProgress() {
    const fill = document.getElementById('progress-fill');
    const percentage = (currentPage / totalPages) * 100;
    fill.style.width = `${percentage}%`;
}

function resetApp() {
    // Hide current page (Page 8)
    document.getElementById(`page-${totalPages}`).classList.remove('active');
    document.getElementById(`page-${totalPages}`).classList.add('hidden');
    
    // Reset to 1
    currentPage = 1;
    const firstScreen = document.getElementById('page-1');
    firstScreen.classList.remove('hidden');
    firstScreen.classList.add('active');
    
    updateProgress();
}

// POPUP DATA
const popups = {
    support: {
        title: "My Support System",
        text: "Kushagra here: Whenever I'm stressed, you are the first person I want to talk to. Thank you for listening to my rants.",
        icon: "🛡️"
    },
    happiness: {
        title: "My Happiness",
        text: "You have a magic ability to make me smile. Your energy is contagious and I love it.",
        icon: "✨"
    },
    bond: {
        title: "Our Bond",
        text: "6 Months down! We went from strangers to besties so fast. The vibe is unmatched.",
        icon: "🤞"
    }
};

function openPopup(key) {
    const overlay = document.getElementById('popup-overlay');
    const title = document.getElementById('popup-title');
    const text = document.getElementById('popup-text');
    const icon = document.getElementById('popup-icon');

    if(popups[key]) {
        title.innerText = popups[key].title;
        text.innerText = popups[key].text;
        icon.innerText = popups[key].icon;
        overlay.classList.remove('hidden');
        overlay.style.display = 'flex';
    }
}

function closePopup() {
    const overlay = document.getElementById('popup-overlay');
    overlay.classList.add('hidden');
    setTimeout(() => { overlay.style.display = 'none'; }, 200);
}