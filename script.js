document.documentElement.classList.add("oy-process-ready");

const oyMainPageImages = document.querySelectorAll(".longpage img");

document.querySelectorAll(".preview").forEach((preview) => {
  oyMainPageImages.forEach((image) => {
    const previewImage = image.cloneNode();
    previewImage.setAttribute("aria-hidden", "true");
    preview.appendChild(previewImage);
  });
});

const reducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if (!reducedMotion && typeof Lenis !== "undefined") {
  window.oyLenis = new Lenis({
    autoRaf: true,
    lerp: 0.08,
    smoothWheel: true,
    wheelMultiplier: 0.9,
    touchMultiplier: 1,
    anchors: true,
  });
}

const aosGroups = [
  [".overview-copy", "fade-up"],
  [".principles article > span", "fade-right"],
  [".principles article > div", "fade-left"],
  [".guide header", "fade-up"],
  [".compare-col article", "fade-up"],
  [".system-label, .subhead", "fade-right"],
  [".type, .colors", "fade-up"],
  [".keypoint header", "fade-up"],
  [".keycards article", "fade-up"],
  [".pages-overview header", "fade-right"],
  [".mockup", "fade-left"],
  [".pages-view > header", "fade-up"],
  [".annotations article", "fade-up"],
  [".footer > img, .footer > div", "fade-up"],
];

aosGroups.forEach(([selector, animation]) => {
  document.querySelectorAll(selector).forEach((element, index) => {
    element.dataset.aos = animation;
    element.dataset.aosDelay = String(Math.min(index * 90, 270));
  });
});

if (typeof AOS !== "undefined") {
  AOS.init({
    disable: reducedMotion,
    duration: 850,
    easing: "ease-out-cubic",
    once: true,
    offset: 90,
    anchorPlacement: "top-bottom",
  });
}
