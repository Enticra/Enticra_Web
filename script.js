/* Background color changes */

// document.addEventListener('DOMContentLoaded', () => {
//   const newsSections = document.querySelectorAll('.news-section');
//   const techstackSections = document.querySelectorAll('.techstack-section');
//   const body = document.body;

//   // Track visibility state
//   let techstackVisible = false;
//   let newsVisible = false;

//   function updateBodyBg() {
//     body.classList.remove('news-visible');
//     body.classList.remove('techstack-visible');
//     if (techstackVisible) {
//       body.classList.add('techstack-visible');
//       console.log('Added techstack-visible class to body');
//     } else if (newsVisible) {
//       body.classList.add('news-visible');
//       console.log('Added news-visible class to body');
//     } else {
//       // No section visible, revert to gradient
//       console.log('Reverted to gradient background');
//     }
//   }

//   const techstackObserver = new IntersectionObserver(
//     (entries) => {
//       techstackVisible = entries.some(entry => entry.isIntersecting);
//       updateBodyBg();
//     },
//     { threshold: [0, 0.01, 0.05, 0.1, 0.25, 0.5, 0.75, 1] }
//   );
//   techstackSections.forEach(section => techstackObserver.observe(section));

//   const newsObserver = new IntersectionObserver(
//     (entries) => {
//       newsVisible = entries.some(entry => entry.isIntersecting);
//       updateBodyBg();
//     },
//     { threshold: [0, 0.01, 0.05, 0.1, 0.25, 0.5, 0.75, 1] }
//   );
//   newsSections.forEach(section => newsObserver.observe(section));
// });


document.addEventListener('DOMContentLoaded', () => {
  const body = document.body;

  const techstackSections = document.querySelectorAll('.techstack-section');
  const newsSections = document.querySelectorAll('.news-section');
  const teamSections = document.querySelectorAll('.team-hero'); // 👈 New section added

  // Track visibility state
  let techstackVisible = false;
  let newsVisible = false;
  let teamVisible = false;

  function updateBodyBg() {
    // Reset all classes first
    body.classList.remove('techstack-visible', 'news-visible');

    if (teamVisible) {
      // Team section visible — revert to default (no class)
      console.log('Team section visible — reverting to default background');
      return;
    }

    if (techstackVisible) {
      body.classList.add('techstack-visible');
      console.log('Added techstack-visible class to body');
    } else if (newsVisible) {
      body.classList.add('news-visible');
      console.log('Added news-visible class to body');
    } else {
      console.log('No tracked sections visible — default background');
    }
  }

  // Observer options
  const options = { threshold: [0, 0.01, 0.1, 0.25, 0.5, 0.75, 1] };

  // 👇 Observe TECHSTACK
  const techstackObserver = new IntersectionObserver(entries => {
    techstackVisible = entries.some(entry => entry.isIntersecting);
    updateBodyBg();
  }, options);
  techstackSections.forEach(section => techstackObserver.observe(section));

  // 👇 Observe NEWS
  const newsObserver = new IntersectionObserver(entries => {
    newsVisible = entries.some(entry => entry.isIntersecting);
    updateBodyBg();
  }, options);
  newsSections.forEach(section => newsObserver.observe(section));

  // 👇 Observe TEAM (new)
  const teamObserver = new IntersectionObserver(entries => {
    teamVisible = entries.some(entry => entry.isIntersecting);
    updateBodyBg();
  }, options);
  teamSections.forEach(section => teamObserver.observe(section));
});


const words = ["Business", "Value", "Innovation", "Scale"];
const chars = "!<>-_\\/[]{}—=+*^?#________";
let counter = 0;

function randomChar() {
  return chars[Math.floor(Math.random() * chars.length)];
}

function scrambleText(el, text, duration = 800) {
  const oldText = el.textContent;
  const length = Math.max(oldText.length, text.length);
  const scrambleDuration = duration;
  const steps = 10;
  let frame = 0;

  const interval = setInterval(() => {
    let result = '';
    for (let i = 0; i < length; i++) {
      if (i < (frame / steps) * length) {
        result += text[i] || '';
      } else {
        result += randomChar();
      }
    }

    el.textContent = result;
    frame++;

    if (frame > steps) {
      clearInterval(interval);
      el.textContent = text;
    }
  }, scrambleDuration / steps);
}

function startScrambleCycle() {
  const el = document.getElementById("scramble-word");
  scrambleText(el, words[counter % words.length]);
  counter++;
}

startScrambleCycle();
setInterval(startScrambleCycle, 2500);


/* What we deliver */
const dropdownToggle = document.querySelector('.dropdown-toggle');
const megaMenu = document.querySelector('.mega-menu');

dropdownToggle.addEventListener('click', e => {
  e.preventDefault(); // prevent default link behavior if any
  megaMenu.classList.toggle('show');
});



/* Logo Scrolling */
window.addEventListener('load', () => {
  const logoScroll = document.querySelector('.logo-scroll');
  const logoSet = document.querySelector('.logo-set');
  const logosContainer = document.querySelector('.logos-container');

  // Width of one logo-set (10 logos + 9 margins of 10px)
  const logoSetWidth = logoSet.getBoundingClientRect().width;

  // Set logo-scroll width (two sets)
  logoScroll.style.width = `${logoSetWidth * 2}px`;

  // Set logos-container width (one set width, to hide overflow)
  logosContainer.style.width = `${logoSetWidth}px`;

  let scrollPos = 0;
  const speed = 0.5;

  function step() {
    scrollPos += speed;
    if (scrollPos >= logoSetWidth) {
      scrollPos = 0;
    }
    logoScroll.style.transform = `translateX(-${scrollPos}px)`;
    requestAnimationFrame(step);
  }

  step();
});


/* Tech Section Letters animation */

document.addEventListener('DOMContentLoaded', () => {
      const animateText = document.getElementById('animate-text');
      const lines = animateText.querySelectorAll('.line');
      const letters = [];

      lines.forEach(line => {
        const text = line.textContent;
        line.innerHTML = ''; // Clear the line

        text.split('').forEach(char => {
          const span = document.createElement('span');
          span.textContent = char;
          line.appendChild(span);
          letters.push(span);
        });
      });

      function updateLettersOnScroll() {
        const rect = animateText.getBoundingClientRect();
        const windowHeight = window.innerHeight;

        const start = windowHeight * 0.1;
        const end = windowHeight * 0.9;
        const sectionHeight = end - start;
        const scrollY = rect.top;

        let progress = 1 - (scrollY - start) / sectionHeight;
        progress = Math.min(Math.max(progress, 0), 1);

        const total = letters.length;
        const visibleLetters = Math.floor(progress * total);

        letters.forEach((span, i) => {
          if (i < visibleLetters) {
            span.style.color = '#FFFFFF';
            span.style.opacity = '1';
          } else {
            span.style.color = '#5e6b75';
            span.style.opacity = '0.3';
          }
        });

        requestAnimationFrame(updateLettersOnScroll);
      }

      requestAnimationFrame(updateLettersOnScroll);
    });

    const text = document.getElementById('animate-text');

    function lerp(a, b, t) {
    return a + (b - a) * t;
    }

    window.addEventListener('scroll', () => {
    let scrollTop = window.scrollY;
    let maxScroll = window.innerHeight;
    let progress = Math.min(scrollTop / maxScroll, 1);

    // Interpolate RGB between dark base and light color
    let r = Math.round(lerp(115, 228, progress));
    let g = Math.round(lerp(120, 237, progress));
    let b = Math.round(lerp(120, 237, progress));

    text.style.color = `rgb(${r}, ${g}, ${b})`;
    });


/* Solution Section */
const tabSoftware = document.getElementById('tab-software');
    const tabDigital = document.getElementById('tab-digital');
    const solutionImage = document.getElementById('solution-image');
    const solutionTitle = document.getElementById('solution-title');
    const solutionList = document.getElementById('solution-list');

    const data = {
      software: {
        image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=500&q=80',
        title: 'Welke software oplossing zoek jij?',
        list: [
          'Customer and management portals',
          'Apps',
          'Websites & CMS',
          'E-commerce solutions',
          'Data Management Platform',
          'Learning Management System'
        ]
      },
      digital: {
        image: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=500&q=80',
        title: 'Ready for your digital transformation?',
        list: [
          'Strategy & Advice',
          'Techinal architecture',
          'Data & AI',
          'Code review',
          'Replatforming'
        ]
      }
    };

    function renderList(section) {
  solutionList.innerHTML = data[section].list.map(item => `
    <li>
      <a href="#" class="list-link">
        <span class="list-text">${item}</span>
        <span class="hover-arrow">↗</span>
      </a>
    </li>
  `).join('');
}


    function updateContent(section) {
      if (section === 'software') {
        tabSoftware.classList.add('active');
        tabDigital.classList.remove('active');
      } else {
        tabDigital.classList.add('active');
        tabSoftware.classList.remove('active');
      }

      solutionImage.src = data[section].image;
      solutionTitle.textContent = data[section].title;
      renderList(section);
    }

    tabSoftware.addEventListener('click', () => updateContent('software'));
    tabDigital.addEventListener('click', () => updateContent('digital'));

    // Initialize with software
    renderList('software');


/* Intro Section */
const container = document.querySelector('.card-container');
const horizontalSection = document.querySelector('.horizontal-scroll-section');

function onScroll() {
  const isDesktop = window.matchMedia('(min-width: 1025px)').matches;

  if (!isDesktop) {
    // Remove transform on tablet/mobile to avoid glitches
    container.style.transform = 'none';
    return;
  }

  const sectionTop = horizontalSection.offsetTop;
  const sectionHeight = horizontalSection.offsetHeight;
  const scrollY = window.scrollY;

  // Check if we're within the horizontal scroll section vertically
  if (scrollY >= sectionTop && scrollY <= sectionTop + sectionHeight - window.innerHeight) {
    // Calculate scroll progress (0 to 1)
    const progress = (scrollY - sectionTop) / (sectionHeight - window.innerHeight);

    // Calculate total horizontal scroll distance needed:
    // subtract window.innerWidth from scrollWidth, then subtract some extra padding to fully show last card
    const extraPaddingRight = 48; // adjust based on your CSS right padding/margin for last card
    const totalScrollX = container.scrollWidth - window.innerWidth - extraPaddingRight;

    // Clamp progress to avoid overscroll
    const clampedProgress = Math.min(Math.max(progress, 0), 1);

    container.style.transform = `translateX(-${clampedProgress * totalScrollX}px)`;
  } else if (scrollY < sectionTop) {
    // Reset transform before entering section
    container.style.transform = 'none';
  } else if (scrollY > sectionTop + sectionHeight - window.innerHeight) {
    // Fix position after section ends
    const extraPaddingRight = 48;
    const totalScrollX = container.scrollWidth - window.innerWidth - extraPaddingRight;
    container.style.transform = `translateX(-${totalScrollX}px)`;
  }
}

// Initial call and add event listener
window.addEventListener('scroll', onScroll);
window.addEventListener('resize', onScroll);
onScroll();

/* News Section */
// document.querySelector('.view-all-btn').addEventListener('click', () => {
//     window.location.href = '/news'; // Update with your news page
//   });
  


/* Techstack Section */
console.log("script.js loaded");

document.addEventListener('DOMContentLoaded', () => {
  console.log("DOM fully loaded and script running");

  const filterButtons = document.querySelectorAll('.techstack-filter-btn');
  const cards = document.querySelectorAll('.techstack-card');

  console.log("filterButtons count:", filterButtons.length);
  console.log("cards count:", cards.length);

  filterButtons.forEach(button => {
    button.addEventListener('click', () => {
      console.log("You clicked filter:", button.textContent.trim());

      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');

      const selectedFilter = button.getAttribute('data-filter');
      console.log("Selected filter:", selectedFilter);

      cards.forEach(card => {
        const category = card.getAttribute('data-category');
        console.log(`Comparing category ${category} to filter ${selectedFilter}`);
        if (selectedFilter === 'Overview' || category === selectedFilter) {
          card.style.display = 'flex';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
});

/* Team Section */
// document.querySelector('.team-hero__btn--primary').addEventListener('click', () => {
//   window.location.href = '/careers';
// });

// document.querySelector('.team-hero__btn--secondary').addEventListener('click', () => {
//   window.location.href = '/about';
// });

/* Team Slider Section */

document.addEventListener('DOMContentLoaded', () => {
  const teamMembers = [
    {
      id: 1,
      name: "Sarah Johnson",
      title: "Lead Designer",
      bio: "Passionate about user experience and visual storytelling.",
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=600&h=800&fit=crop'
    },
    {
      id: 2,
      name: "James Smith",
      title: "Frontend Developer",
      bio: "Expert in building sleek and responsive interfaces.",
      image: 'https://images.unsplash.com/photo-1556157382-97eda2d62296?w=600&h=800&fit=crop'
    },
    {
      id: 3,
      name: "Emily Davis",
      title: "Project Manager",
      bio: "Ensures everything runs smoothly and on schedule.",
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&h=800&fit=crop'
    },
    {
      id: 4,
      name: "Michael Brown",
      title: "Backend Engineer",
      bio: "Architects reliable systems and scalable APIs.",
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=800&fit=crop'
    },
    {
      id: 5,
      name: "Anna Wilson",
      title: "Marketing Strategist",
      bio: "Connects brands with audiences through creative campaigns.",
      image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?w=600&h=800&fit=crop'
    }
  ];

  const members = [...teamMembers, ...teamMembers]; // Infinite loop effect
  const container = document.getElementById('teamSliderContainer');
  const spacing = 300;
  const arcHeight = 100;
  const baseY = 140;
  const cards = [];

  members.forEach((member, i) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'team-slider-card-wrapper';

    const card = document.createElement('div');
    card.className = 'team-slider-card';

    const inner = document.createElement('div');
    inner.className = 'team-slider-card-inner';

    const img = document.createElement('img');
    img.src = member.image;
    img.alt = member.name;

    const overlay = document.createElement('div');
    overlay.className = 'team-slider-card-overlay';

    const details = document.createElement('div');
    details.className = 'team-slider-card-details';

    const nameEl = document.createElement('h3');
    nameEl.textContent = member.name;

    const titleEl = document.createElement('p');
    titleEl.textContent = member.title;

    const bioEl = document.createElement('p');
    bioEl.textContent = member.bio;

    details.appendChild(nameEl);
    details.appendChild(titleEl);
    details.appendChild(bioEl);
    overlay.appendChild(details);

    inner.appendChild(img);
    inner.appendChild(overlay);
    card.appendChild(inner);
    wrapper.appendChild(card);
    container.appendChild(wrapper);

    cards.push({ wrapper, x: i * spacing });
  });

  const totalWidth = spacing * members.length;
  const speed = 0.5;

  function animate() {
    cards.forEach(card => {
      card.x -= speed;

      if (card.x < -spacing) {
        card.x += totalWidth;
      }

      const centerX = window.innerWidth / 2;
      const relativeX = card.x - centerX;
      const angle = (relativeX / centerX) * Math.PI;

      const y = -arcHeight * Math.sin(angle); // Upward arc

      card.wrapper.style.left = `${card.x}px`;
      card.wrapper.style.top = `${baseY - y}px`;
      card.wrapper.style.transform = 'translate(-50%, 0)';
    });

    requestAnimationFrame(animate);
  }

  animate();
});


/* Award Section */

document.addEventListener('DOMContentLoaded', () => {
  const carousel = document.getElementById('awardsCarousel');

  // Duplicate cards for seamless infinite scroll
  carousel.innerHTML += carousel.innerHTML;

  let scrollAmount = 0;
  const scrollSpeed = 0.5;

  function autoScroll() {
    scrollAmount += scrollSpeed;
    if (scrollAmount >= carousel.scrollWidth / 2) {
      scrollAmount = 0;
    }
    carousel.scrollLeft = scrollAmount;
    requestAnimationFrame(autoScroll);
  }

  autoScroll();
});


/* Next Step Section */
// function setNextStepWidth() {
//   const nextStep = document.querySelector('.next-step');
//   if (!nextStep) return;

//   // Get the viewport width
//   const vw = window.innerWidth;
  
//   // Apply width and remove margin/padding that may interfere
//   nextStep.style.width = vw + 'px';
//   nextStep.style.margin = '0';
//   nextStep.style.left = '0';
//   nextStep.style.position = 'relative';
// }

// // Run on load
// window.addEventListener('load', setNextStepWidth);

// // Run on resize
// window.addEventListener('resize', setNextStepWidth);
