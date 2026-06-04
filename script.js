gsap.registerPlugin(ScrollTrigger, ScrollSmoother, ScrollToPlugin);

const isMobile = window.innerWidth <= 768;

const smoother = ScrollSmoother.create({
  wrapper: "#smooth-wrapper",
  content: "#smooth-content",
  smooth: isMobile ? 0 : 1.7,
  effects: !isMobile
});


document.querySelector(".nav-home")?.addEventListener("click", (e) => {
  e.preventDefault();
  smoother.scrollTo("#home", true);
});

document.querySelector(".nav-services")?.addEventListener("click", (e) => {
  e.preventDefault();
  smoother.scrollTo("#servicos", true);
});

document.querySelector(".nav-contact")?.addEventListener("click", (e) => {
  e.preventDefault();
  smoother.scrollTo("#contato", true);
});

gsap.from(".hero-content", {
  opacity: 0,
  y: -50,
  scale: 0.97,
  filter: "blur(10px)",
  duration: 2,
  ease: "power4.out"
});


gsap.fromTo(".card",
  { opacity: 0, y: 50 },
  {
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
  }
);