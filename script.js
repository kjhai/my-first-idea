document.addEventListener('DOMContentLoaded', () => {
  const card = document.querySelector('.idea-card');
  
  if (card) {
    // 1. Mouse glow & tilt tracking
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x position within the element
      const y = e.clientY - rect.top;  // y position within the element
      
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
    btn.classList.remove('theme-yellow', 'theme-orange', 'theme-green');
    
    let confettiColors;
    
    // Switch themes based on the current sentence index
    // index 0: '오늘도 힘내세요!' (Default - Blue)
    // index 1: '오늘도 해냈어요!' (Yellow)
    // index 2: '조금씩 나아지고 있어요.' (Orange)
    // index 3: '이대로 계속 가봅시다.' (Green)
    if (currentSentenceIndex === 1) {
      btn.classList.add('theme-yellow');
      confettiColors = ['#fbbf24', '#f59e0b', '#fef08a', '#ffffff'];
    } else if (currentSentenceIndex === 2) {
      btn.classList.add('theme-orange');
      confettiColors = ['#f97316', '#ea580c', '#ffedd5', '#ffffff'];
    } else if (currentSentenceIndex === 3) {
      btn.classList.add('theme-green');
      confettiColors = ['#10b981', '#059669', '#d1fae5', '#ffffff'];
    } else {
      // Default blue theme
      confettiColors = ['#0ea5e9', '#38bdf8', '#818cf8', '#ffffff'];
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
