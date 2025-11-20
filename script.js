// Input type management
let currentInputType = 'text';
const newsTextArea = document.getElementById('newsText');
const urlInput = document.getElementById('urlInput');
const videoInput = document.getElementById('videoInput');
const charCount = document.getElementById('charCount');
const countLabel = document.getElementById('countLabel');
const btnText = document.getElementById('btnText');

// Input type selector functionality
document.querySelectorAll('.type-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const type = this.dataset.type;
        switchInputType(type);
        
        // Update active button
        document.querySelectorAll('.type-btn').forEach(b => b.classList.remove('active'));
        this.classList.add('active');
    });
});

function switchInputType(type) {
    currentInputType = type;
    
    // Hide all inputs
    newsTextArea.classList.add('hidden');
    urlInput.classList.add('hidden');
    videoInput.classList.add('hidden');
    
    // Show selected input and update UI
    switch(type) {
        case 'text':
            newsTextArea.classList.remove('hidden');
            newsTextArea.focus();
            btnText.textContent = 'Analyze Content';
            updateCounter();
            break;
        case 'url':
            urlInput.classList.remove('hidden');
            urlInput.focus();
            btnText.textContent = 'Analyze URL';
            updateCounter();
            break;
        case 'video':
            videoInput.classList.remove('hidden');
            videoInput.focus();
            btnText.textContent = 'Analyze Video';
            updateCounter();
            break;
    }
}

// Universal counter function
function updateCounter() {
    let count = 0;
    let label = 'characters';
    
    switch(currentInputType) {
        case 'text':
            count = newsTextArea.value.length;
            label = 'characters';
            break;
        case 'url':
        case 'video':
            const input = currentInputType === 'url' ? urlInput : videoInput;
            count = input.value.length;
            label = input.value.length > 0 ? 'URL ready' : 'characters';
            break;
    }
    
    charCount.textContent = count.toLocaleString();
    countLabel.textContent = label;
}

// Add event listeners for all inputs
newsTextArea.addEventListener('input', updateCounter);
urlInput.addEventListener('input', updateCounter);
videoInput.addEventListener('input', updateCounter);

// Smooth scrolling for navigation links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
        
        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
        this.classList.add('active');
    });
});

// Main detection function
function detectFakeNews() {
    const detectBtn = document.getElementById('detectBtn');
    let content = '';
    let contentType = currentInputType;
    
    // Get content based on current input type
    switch(currentInputType) {
        case 'text':
            content = newsTextArea.value.trim();
            if (!content) {
                showNotification('Please enter some news content first.', 'warning');
                return;
            }
            if (content.length < 50) {
                showNotification('Please enter at least 50 characters for better analysis.', 'warning');
                return;
            }
            break;
            
        case 'url':
            content = urlInput.value.trim();
            if (!content) {
                showNotification('Please enter a URL to analyze.', 'warning');
                return;
            }
            if (!isValidURL(content)) {
                showNotification('Please enter a valid URL (e.g., https://example.com/article).', 'warning');
                return;
            }
            break;
            
        case 'video':
            content = videoInput.value.trim();
            if (!content) {
                showNotification('Please enter a video URL to analyze.', 'warning');
                return;
            }
            if (!isValidURL(content)) {
                showNotification('Please enter a valid video URL.', 'warning');
                return;
            }
            break;
    }
    
    // Show loading state
    detectBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Analyzing...';
    detectBtn.disabled = true;
    
    // Simulate API call delay
    setTimeout(() => {
        showResult(content, contentType);
        detectBtn.innerHTML = `<i class="fas fa-search"></i> <span id="btnText">${btnText.textContent}</span>`;
        detectBtn.disabled = false;
    }, 2000);
}

// URL validation function
function isValidURL(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}

// Show result modal with animation
function showResult(content, contentType) {
    const modal = document.getElementById('resultModal');
    const resultIcon = document.getElementById('resultIcon');
    const resultStatus = document.getElementById('resultStatus');
    const confidenceFill = document.getElementById('confidenceFill');
    const confidenceValue = document.getElementById('confidenceValue');
    const resultDetails = document.getElementById('resultDetails');
    
    // Generate random result for demo
    const isReal = Math.random() > 0.5;
    const confidence = Math.floor(Math.random() * 30) + 70; // 70-99%
    
    // Update modal content
    if (isReal) {
        resultIcon.innerHTML = '<i class="fas fa-check-circle"></i>';
        resultIcon.className = 'result-icon real';
        resultStatus.textContent = 'Likely Authentic';
        resultStatus.style.color = '#28a745';
        let analysisText = '';
        switch(contentType) {
            case 'text':
                analysisText = 'Our AI model has analyzed the text content and found it to be likely authentic. The language patterns, structure, and content indicators suggest this is genuine news content.';
                break;
            case 'url':
                analysisText = `Our AI model has analyzed the webpage content from the provided URL and found it to be likely authentic. The source appears credible and the content structure is consistent with legitimate news.`;
                break;
            case 'video':
                analysisText = 'Our AI model has analyzed the video content and metadata, finding it to be likely authentic. The visual and audio patterns suggest this is genuine news content.';
                break;
        }
        resultDetails.innerHTML = `
            <strong>Analysis Summary:</strong><br>
            ${analysisText}
            <br><br>
            <em>Note: This is a demo result. Backend integration is pending.</em>
        `;
    } else {
        resultIcon.innerHTML = '<i class="fas fa-exclamation-triangle"></i>';
        resultIcon.className = 'result-icon fake';
        resultStatus.textContent = 'Potentially Fake';
        resultStatus.style.color = '#dc3545';
        let analysisText = '';
        switch(contentType) {
            case 'text':
                analysisText = 'Our AI model has detected potential indicators of misinformation. The content shows patterns commonly associated with fake news, including sensational language and questionable claims.';
                break;
            case 'url':
                analysisText = 'Our AI model has detected potential indicators of misinformation from the analyzed webpage. The source may be unreliable and the content structure shows patterns associated with fake news.';
                break;
            case 'video':
                analysisText = 'Our AI model has detected potential indicators of misinformation in the video content. The visual patterns, audio cues, or metadata suggest this may contain false information.';
                break;
        }
        resultDetails.innerHTML = `
            <strong>Analysis Summary:</strong><br>
            ${analysisText}
            <br><br>
            <em>Note: This is a demo result. Backend integration is pending.</em>
        `;
    }
    
    confidenceValue.textContent = confidence + '%';
    
    // Show modal
    modal.classList.remove('hidden');
    
    // Animate confidence bar
    setTimeout(() => {
        confidenceFill.style.width = confidence + '%';
    }, 300);
}

// Close modal functions
function closeResult() {
    document.getElementById('resultModal').classList.add('hidden');
}

function analyzeAnother() {
    closeResult();
    
    // Clear all inputs
    newsTextArea.value = '';
    urlInput.value = '';
    videoInput.value = '';
    
    updateCounter();
    
    // Focus on current input
    switch(currentInputType) {
        case 'text':
            newsTextArea.focus();
            break;
        case 'url':
            urlInput.focus();
            break;
        case 'video':
            videoInput.focus();
            break;
    }
}

// Event listeners for modal
document.getElementById('closeModal').addEventListener('click', closeResult);
document.querySelector('.modal-overlay').addEventListener('click', closeResult);

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeResult();
    }
});

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'warning' ? 'exclamation-triangle' : 'info-circle'}"></i>
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add notification styles
    notification.style.cssText = `
        position: fixed;
        top: 90px;
        right: 20px;
        background: ${type === 'warning' ? '#fff3cd' : '#d1ecf1'};
        color: ${type === 'warning' ? '#856404' : '#0c5460'};
        border: 1px solid ${type === 'warning' ? '#ffeaa7' : '#bee5eb'};
        border-radius: 8px;
        padding: 15px 20px;
        display: flex;
        align-items: center;
        gap: 10px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
        z-index: 3000;
        animation: slideInRight 0.3s ease;
        max-width: 400px;
    `;
    
    const button = notification.querySelector('button');
    button.style.cssText = `
        background: none;
        border: none;
        cursor: pointer;
        color: inherit;
        margin-left: auto;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Add CSS animation for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;
document.head.appendChild(style);

// Initialize page
document.addEventListener('DOMContentLoaded', function() {
    // Focus on default input when page loads
    newsTextArea.focus();
    
    // Add enter key support for detection (Ctrl+Enter for text, Enter for URLs)
    newsTextArea.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.key === 'Enter') {
            detectFakeNews();
        }
    });
    
    urlInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            detectFakeNews();
        }
    });
    
    videoInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
            detectFakeNews();
        }
    });
    
    // Initialize counter
    updateCounter();
});
