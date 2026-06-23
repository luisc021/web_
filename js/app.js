const textElement = document.querySelector('.typewriter-text');
const phrases = ['Computer Science student', 'Autodidacta', 'Desarrollador'];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;
function typeWriter() {
    const currentPhrase = phrases[phraseIndex];
   
    if (isDeleting) {
        textElement.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
    } else {
        textElement.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
    }
    let typeSpeed = isDeleting ? 50 : 100;
    if (!isDeleting && charIndex === currentPhrase.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        typeSpeed = 500;
    }
    setTimeout(typeWriter, typeSpeed);
}
document.addEventListener('DOMContentLoaded', () => {
    if (textElement) {
        setTimeout(typeWriter, 500);
    }
});