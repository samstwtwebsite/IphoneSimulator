 const time = document.getElementById('time');

function current () {
 time.innerText = new Date().toLocaleTimeString()
}

setInterval (current(),100);