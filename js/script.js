const elBarsMenuBUtton = document.querySelector('.bars-menu__button')
const elNavMenu = document.querySelector('.header-nav')

if (elBarsMenuBUtton) {
	elBarsMenuBUtton.addEventListener ('click', function() {
		elNavMenu.classList.toggle('header-nav__open')
	});
}