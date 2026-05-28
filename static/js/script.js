document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generate-btn');
    const quoteText = document.getElementById('current-quote');
    const quoteAuthor = document.getElementById('current-author');
    const quoteContent = document.querySelector('.quote-content');
    const loader = document.getElementById('loader');
    const historyContainer = document.getElementById('history-container');
    const historyCount = document.getElementById('history-count');

    // Fetch initial history when page loads
    fetchHistory();

    generateBtn.addEventListener('click', async () => {
        setLoadingState(true);
        
        try {
            // Hit our Flask API which talks to external API and saves to DB
            const response = await fetch('/api/generate');
            const data = await response.json();
            
            if (data.success) {
                displayQuote(data.quote, data.author);
                fetchHistory(); // Refresh history immediately to show the new quote
            } else {
                displayQuote('Oops! The inspiration well is temporarily dry. Please try again.', 'System');
                console.error(data.error);
            }
        } catch (error) {
            displayQuote('A connection error occurred. Check your network and try again.', 'System');
            console.error('Error fetching quote:', error);
        } finally {
            setLoadingState(false);
        }
    });

    function setLoadingState(isLoading) {
        if (isLoading) {
            generateBtn.disabled = true;
            quoteContent.style.opacity = '0';
            loader.style.display = 'block';
        } else {
            generateBtn.disabled = false;
            loader.style.display = 'none';
            quoteContent.style.opacity = '1';
        }
    }

    function displayQuote(quote, author) {
        quoteText.textContent = `"${quote}"`;
        quoteAuthor.textContent = `- ${author}`;
        
        // Retrigger animation
        quoteContent.classList.remove('animate-pop');
        void quoteContent.offsetWidth; // Trigger reflow to restart animation
        quoteContent.classList.add('animate-pop');
    }

    async function fetchHistory() {
        try {
            const response = await fetch('/api/history');
            const data = await response.json();
            
            if (data.success) {
                renderHistory(data.history);
            }
        } catch (error) {
            console.error('Error fetching history:', error);
        }
    }

    function renderHistory(historyList) {
        historyContainer.innerHTML = '';
        historyCount.textContent = historyList.length;
        
        if (historyList.length === 0) {
            historyContainer.innerHTML = `
                <div class="glass-card history-card" style="grid-column: 1 / -1; text-align: center;">
                    <p style="color: var(--text-light)">No quotes in history yet. Generate one above!</p>
                </div>
            `;
            return;
        }

        historyList.forEach((item, index) => {
            // Format timestamp nicely
            const date = new Date(item.timestamp).toLocaleString(undefined, { 
                month: 'short', 
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });

            const card = document.createElement('div');
            card.className = 'glass-card history-card animate-pop';
            // Staggered animation based on index
            card.style.animationDelay = `${index * 0.05}s`;
            
            card.innerHTML = `
                <div class="history-text">"${item.quote}"</div>
                <div class="history-meta">
                    <span class="history-author">- ${item.author}</span>
                    <span class="history-date"><i class="fa-regular fa-clock"></i> ${date}</span>
                </div>
            `;
            
            historyContainer.appendChild(card);
        });
    }
});
