// Screenshot lightbox. Without JS the thumbnails simply link to the full images.
(function () {
	const box = document.querySelector(".lightbox");
	if (!box || typeof box.showModal !== "function") return;
	const img = box.querySelector("img");
	document.querySelectorAll(".shots a").forEach((a) => {
		a.addEventListener("click", (e) => {
			e.preventDefault();
			img.src = a.href;
			img.alt = a.querySelector("img").alt;
			box.showModal();
		});
	});
	box.querySelector("button").addEventListener("click", () => box.close());
	box.addEventListener("click", (e) => { if (e.target === box) box.close(); });
})();
