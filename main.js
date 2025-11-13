gsap.fromTo(".loading-page", 
  { opacity: 1 }, 
  { 
    opacity: 0, 
    duration: 1.5, 
    delay: 3.5,
    onComplete: () => {
      const loader = document.getElementById("loading-page");
      if (loader) {
        loader.classList.add("hidden");
      }
    }
  }
);



gsap.fromTo(".logo-name", {
  y: 50,
  opacity: 0
}, {
  y: 0,
  opacity: 1,
  duration: 2,
  delay: 0.5,
});
