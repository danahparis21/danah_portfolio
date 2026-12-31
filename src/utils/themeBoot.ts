export const ACCENT_KEY = "danah-accent";

/** Runs in <head> before the first paint, so a saved theme never flashes the wrong colours. */
export const THEME_BOOT_SCRIPT = `try{var d=document.documentElement;if(localStorage.getItem("${ACCENT_KEY}")==="pink")d.dataset.accent="pink";if(localStorage.getItem("danah-theme")==="dark")d.classList.add("dark")}catch(e){}`;
