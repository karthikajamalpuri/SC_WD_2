let hr = 0;
let min = 0;
let sec = 0;
let ms = 0;

let timer = null;

/* Start Function */

function startTimer(){

  if(timer !== null){
    clearInterval(timer);
  }

  timer = setInterval(runTimer,10);
}

/* Main Timer */

function runTimer(){

  ms++;

  if(ms == 100){

    ms = 0;
    sec++;

    if(sec == 60){

      sec = 0;
      min++;

      if(min == 60){

        min = 0;
        hr++;
      }
    }
  }

  updateDisplay();
}

/* Update Display */

function updateDisplay(){

  let h =
    hr < 10 ? "0" + hr : hr;

  let m =
    min < 10 ? "0" + min : min;

  let s =
    sec < 10 ? "0" + sec : sec;

  let milli =
    ms < 10 ? "0" + ms : ms;

  document.getElementById("display").innerHTML =

    `${h} : ${m} : ${s} : ${milli}`;
}

/* Pause */

function pauseTimer(){

  clearInterval(timer);
}

/* Reset */

function resetTimer(){

  clearInterval(timer);

  hr = 0;
  min = 0;
  sec = 0;
  ms = 0;

  updateDisplay();

  document.getElementById("laps").innerHTML = "";
}

/* Lap Function */

function addLap(){

  let lapTime =
    document.getElementById("display").innerText;

  let li =
    document.createElement("li");

  li.innerText = lapTime;

  document.getElementById("laps").appendChild(li);
}