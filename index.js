document.addEventListener("DOMContentLoaded", (event) => {
  gsap.registerPlugin(ScrambleTextPlugin,ScrollTrigger)
  // gsap code here!
  gsap.from(".w",{
    y:-100,
    opacity:0,
    ease:"expo-inOut"
  })
  gsap.from(".ok",{
    delay:0.5,
    y:-100,
    opacity:0,
    ease:"bounce",
    stagger:0.5,
    repeat:-1,
    repeatDelay:2
  })

    gsap.from(".fade",{
        y:100,
        opacity:0,
        ease:"expo.inOUt",
        stagger:0.5
    })
   gsap.to(".scramble", {
    scrollTrigger: {
        trigger: "#sec2",
        start: "10% center"
    },
    scrambleText: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas recusandae quae dolore laboriosam exercitationem atque eos rerum, ipsum minus, id aliquam architecto et facilis excepturi?",
    delay: 1,
    // duration: 5
});
  gsap.to("#plane", {
    scrollTrigger: {
        trigger: "#plane",
        start: "center center",
        pin: true,
        end: "+=500",
        scrub: true
    },
    x: "50vw",
    // y:"80vh"
  
});


  
 });