const date = document.getElementById('date');
const time = document.getElementById('time');

function currentDate () {
    date.innerText = new Date().toDateString()
}

setInterval(currentDate(),100)

function currentTime () {
    time.innerText = new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit'
    })
}

setInterval(currentTime(),100)

let iphoneBackground = document.querySelector('.phone');//assigning the container to a variable

let background = 3;//the number of background available
   let i = 0;

document.addEventListener('dblclick', () => {
    i++;
   if(i == background - 2){
    iphoneBackground.style.background = "url('/Users/samuel/Documents/Iphone Simulator/IMG_6488.jpg') " ;
    iphoneBackground.style.backgroundSize = "cover";
    iphoneBackground.style.backgroundPosition = "center";
   }else if (i == background -1){
    iphoneBackground.style.background = "url('/Users/samuel/Documents/Iphone Simulator/IMG_6453 2.jpg') " ;
    iphoneBackground.style.backgroundSize = "cover";
    iphoneBackground.style.backgroundPosition = "center";
   } else if(i == background || i == 0){
    i = 0;
    iphoneBackground.style.background = "url('/Users/samuel/Documents/Iphone Simulator/Tems.jpg') " ;
    iphoneBackground.style.backgroundSize = "cover";
    iphoneBackground.style.backgroundPosition = "center";
   }
})