const surpriseButton = document.getElementById("surpriseButton");
const surprise = document.getElementById("surprise");
const giftBox = document.getElementById("giftBox");

function openSurprise() {
	surprise.classList.remove("hidden");
	surpriseButton.classList.add("hidden");
	surprise.scrollIntoView({ behavior: "smooth", block: "center" });
}

function burstPhotos() {
	const isOpening = !giftBox.classList.contains("opened");

	if (!isOpening) {
		giftBox.classList.remove("opened");
		giftBox.setAttribute("aria-label", "Open the surprise box");
		return;
	}

	giftBox.classList.add("opened");
	giftBox.setAttribute("aria-label", "Close the surprise box");

	requestAnimationFrame(() => {
		const boxRect = giftBox.getBoundingBox?.() || giftBox.getBoundingClientRect();
		const originX = boxRect.left + boxRect.width / 2;
		const originY = boxRect.top + boxRect.height / 2;
		const photos = giftBox.querySelectorAll(".polaroid");

		photos.forEach((photo, index) => {
			const photoRect = photo.getBoundingClientRect();
			const targetTransform = getComputedStyle(photo).transform;
			const photoCenterX = photoRect.left + photoRect.width / 2;
			const photoCenterY = photoRect.top + photoRect.height / 2;
			const dx = originX - photoCenterX;
			const dy = originY - photoCenterY;

			photo.animate([
				{
					opacity: 0,
					transform: `translate(${dx}px, ${dy}px) scale(.12) rotate(-20deg)`
				},
				{
					opacity: 1,
					transform: `translate(${dx * 0.12}px, ${dy * 0.12}px) scale(1.08) rotate(5deg)`,
					offset: 0.72
				},
				{
					opacity: 1,
					transform: targetTransform
				}
			], {
				duration: 900,
				delay: index * 70,
				easing: "cubic-bezier(.16,1,.3,1)",
				fill: "none"
			});
		});
	});
}

if (surpriseButton) {
	surpriseButton.addEventListener("click", openSurprise);
}

if (giftBox) {
	giftBox.addEventListener("click", burstPhotos);
	giftBox.addEventListener("keydown", (event) => {
		if (event.key === "Enter" || event.key === " ") {
			event.preventDefault();
			burstPhotos();
		}
	});
}
