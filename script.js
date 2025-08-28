console.log("Welcome to Spotify");

//iniatialize the variables
let songIndex = 0;
let audioElement = new Audio('audio 1.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let songs = [
    {songName: "Warriyo - Mortals", filePath: "audio 1.mp3", coverPath: "cover 1.jpg"},
    {songName: "Cielo - Huma-Huma", filePath: "audio 2.mp3", coverPath: "cover 2.jpg"},
    {songName: "DEAF KEV - Invincible", filePath: "audio 3.mp3", coverPath: "cover 3.jpg"},
    {songName: "Different Heaven & EH!DE - My Heart", filePath: "audio 4.mp3", coverPath: "cover 4.jpg"},
    {songName: "Janji-Heroes-Tonight-feat-Johnning", filePath: "audio 5.mp3", coverPath: "cover 5.jpg"},
    {songName: "Rabba - Salam-e-Ishq", filePath: "audio 6.mp3", coverPath: "cover 6.jpg"},
    {songName: "Sakhiyaan - Salam-e-Ishq", filePath: "audio 7.mp3", coverPath: "cover 7.jpg"},
    {songName: "Bhula Dena - Salam-e-Ishq", filePath: "audio 8.mp3", coverPath: "cover 8.jpg"},
]
//handle play/pause click
// ...existing code...
masterPlay.addEventListener('click', () => {
    if(audioElement.paused || audioElement.currentTime <= 0){
        audioElement.play();
        masterPlay.classList.remove('fa-circle-play');
        masterPlay.classList.add('fa-circle-pause');
        gif.style.opacity = 1;
    }
    else{
        audioElement.pause();
        masterPlay.classList.remove('fa-circle-pause');
        masterPlay.classList.add('fa-circle-play');
        gif.style.opacity = 0;
    }
}); // <-- closing bracket and semicolon added
// ...existing code...

//listen to events
audioElement.addEventListener('timeupdate', () => {
    console.log('timeupdate');
    //update seekbar
    let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
    myProgressBar.value = progress;
});

myProgressBar.addEventListener('change', () => {
    audioElement.currentTime = myProgressBar.value * audioElement.duration / 100;
});