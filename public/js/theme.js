function setThemeMeta(theme) {
  const meta = document.querySelector('meta[name="color-scheme"]')
  if (meta) {
    meta.setAttribute("content", theme)
  }
}

function getStoredTheme() {
  try {
    const userTheme = localStorage.getItem("theme")
    if (userTheme === "light" || userTheme === "dark") {
      return userTheme
    }
  } catch {
    // Ignore storage access errors (e.g. private browsing restrictions)
  }
  return null
}

function saveTheme(theme) {
  try {
    localStorage.setItem("theme", theme)
  } catch {
    // Ignore storage access errors
  }
}

function changeTheme() {
  const element = document.documentElement
  const theme = element.classList.contains("dark") ? "light" : "dark"

  const css = document.createElement("style")
  css.appendChild(
    document.createTextNode(
      `* {
           -webkit-transition: none !important;
           -moz-transition: none !important;
           -o-transition: none !important;
           -ms-transition: none !important;
           transition: none !important;
        }`,
    ),
  )
  document.head.appendChild(css)

  if (theme === "dark") {
    element.classList.add("dark")
  } else {
    element.classList.remove("dark")
  }

  setThemeMeta(theme)
  window.getComputedStyle(css).opacity
  document.head.removeChild(css)
  saveTheme(theme)
}

function preloadTheme() {
  // Default to dark-gothic mode on first visit
  const theme = getStoredTheme() ?? "dark"
  const element = document.documentElement

  if (theme === "dark") {
    element.classList.add("dark")
  } else {
    element.classList.remove("dark")
  }

  setThemeMeta(theme)
  saveTheme(theme)
}

function initializeThemeButtons() {
  const headerThemeButton = document.getElementById("header-theme-button")
  const drawerThemeButton = document.getElementById("drawer-theme-button")
  headerThemeButton?.removeEventListener("click", changeTheme)
  drawerThemeButton?.removeEventListener("click", changeTheme)
  headerThemeButton?.addEventListener("click", changeTheme)
  drawerThemeButton?.addEventListener("click", changeTheme)
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeThemeButtons)
} else {
  initializeThemeButtons()
}

window.addEventListener("load", initializeThemeButtons)
document.addEventListener("astro:after-swap", () => {
  preloadTheme()
  initializeThemeButtons()
})

preloadTheme()
