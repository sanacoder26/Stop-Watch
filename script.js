let [hours, minutes, seconds] = [0, 0, 0];
    let display = document.getElementById("display");
    let timer = null;
    let tickSound = document.getElementById("tickSound");

    function stopwatch() {
      seconds++;
      if (seconds == 60) {
        seconds = 0;
        minutes++;
        if (minutes == 60) {
          minutes = 0;
          hours++;
        }
      }
      display.innerHTML =
        (hours < 10 ? "0" + hours : hours) + ":" +
        (minutes < 10 ? "0" + minutes : minutes) + ":" +
        (seconds < 10 ? "0" + seconds : seconds);

      // Play tick sound
      tickSound.currentTime = 0;
      tickSound.play();
    }

    function start() {
      if (timer !== null) return; // already running
      timer = setInterval(stopwatch, 1000);
    }

    function stop() {
      clearInterval(timer);
      timer = null;
      // Optional stop sound
      let stopSound = new Audio("https://actions.google.com/sounds/v1/cartoon/wood_plank_flicks.ogg");
      stopSound.play();
    }

    function reset() {
      stop();
      [hours, minutes, seconds] = [0, 0, 0];
      display.innerHTML = "00:00:00";
    }
  
