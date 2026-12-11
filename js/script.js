const menuButton = document.querySelector(".hamburger");
const menu = document.querySelector("#site-menu");
const menuLinks = menu.querySelectorAll("a");

function openMenu() {
	menu.classList.add("is-open");
	menuButton.setAttribute("aria-expanded", "true");
	menuLinks[0].focus();
}

function closeMenu() {
	menu.classList.remove("is-open");
	menuButton.setAttribute("aria-expanded", "false");
}

menuButton.addEventListener("click", function () {
	if (menu.classList.contains("is-open")) {
		closeMenu();
	} else {
		openMenu();
	}
});

menuLinks.forEach(function (link) {
	link.addEventListener("click", closeMenu);
});