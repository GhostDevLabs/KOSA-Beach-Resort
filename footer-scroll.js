const footerMotionItems = [
  ".footer-brand",
  ".footer-column",
  ".dining-footer-extra",
  ".experiences-footer-extra",
  ".rooms-footer-extra",
  ".footer-bottom",
];

document.querySelectorAll(".footer").forEach((footer) => {
  let itemIndex = 0;
  footerMotionItems.forEach((selector) => {
    footer.querySelectorAll(selector).forEach((item) => {
      item.classList.add("footer-motion-item");
      item.style.setProperty(
        "--footer-motion-delay",
        `${80 + itemIndex * 100}ms`,
      );
      itemIndex += 1;

      item
        .querySelectorAll(".footer-column > a, .dining-footer-extra a, .experiences-footer-extra a, .rooms-footer-extra a, .socials a")
        .forEach((link, linkIndex) => {
          link.classList.add("footer-motion-link");
          link.style.setProperty(
            "--footer-link-delay",
            `${linkIndex * 45}ms`,
          );
        });
    });
  });
  footer.classList.add("footer-motion-ready");
});

const footers = document.querySelectorAll(".footer.footer-motion-ready");
const footerMotionReduced = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;

if (footerMotionReduced || !("IntersectionObserver" in window)) {
  footers.forEach((footer) => footer.classList.add("is-in-view"));
} else {
  const footerObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in-view");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.22 },
  );

  footers.forEach((footer) => footerObserver.observe(footer));
}
