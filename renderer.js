let keyCount = 0;
let c = 0;
console.log("hello");
const arr = new Array(10).fill(0);
window.electronAPI.onKeypress(() => {
	arr[c % 10]++;
	keyCount++;
	console.log("nice!!");
});

setInterval(() => {
	c++;
	if (c >= 10) {
		keyCount -= arr[c % 10];
		arr[c % 10] = 0;
	}
}, 1000);

setInterval(() => {
	if (c === 0) {
		return;
	}
	const minutes = Math.min(c, 10) / 60;
	const wpm = Math.round(keyCount / 5 / minutes);
	window.electronAPI.sendWPM(wpm);
	document.querySelector(".speed").textContent = wpm;
}, 400);
