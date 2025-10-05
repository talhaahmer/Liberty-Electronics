document.getElementById("subscribeButton").onclick = function() {
this.style.backgroundColor = "gray";
this.innerHTML = "Subscribed";
this.style.cursor = "not-allowed";
this.disabled = true; // To prevent further clicks
};