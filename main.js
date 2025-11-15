/*=============== SHOW MENU ===============*/
const showMenu = (navId, burgerId) => {
  const nav = document.getElementById(navId),
        burger = document.getElementById(burgerId)

  burger.addEventListener('click', () => {
    nav.classList.toggle('show-menu')
    burger.classList.toggle('active')
  })
}
showMenu('nav-menu', 'burger')

/*=============== REMOVE MENU ON LINK CLICK ===============*/
const navLinks = document.querySelectorAll('.nav-link')

navLinks.forEach(link => 
  link.addEventListener('click', () => {
    document.getElementById('nav-menu').classList.remove('show-menu')
    document.getElementById('burger').classList.remove('active')
  })
)
/*=============== ADD SHADOW HEADER ===============*/
const shadowHeader = () => {
  const header = document.getElementById('header');
  // أضف الكلاس إذا كان مقدار التمرير أكبر من 50
  this.scrollY >= 50 ? header.classList.add('shadow-header')
                     : header.classList.remove('shadow-header')
}
window.addEventListener('scroll', shadowHeader)

/*=============== SHOW SCROLL UP ===============*/ 
const scrollUp = () =>{
  const scrollUp = document.getElementById('scroll-up')
  this.scrollY >= 350 ? scrollUp.classList.add('show-scroll')
                  : scrollUp.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)

/*=============== SCROLL SECTIONS ACTIVE LINK ===============*/
const sections = document.querySelectorAll('section[id]');

const scrollActive = () => {
    const scrollDown = window.scrollY;

    sections.forEach(current => {
        const sectionHeight = current.offsetHeight;
        const sectionTop = current.offsetTop - 58;
        const sectionId = current.getAttribute('id');
        const sectionClass = document.querySelector('.nav-menu a[href*=' + sectionId + ']');

        if (scrollDown > sectionTop && scrollDown <= sectionTop + sectionHeight) {
            sectionClass.classList.add('active-link');
        } else {
            sectionClass.classList.remove('active-link');
        }
    });
};

window.addEventListener('scroll', scrollActive);

/*=============== SCROLL REVEAL ANIMATION ===============*/
const sr = ScrollReveal({
  origin: 'top',
  distance: '60px',
  duration: 2000,
  delay: 300,
  //reset: true, // Animation repeat
})

sr.reveal(`.home-data, .about-data, .footer-container`)
sr.reveal(`.home-image`, {delay: 1000})
sr.reveal(`.home-dam-1`, {delay: 1000, scale: 0, rotate: {z: 45}})
sr.reveal(`.home-dam-2, .home-dam-3`, {delay: 1400, scale: 0, rotate: {z: 45}})
sr.reveal(`.home-dam-4`, {delay: 1700, scale: 0, rotate: {z: 45}})
sr.reveal(`.home-dam-5`, {delay: 1800, scale: 0, rotate: {z: 45}})

sr.reveal(`.about-img-1`, {delay: 600, origin: 'right'})
sr.reveal(`.about-img-2`, {delay:800, origin: 'left'})
sr.reveal(`.about__tooltip-1`, {delay:1600, origin: 'left'})
sr.reveal(`.about__tooltip-2`, {delay:1800, origin: 'right'})

sr.reveal(`.order-card:nth-child(1)`, {origin: 'right'})
sr.reveal(`.order-card:nth-child(2)`, {origin: 'left'})
sr.reveal(`.order-tooltip-1`, {delay: 800, origin: 'left'})
sr.reveal(`.order-tooltip-2`, {delay: 800, origin: 'right'})

sr.reveal(`.combo-titles`, {origin:'bottom'})
sr.reveal(`.combo-img`, {delay: 1000})
sr.reveal(`.combo-data`, {delay: 1600})
sr.reveal(`.combo-numbers`, {delay: 1600, origin: 'bottom'})

sr.reveal(`.contact-data`, {origin: 'right'})
sr.reveal(`.contact-info`, {origin: 'left'})
sr.reveal(`.contact-img-1`, {delay: 1000,distance: 0, scale: 0, rotate: {z: -45}})
sr.reveal(`.contact-img-2`, {delay: 1200,distance: 0, scale: 0, rotate: {z: 45}})
sr.reveal(`.contact-dam-1`, {delay: 1400, scale: 0, rotate: {z: 45}})
sr.reveal(`.contact-dam-3`, {delay: 1600, scale: 0, rotate: {z: 45}})
sr.reveal(`.contact-dam-2`, {delay: 1800, scale: 0, rotate: {z: 45}})
sr.reveal(`.contact-dam-4`, {delay: 2000, scale: 0, rotate: {z: 45}})
