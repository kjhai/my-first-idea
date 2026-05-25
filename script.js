document.addEventListener('DOMContentLoaded', () => {
  const card = document.querySelector('.idea-card');
  
  if (card) {
    // 1. Mouse glow & tilt tracking for main card
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
      
      // 2. 3D Tilt Effect
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -6; // max tilt 6 degrees
      const rotateY = ((x - centerX) / centerX) * 6;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px) scale(1.01)`;
    });
    
    // Reset card transforms on mouse leave
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)';
    });
  }

  // 3. Mouse glow tracking for review cards
  const reviewCards = document.querySelectorAll('.review-card');
  reviewCards.forEach(rc => {
    rc.addEventListener('mousemove', (e) => {
      const rect = rc.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      rc.style.setProperty('--mouse-x', `${x}px`);
      rc.style.setProperty('--mouse-y', `${y}px`);
    });
  });
});

// Encouraging sentences database
const sentences = [
  "오늘도 힘내세요!",
  "오늘도 해냈어요!",
  "조금씩 나아지고 있어요.",
  "이대로 계속 가봅시다."
];
let currentSentenceIndex = 0;

// Dynamic transition and update logic
function showNextSentence() {
  const heading = document.getElementById('main-heading');
  const btn = document.getElementById('next-btn');
  if (!heading || !btn) return;
  
  // 1. Trigger micro fade-out and blur transition
  heading.style.transition = 'opacity 0.25s cubic-bezier(0.16, 1, 0.3, 1), filter 0.25s ease';
  heading.style.opacity = '0';
  heading.style.filter = 'blur(4px)';
  
  // 2. Cycle text, update button theme classes, and trigger smooth fade-in
  setTimeout(() => {
    currentSentenceIndex = (currentSentenceIndex + 1) % sentences.length;
    heading.textContent = sentences[currentSentenceIndex];
    
    // Reset theme classes
    btn.classList.remove('theme-lime', 'theme-teal', 'theme-emerald');
    
    let confettiColors;
    
    // Switch themes based on the current sentence index to keep it within the green theme palette
    // index 0: '오늘도 힘내세요!' (Default - Mint Green)
    // index 1: '오늘도 해냈어요!' (Lime Green)
    // index 2: '조금씩 나아지고 있어요.' (Teal Green)
    // index 3: '이대로 계속 가봅시다.' (Emerald Green)
    if (currentSentenceIndex === 1) {
      btn.classList.add('theme-lime');
      confettiColors = ['#a3e635', '#84cc16', '#bef264', '#ffffff'];
    } else if (currentSentenceIndex === 2) {
      btn.classList.add('theme-teal');
      confettiColors = ['#2dd4bf', '#0d9488', '#99f6e4', '#ffffff'];
    } else if (currentSentenceIndex === 3) {
      btn.classList.add('theme-emerald');
      confettiColors = ['#10b981', '#047857', '#a7f3d0', '#ffffff'];
    } else {
      // Default primary mint theme
      confettiColors = ['#34d399', '#10b981', '#6ee7b7', '#ffffff'];
    }
    
    heading.style.opacity = '1';
    heading.style.filter = 'blur(0)';
    
    // 3. Play matching confetti pop for direct click feedback
    confetti({
      particleCount: 30,
      spread: 45,
      origin: { y: 0.5 },
      colors: confettiColors
    });
  }, 250);
}
