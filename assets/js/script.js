function toggleHamburger() {
    let navigationMenu = document.querySelector(".natsumi-navigation-links");
    if (navigationMenu.hasAttribute("natsumi-hamburger-active")) {
        navigationMenu.removeAttribute("natsumi-hamburger-active");
    } else {
        navigationMenu.setAttribute("natsumi-hamburger-active", "");
    }
}

window.onload = () => {
    let hamburgerButton = document.querySelector(".natsumi-navigation-hamburger");
    hamburgerButton.addEventListener("click", () => {toggleHamburger()});
}