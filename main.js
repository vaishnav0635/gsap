gsap.registerPlugin(SplitText);

const mainHeadline = document.querySelector(".main-headline");
const tagline = document.querySelector(".tagline");

const splitHeadline = new SplitText(mainHeadline, { type: "chars" });
const splitTagline = new SplitText(tagline, { type: "words" });

const tl = gsap.timeline({
  defaults: { duration: 0.8, ease: "expo.out" },
});

tl.from(splitHeadline.chars, {
  y: 100,
  rotationX: 90,
  opacity: 0,
  color: "#FFFFFF",
  stagger: 0.03,
  transformOrigin: "center top",
  perspective: 700,
}).to(
  splitHeadline.chars,
  {
    color: "#6C5CE7",
    duration: 0.9,
    stagger: 0.03,
    ease: "power2.out",
  },
  "-=0.9"
);

tl.from(
  splitTagline.words,
  {
    y: 60,
    opacity: 0,
    filter: "blur(16px)",
    stagger: 0.12,
    duration: 0.7,
    ease: "power3.out",
  },
  "-=1.2"
),
  to(splitTagline.words, {
    filter: "blur(0px)",
  });