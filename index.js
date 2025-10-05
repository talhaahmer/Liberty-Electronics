    document.addEventListener("DOMContentLoaded", () => {
      function counter(id, start, end, duration) {
        let obj = document.getElementById(id),
          current = start,
          range = end - start,
          increment = end > start ? 1 : -1,
          step = Math.abs(Math.floor(duration / range)),
          timer = setInterval(() => {
            current += increment;
            obj.textContent = current;
            if (current == end) {
              clearInterval(timer);
            }
          }, step);
      }
      counter("count1", 0, 2287, 3000);
      counter("count2", 0, 2690, 3000);
      counter("count3", 0, 2687, 3000);
      counter("count4", 0, 500, 3000);
    });

        document.getElementById("subscribeButton").onclick = function() {
    this.style.backgroundColor = "gray";
    this.innerHTML = "Subscribed";
    this.style.cursor = "not-allowed";
    this.disabled = true; // To prevent further clicks
    };