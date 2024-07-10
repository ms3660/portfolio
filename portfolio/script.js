// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Highlight active navigation link
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - sectionHeight / 3) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').substring(1) === current) {
            link.classList.add('active');
        }
    });
});

// Typing effect
const typingText = document.querySelector('.typing-text .text');
const phrases = [
    'Software Engineer',
    'Full Stack Developer',
    'Machine Learning Enthusiast',
    'Problem Solver'
];
let phraseIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
    const currentPhrase = phrases[phraseIndex];

    if (isDeleting) {
        typingText.textContent = currentPhrase.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingText.textContent = currentPhrase.substring(0, charIndex + 1);
        charIndex++;
    }

    if (!isDeleting && charIndex === currentPhrase.length) {
        isDeleting = true;
        setTimeout(typeEffect, 2000); // Wait before starting to delete
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        setTimeout(typeEffect, 500); // Wait before typing next phrase
    } else {
        setTimeout(typeEffect, isDeleting ? 50 : 100);
    }
}

// Populate experience data
const experienceList = document.querySelector('.experience-list');

experienceData.forEach(experience => {
    const experienceItem = document.createElement('div');
    experienceItem.classList.add('experience-item');

    experienceItem.innerHTML = `
        <h3>${experience.title}</h3>
        <p class="company">${experience.company} | ${experience.location}</p>
        <p class="date">${experience.duration}</p>
        <ul>
            ${experience.description.map(desc => `<li>${desc}</li>`).join('')}
        </ul>
    `;

    experienceList.appendChild(experienceItem);
});

// Populate project data
const projectList = document.querySelector('.project-list');

projectData.forEach(project => {
    const projectItem = document.createElement('div');
    projectItem.classList.add('project-item');

    projectItem.innerHTML = `
        <h3>${project.title}</h3>
        <p class="tech">${project.technologies.join(', ')}</p>
        <ul>
            ${project.description.map(desc => `<li>${desc}</li>`).join('')}
        </ul>
    `;

    projectList.appendChild(projectItem);
});

// Populate education data
const educationList = document.querySelector('.education-list');

educationData.forEach(education => {
    const educationItem = document.createElement('div');
    educationItem.classList.add('education-item');

    educationItem.innerHTML = `
        <h3>${education.institution}</h3>
        <p>${education.degree}</p>
        <p>GPA: ${education.gpa}</p>
        <p>${education.duration}</p>
    `;

    educationList.appendChild(educationItem);
});

// Populate skills data
const skillLists = document.querySelectorAll('.skill-list');

skillLists.forEach((skillList, index) => {
    const skillCategory = Object.keys(skillsData)[index];

    skillList.innerHTML = skillsData[skillCategory].map(skill => `<li>${skill}</li>`).join('');
});

// Start the typing effect
typeEffect();