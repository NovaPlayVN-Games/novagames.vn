document.addEventListener("DOMContentLoaded", () => {
  // 1. Menu mobile
  const menuToggle = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");
  if (menuToggle && navigation) {
    function setMenu(open) {
      navigation.classList.toggle("open", open);
      document.body.classList.toggle("menu-open", open);
      menuToggle.setAttribute("aria-expanded", String(open));
      menuToggle.setAttribute("aria-label", open ? "Đóng menu" : "Mở menu");
    }
    menuToggle.addEventListener("click", () => setMenu(!navigation.classList.contains("open")));
    navigation.querySelectorAll("a").forEach(l => l.addEventListener("click", () => setMenu(false)));
    document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });
    window.matchMedia("(min-width: 901px)").addEventListener("change", e => { if (e.matches) setMenu(false); });
  }

  // 2. Hiện dần khi cuộn (.reveal)
  const revealElements = document.querySelectorAll(".reveal");
  if (revealElements.length > 0) {
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries, obs) => {
        entries.forEach(en => {
          if (en.isIntersecting) {
            en.target.classList.add("is-visible");
            obs.unobserve(en.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
      revealElements.forEach(el => io.observe(el));
    } else {
      revealElements.forEach(el => el.classList.add("is-visible"));
    }
  }

  // 3. Dải game: kéo chuột + nút trước/sau (chỉ chạy khi có #game-strip)
  const strip = document.querySelector("#game-strip");
  if (strip) {
    let down = false, startX = 0, startLeft = 0, moved = 0;
    strip.addEventListener("pointerdown", e => {
      if (e.pointerType !== "mouse") return;
      down = true; moved = 0; startX = e.clientX; startLeft = strip.scrollLeft;
    });
    window.addEventListener("pointermove", e => {
      if (!down) return;
      const dx = e.clientX - startX; moved = Math.max(moved, Math.abs(dx));
      if (moved > 6) strip.classList.add("dragging");
      strip.scrollLeft = startLeft - dx;
    });
    window.addEventListener("pointerup", () => {
      down = false;
      setTimeout(() => strip.classList.remove("dragging"), 0);
    });
    const step = () => (strip.querySelector(".game-tile")?.offsetWidth || 340) + 22;
    const prevBtn = document.querySelector("#strip-prev");
    const nextBtn = document.querySelector("#strip-next");
    if (prevBtn) prevBtn.addEventListener("click", () => strip.scrollBy({ left: -step(), behavior: "smooth" }));
    if (nextBtn) nextBtn.addEventListener("click", () => strip.scrollBy({ left: step(), behavior: "smooth" }));
  }

  // 4. Hero video (chỉ chạy ở trang chủ khi có .hero & #hero-video)
  // const hero = document.querySelector(".hero");
  // const heroVideo = document.querySelector("#hero-video");
  // const videoToggle = document.querySelector("#video-toggle");
  // if (hero && heroVideo && videoToggle) {
  //   const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  //   const saveData = navigator.connection && navigator.connection.saveData;
  //   function useFallback() {
  //     hero.classList.add("no-video");
  //     heroVideo.pause();
  //   }
  //   if (reduceMotion || saveData) {
  //     useFallback();
  //   } else {
  //     heroVideo.querySelectorAll("source").forEach((src, i, all) => {
  //       if (i === all.length - 1) src.addEventListener("error", useFallback);
  //     });
  //     heroVideo.addEventListener("error", useFallback);
  //     const p = heroVideo.play();
  //     if (p && p.catch) p.catch(useFallback);
  //   }
  //   function setVideoToggleState(paused) {
  //     videoToggle.setAttribute("aria-pressed", String(paused));
  //     videoToggle.setAttribute("aria-label", paused ? "Phát video nền" : "Tạm dừng video nền");
  //     const pauseIcon = videoToggle.querySelector(".icon-pause");
  //     const playIcon = videoToggle.querySelector(".icon-play");
  //     if (pauseIcon) pauseIcon.style.display = paused ? "none" : "";
  //     if (playIcon) playIcon.style.display = paused ? "" : "none";
  //   }
  //   videoToggle.addEventListener("click", () => {
  //     if (heroVideo.paused) { heroVideo.play(); setVideoToggleState(false); }
  //     else { heroVideo.pause(); setVideoToggleState(true); }
  //   });
  //   if ("IntersectionObserver" in window) {
  //     new IntersectionObserver(entries => entries.forEach(en => {
  //       if (hero.classList.contains("no-video") || videoToggle.getAttribute("aria-pressed") === "true") return;
  //       if (en.isIntersecting) heroVideo.play().catch(() => {});
  //       else heroVideo.pause();
  //     }), { threshold: 0.05 }).observe(hero);
  //   }
  // }

  // 5. Form đăng ký nhận tin (demo)
  const form = document.querySelector("#newsletter-form");
  const msg = document.querySelector("#form-message");
  if (form && msg) {
    form.addEventListener("submit", e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      msg.textContent = `Cảm ơn bạn! Email ${new FormData(form).get("email")} đã được ghi nhận.`;
      form.reset();
    });
  }

  // 6. Năm bản quyền dưới Footer
  const yearEl = document.querySelector("#current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 7. Nút in trang cho trang Policy / Privacy
  const printBtn = document.querySelector("#print-policy-btn");
  if (printBtn) {
    printBtn.addEventListener("click", () => window.print());
  }
});
