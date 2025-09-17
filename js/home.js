const sections = ['introduccion', 'planteamiento', 'justificacion', 'objetivos', 'referente', 'metodologia'];
let currentSection = 0;

function showSection(sectionId) {

    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });
    

    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    

    document.getElementById(sectionId).classList.add('active');
    

    event.target.classList.add('active');
    

    currentSection = sections.indexOf(sectionId);
}

function nextSection() {
    currentSection = (currentSection + 1) % sections.length;
    const nextSectionId = sections[currentSection];
    

    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons[currentSection].click();
}

function previousSection() {
    currentSection = (currentSection - 1 + sections.length) % sections.length;
    const prevSectionId = sections[currentSection];
    

    const navButtons = document.querySelectorAll('.nav-btn');
    navButtons[currentSection].click();
}

document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowLeft') {
        previousSection();
    } else if (e.key === 'ArrowRight') {
        nextSection();
    }
});


document.addEventListener('DOMContentLoaded', function() {
    const content = document.querySelector('.content');
    content.style.transition = 'all 0.3s ease';
});