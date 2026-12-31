function getRandom(max) {
  return Math.floor(Math.random() * max)
}

function pickColor(palette) {
  return palette[Math.floor(Math.random() * palette.length)]
}

function generateParticles(count, palette, maxW = 2560, maxH = 1400) {
  const shadows = []
  for (let i = 0; i < count; i++) {
    shadows.push(`${getRandom(maxW)}px ${getRandom(maxH)}px ${pickColor(palette)}`)
  }
  return shadows.join(", ")
}

function initBG() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches

  const applyTwinkle = (id, size, count, palette, duration, delay) => {
    const el = document.getElementById(id)
    if (!el) return
    const animationRule = reducedMotion
      ? "none"
      : `starTwinkle ${duration}s ease-in-out ${delay}s infinite`
    el.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      border-radius: 50%;
      box-shadow: ${generateParticles(count, palette)};
      animation: ${animationRule};
    `
  }

  const applyEmbers = (id, size, count, palette, duration) => {
    const el = document.getElementById(id)
    if (!el) return
    const animationRule = reducedMotion
      ? "none"
      : `animateEmber ${duration}s linear infinite`
    el.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      border-radius: 50%;
      box-shadow: ${generateParticles(count, palette, 2560, 2000)};
      animation: ${animationRule};
    `
  }

  // Dark mode: 3 staggered pinpoint twinkling star layers
  applyTwinkle("stars-twinkle-1", 1, 130, ["#e8e2d5", "#f6d38b", "#b8aec6"], 3.8, 0)
  applyTwinkle("stars-twinkle-2", 1.5, 70, ["#e8e2d5", "#c8a24a", "#9c94a8"], 5.3, -1.7)
  applyTwinkle("stars-twinkle-3", 2, 26, ["#f6d38b", "#e8e2d5", "#dc2626"], 6.9, -3.1)

  // Dark mode: delicate rising solar embers shed by the burning eclipse
  applyEmbers("embers1", 1.5, 55, ["#dc2626", "#991b1b", "#c8a24a"], 85)
  applyEmbers("embers2", 2, 28, ["#f6d38b", "#f59e0b", "#dc2626"], 58)

  // Light mode (aged parchment): fine gold & crimson celestial flecks
  applyEmbers("ash1", 1.5, 40, ["#8c6a1f", "#9f8f76", "#881337"], 100)
  applyEmbers("ash2", 2, 20, ["#c8a24a", "#881337"], 72)
}

document.addEventListener("astro:after-swap", initBG)
initBG()
