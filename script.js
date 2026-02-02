document.addEventListener("DOMContentLoaded", () => {
    const yesBtn = document.getElementById('yesBtn');
    const noBtn = document.getElementById('noBtn');
    const interactionZone = document.getElementById('interactionZone');
    const celebration = document.getElementById('celebration');

    let noCount = 0;
    const phrases = ["No", "Rethink that?", "Last chance!","I will get you ice cream", "Pretty please?", "I'm heartbroken", "JUST SAY YES"];

    const handleNo = () => {
        noCount++;
        if (noCount < phrases.length) noBtn.innerText = phrases[noCount];
        
        // YES button expands to dominate the screen
        const scale = 1 + (noCount * 0.4);
        yesBtn.style.transform = `scale(${scale})`;
        yesBtn.style.zIndex = "100";
        
        // Dim the No button
        noBtn.style.opacity = Math.max(0.2, 1 - (noCount * 0.2));
    };

    const handleYes = () => {
        interactionZone.classList.add('hidden');
        document.querySelector('.carousel-viewport').style.opacity = "0.3";
        celebration.classList.remove('hidden');
        
        confetti({
            particleCount: 200,
            spread: 90,
            origin: { y: 0.7 },
            colors: ['#ff003c', '#ffffff']
        });
    };

    yesBtn.addEventListener('click', handleYes);
    noBtn.addEventListener('click', handleNo);
    
    // Smooth touch for mobile
    yesBtn.addEventListener('touchstart', (e) => { e.preventDefault(); handleYes(); });
    noBtn.addEventListener('touchstart', (e) => { e.preventDefault(); handleNo(); });
});