const hours = document.getElementById('hours');
const min = document.getElementById('min');
const sec = document.getElementById('sec');

setInterval(() => {
    let currentTime = new Date();

    hours.innerHTML = currentTime.getHours();
    min.innerHTML = currentTime.getMinutes();
    sec.innerHTML = currentTime.getSeconds();

}, 1000);