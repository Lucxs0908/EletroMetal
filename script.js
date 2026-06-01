gsap.registerPlugin(
  ScrollTrigger,
  ScrollSmoother,
  ScrollToPlugin
);

const smoother = ScrollSmoother.create({
  wrapper: "#smooth-wrapper",
  content: "#smooth-content",
  smooth: 1.7,
  effects: true
});



document.querySelector(".nav-home")
.addEventListener("click", (e) => {

  e.preventDefault();

  gsap.to(window, {
    duration: 1,
    scrollTo: "#home",
    ease: "power3.inOut"
  });

});

document.querySelector(".nav-services")
.addEventListener("click", (e) => {

  e.preventDefault();

  gsap.to(window, {
    duration: 1,
    scrollTo: "#servicos",
    ease: "power3.inOut"
  });

});

document.querySelector(".nav-contact")
.addEventListener("click", (e) => {

  e.preventDefault();

  gsap.to(window, {
    duration: 1,
    scrollTo: "#contato",
    ease: "power3.inOut"
  });

});



gsap.set(".card", {
  opacity: 0,
  y: 50
});

gsap.to(".card", {
  opacity: 1,
  y: 0,
  duration: 1,
  stagger: 0.2,
  ease: "power3.out",

  scrollTrigger: {
    trigger: ".cards",
    start: "top 80%",
    toggleActions: "play none none reverse"
  }
});



gsap.from(".hero-content", {
  opacity: 0,
  y: -50,
  scale: 0.97,
  filter: "blur(10px)",
  duration: 2,
  ease: "power4.out"
});

scrollTo: "#contato"


const isMobile = window.innerWidth <= 930;

const cards = gsap.utils.toArray(".card");

cards.forEach((card) => {

  // estado inicial SEMPRE resetado
  gsap.set(card, {
    opacity: 0,
    y: 50
  });

  ScrollTrigger.create({
    trigger: ".cards",
    start: "top 85%",
    end: "bottom 10%",

    onEnter: () => {
      if (isMobile) {
        gsap.to(".card", {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.2,
          ease: "power3.out"
        });
      }
    },

    onLeaveBack: () => {
      if (isMobile) {
        gsap.set(".card", {
          opacity: 0,
          y: 50
        });
      }
    }
  });

});