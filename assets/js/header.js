// Home: show the small header logo only once the big hero logo has scrolled out of view.
(function () {
	const logo = document.getElementById("hero-logo");
	const header = document.querySelector(".site-header");
	if (!logo || !header) {
		document.documentElement.classList.remove("js"); // fall back to always showing it
		return;
	}
	function update() { // one layout read per scroll event; cheap
		header.classList.toggle("past-hero", logo.getBoundingClientRect().bottom <= header.offsetHeight);
	}
	addEventListener("scroll", update, { passive: true });
	addEventListener("resize", update);
	update();
})();
