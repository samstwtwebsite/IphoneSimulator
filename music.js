const time = document.getElementById('time');//getting the time
const audio = document.querySelector(".audio");//getting the audio
const play = document.querySelector(".play");//getting the play button
const pause = document.querySelector(".pause");//getting the pause button
const timePoint = document.querySelector("#current_time");//the current point for the music
const duration = document.querySelector("#duration");//the duration of the song
const progress = document.querySelector("#progress");//assigning our range to progress variable
const backward = document.querySelector(".backward");//assigning the backwards button to a variable
const forward = document.querySelector(".forward");//assigning the forwards button to a variable
const blankStar = document.querySelector("#blank_star");//assigning the blank star to a variable
const fullStar = document.querySelector("#full_star"); //assigning the full star to a variable



/*Function for getting the current time  */
function current () {
 time.innerText = new Date().toLocaleTimeString();
}

setInterval (current(),100);//making the time change after every 100 millisecond


//event listener for button inorder to listen to the audio
pause.addEventListener("click",() => {
    pause.style.display ="none";
    play.style.display = "block";
    audio.play();
})


//event listener for the button inorder to pause the song
play.addEventListener("click", () => {
    play.style.display = "none";
    pause.style.display = "block"
    audio.pause();
})


//event listener for the duration 
audio.addEventListener("loadedmetadata",() => {
    progress.max = audio.duration;
    duration.textContent = formatTime(audio.duration);
})

//event listener inorder to get the current time
audio.addEventListener("timeupdate", () => {
    progress.value = audio.currentTime;
    timePoint.textContent = formatTime(audio.currentTime);
})

//the slider progress
progress.addEventListener("input",() => {
    audio.currentTime = progress.value;
})

//function to calculate the time in mm:ss
function formatTime (time) {
    const minute = Math.floor(time / 60);//converting seconds to minutes
    const seconds = Math.floor(time % 60).toString().padStart(2,"0"); //getting the remaining seconds after minutes counted and converting them to 2dp.
    return `${minute}:${seconds}`;
}

//event listener for the backwards button
backward.addEventListener('click', () => {
    audio.currentTime -= 10;
})


//event listener for the forwards button
forward.addEventListener('click', () => {
    audio.currentTime += 10;
})


//event listener to blank star for making the song a favorite
blankStar.addEventListener("click", () => {
    blankStar.style.display = "none";
    fullStar.style.display = "block";
})

//event listener to full star for making the song a non favorite
fullStar.addEventListener("click",() => {
     blankStar.style.display = "block";
    fullStar.style.display = "none";
})


