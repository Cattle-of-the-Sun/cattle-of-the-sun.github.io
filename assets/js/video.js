// Trailer: the page shows a poster and loads YouTube (privacy-enhanced mode) only when someone presses
// play, so visiting the page sends nothing to Google. Without JS the poster links to the video on YouTube.
(function () {
	document.querySelectorAll(".video-poster[data-video]").forEach((a) => {
		a.addEventListener("click", (e) => {
			e.preventDefault();
			const f = document.createElement("iframe");
			f.src = "https://www.youtube-nocookie.com/embed/" + a.dataset.video + "?autoplay=1&rel=0";
			f.title = a.getAttribute("aria-label") || "Trailer";
			f.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
			f.referrerPolicy = "strict-origin-when-cross-origin";
			f.allowFullscreen = true;
			a.replaceWith(f);
		});
	});
})();
