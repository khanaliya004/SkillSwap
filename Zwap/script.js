/* ============ Dark/Light Mode Toggle ============ */
const modeToggle = document.getElementById('modeToggle');
if (modeToggle) {
    modeToggle.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        const icon = modeToggle.querySelector('i');
        if (document.body.classList.contains('light-mode')) {
            icon.classList.replace('fa-moon', 'fa-sun');
            localStorage.setItem('theme', 'light');
        } else {
            icon.classList.replace('fa-sun', 'fa-moon');
            localStorage.setItem('theme', 'dark');
        }
    });

    if (localStorage.getItem('theme') === 'light') {
        document.body.classList.add('light-mode');
        modeToggle.querySelector('i').classList.replace('fa-moon', 'fa-sun');
    }
}

/* ============ Navbar Scroll Effect ============ */
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar-custom');
    if (navbar) {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
    }
    const backBtn = document.getElementById('backToTop');
    if (backBtn) {
        backBtn.style.display = window.scrollY > 500 ? 'flex' : 'none';
    }
});

/* ============ Scroll Reveal ============ */
function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;
        const elementVisible = 100;
        if (elementTop < windowHeight - elementVisible) {
            el.classList.add('visible');
        }
    });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

/* ============ Counter Animation (Statistics) ============ */
function animateCounters() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const speed = 80;
        const updateCount = () => {
            const current = +counter.innerText;
            const increment = target / speed;
            if (current < target) {
                counter.innerText = Math.ceil(current + increment);
                setTimeout(updateCount, 20);
            } else {
                counter.innerText = target;
            }
        };
        updateCount();
    });
}

const statsSection = document.getElementById('stats');
if (statsSection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });
    observer.observe(statsSection);
}

/* ============ Chat Typing Indicator ============ */
const typingIndicator = document.getElementById('typingIndicator');
const messageInput = document.getElementById('messageInput');
if (messageInput) {
    messageInput.addEventListener('input', () => {
        if (typingIndicator) typingIndicator.style.display = messageInput.value ? 'block' : 'none';
    });
}

/* ==================== SEND TEXT MESSAGE + REPLY ==================== */
const sendBtn = document.getElementById('sendMessageBtn');  // ID matches your HTML

function sendMessage() {
    const input = document.getElementById('messageInput');
    if (!input) return;
    const text = input.value.trim();
    if (text === '') return;

    const messagesDiv = document.getElementById('chatMessages');
    if (!messagesDiv) return;

    // Create sent bubble
    const sentBubble = document.createElement('div');
    sentBubble.className = 'message-bubble message-sent';
    sentBubble.textContent = text;
    messagesDiv.firstElementChild.appendChild(sentBubble);

    // Clear input
    input.value = '';
    if (typingIndicator) typingIndicator.style.display = 'none';

    // Auto-scroll to bottom
    messagesDiv.scrollTop = messagesDiv.scrollHeight;

    // Simulate a reply after 1 second
    setTimeout(() => {
        simulateReply();
    }, 1000);
}

// Send on Enter key (not Shift+Enter)
if (messageInput) {
    messageInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
}

if (sendBtn) {
    sendBtn.addEventListener('click', sendMessage);
}

function simulateReply() {
    const messagesDiv = document.getElementById('chatMessages');
    if (!messagesDiv) return;
    const replies = [
        "That sounds interesting!",
        "Can you tell me more?",
        "I see, got it 👍",
        "Sure, I'll check that out.",
        "Haha, nice!",
        "Alright, talk soon."
    ];
    const randomReply = replies[Math.floor(Math.random() * replies.length)];
    const receivedBubble = document.createElement('div');
    receivedBubble.className = 'message-bubble message-received';
    receivedBubble.textContent = randomReply;
    messagesDiv.firstElementChild.appendChild(receivedBubble);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

/* ============ Skill Search Filter ============ */
const skillSearch = document.getElementById('skillSearch');
if (skillSearch) {
    skillSearch.addEventListener('input', function(e) {
        const filter = e.target.value.toLowerCase();
        const cards = document.querySelectorAll('.skill-card');
        cards.forEach(card => {
            const text = card.innerText.toLowerCase();
            card.parentElement.style.display = text.includes(filter) ? '' : 'none';
        });
    });
}

/* ==================== VOICE NOTE (FAKE) ==================== */
const micBtn = document.getElementById('micBtn');
const voiceRecorderUI = document.getElementById('voiceRecorderUI');
const stopRecordingBtn = document.getElementById('stopRecording');
const waveform = document.getElementById('waveform');
const recordTimer = document.getElementById('recordTimer');
let recordingInterval, seconds = 0;
let waveAnimationInterval;

if (micBtn && voiceRecorderUI && stopRecordingBtn) {
    micBtn.addEventListener('click', () => {
        voiceRecorderUI.classList.remove('d-none');
        micBtn.classList.add('d-none');
        startFakeRecording();
    });
    stopRecordingBtn.addEventListener('click', stopFakeRecording);
}

function startFakeRecording() {
    waveform.innerHTML = '';
    for (let i = 0; i < 15; i++) {
        const bar = document.createElement('div');
        bar.style.width = '4px';
        bar.style.background = '#8b5cf6';
        bar.style.marginRight = '2px';
        bar.style.height = '10px';
        bar.style.borderRadius = '2px';
        bar.classList.add('wave-bar');
        waveform.appendChild(bar);
    }
    animateWaveBars();
    seconds = 0;
    recordTimer.textContent = '00:00';
    recordingInterval = setInterval(() => {
        seconds++;
        let mins = Math.floor(seconds / 60).toString().padStart(2, '0');
        let secs = (seconds % 60).toString().padStart(2, '0');
        recordTimer.textContent = `${mins}:${secs}`;
    }, 1000);
}

function animateWaveBars() {
    const bars = document.querySelectorAll('.wave-bar');
    waveAnimationInterval = setInterval(() => {
        bars.forEach(bar => {
            bar.style.height = Math.floor(Math.random() * 20 + 5) + 'px';
        });
    }, 200);
}

function stopFakeRecording() {
    clearInterval(recordingInterval);
    clearInterval(waveAnimationInterval);
    voiceRecorderUI.classList.add('d-none');
    micBtn.classList.remove('d-none');
    addVoiceBubble(recordTimer.textContent);
}

function addVoiceBubble(duration) {
    const messagesDiv = document.getElementById('chatMessages');
    if (!messagesDiv) return;
    const voiceBubble = document.createElement('div');
    voiceBubble.className = 'message-bubble message-sent d-flex align-items-center gap-2';
    voiceBubble.innerHTML = `
        <i class="fas fa-play play-voice" style="cursor:pointer;"></i>
        <div class="voice-waveform-sm" style="width:80px; height:20px; background:rgba(255,255,255,0.2); border-radius:10px;"></div>
        <small>${duration}</small>
    `;
    messagesDiv.firstElementChild.appendChild(voiceBubble);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
    const playBtn = voiceBubble.querySelector('.play-voice');
    playBtn.addEventListener('click', function() {
        this.classList.toggle('fa-play');
        this.classList.toggle('fa-pause');
    });
}

/* ==================== IMAGE SHARING ==================== */
const imageInput = document.getElementById('imageInput');
const imagePreviewModalEl = document.getElementById('imagePreviewModal');
let imagePreviewModal;
if (imagePreviewModalEl) {
    imagePreviewModal = new bootstrap.Modal(imagePreviewModalEl);
}
const previewImage = document.getElementById('previewImage');
const sendImageBtn = document.getElementById('sendImageBtn');

if (imageInput) {
    imageInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file && previewImage && imagePreviewModal) {
            const reader = new FileReader();
            reader.onload = (event) => {
                previewImage.src = event.target.result;
                imagePreviewModal.show();
            };
            reader.readAsDataURL(file);
        }
    });
}

if (sendImageBtn) {
    sendImageBtn.addEventListener('click', () => {
        if (previewImage && imagePreviewModal) {
            const imgSrc = previewImage.src;
            addImageBubble(imgSrc);
            imagePreviewModal.hide();
            if (imageInput) imageInput.value = '';
        }
    });
}

function addImageBubble(src) {
    const messagesDiv = document.getElementById('chatMessages');
    if (!messagesDiv) return;
    const imgBubble = document.createElement('div');
    imgBubble.className = 'message-bubble message-sent p-1';
    imgBubble.innerHTML = `<img src="${src}" class="rounded" style="max-width:200px; cursor:pointer;" onclick="openImageLightbox(this.src)">`;
    messagesDiv.firstElementChild.appendChild(imgBubble);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
}

function openImageLightbox(src) {
    const w = window.open('', '_blank');
    w.document.write(`<img src="${src}" style="max-width:100%; height:auto;">`);
}

/* ==================== CALLING ==================== */
const callBtn = document.getElementById('callBtn');
const callingModalEl = document.getElementById('callingModal');
let callingModal;
if (callingModalEl) {
    callingModal = new bootstrap.Modal(callingModalEl);
}
const callingState = document.getElementById('callingState');
const inCallState = document.getElementById('inCallState');
const callStatus = document.getElementById('callStatus');
const callTimer = document.getElementById('callTimer');
let callSeconds = 0, callInterval;

if (callBtn && callingModal) {
    callBtn.addEventListener('click', () => {
        callingModal.show();
        if (callingState) callingState.classList.remove('d-none');
        if (inCallState) inCallState.classList.add('d-none');
        if (callStatus) callStatus.textContent = 'Calling...';
        setTimeout(() => {
            if (callingState) callingState.classList.add('d-none');
            if (inCallState) inCallState.classList.remove('d-none');
            callSeconds = 0;
            if (callTimer) callTimer.textContent = '00:00';
            callInterval = setInterval(() => {
                callSeconds++;
                let mins = Math.floor(callSeconds / 60).toString().padStart(2, '0');
                let secs = (callSeconds % 60).toString().padStart(2, '0');
                if (callTimer) callTimer.textContent = `${mins}:${secs}`;
            }, 1000);
        }, 3000);
    });
}

const declineCallBtn = document.getElementById('declineCallBtn');
if (declineCallBtn && callingModal) {
    declineCallBtn.addEventListener('click', () => {
        clearInterval(callInterval);
        callingModal.hide();
    });
}

const endCallBtn = document.getElementById('endCallBtn');
if (endCallBtn && callingModal) {
    endCallBtn.addEventListener('click', () => {
        clearInterval(callInterval);
        callingModal.hide();
    });
}

if (callingModalEl) {
    callingModalEl.addEventListener('hidden.bs.modal', () => {
        clearInterval(callInterval);
        if (callingState) callingState.classList.remove('d-none');
        if (inCallState) inCallState.classList.add('d-none');
    });
}

/* ==================== EMOJI PICKER ==================== */
const emojiBtn = document.getElementById('emojiBtn');
const emojiPicker = document.getElementById('emojiPicker');
if (emojiBtn && emojiPicker && messageInput) {
    const emojis = ['😀','😂','😍','🥰','😎','🤩','😇','🙃','😴','🤔','😬','👍','👎','❤️','🔥','🎉','✨','💯','🤝','🙏','💪','📚','🕐','✅','❌'];
    emojis.forEach(emoji => {
        const span = document.createElement('span');
        span.textContent = emoji;
        emojiPicker.appendChild(span);
    });

    emojiBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        emojiPicker.classList.toggle('d-none');
    });

    emojiPicker.addEventListener('click', (e) => {
        if (e.target.tagName === 'SPAN') {
            messageInput.value += e.target.textContent;
            messageInput.focus();
        }
    });

    document.addEventListener('click', (event) => {
        if (!emojiPicker.contains(event.target) && event.target !== emojiBtn) {
            emojiPicker.classList.add('d-none');
        }
    });

    
}