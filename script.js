let masterPlay = document.getElementById('masterPlay');
let progressBar = document.getElementById('progressBar');
let songs = ["Song1.mp3", "Song2.mp3", "Song3.mp3"];

let songIndex = 0;
let myAudio = new Audio(songs[songIndex]);
let progress;

masterPlay.addEventListener('click', ()=>{
    if(myAudio.paused || myAudio.currentTime<=0){
        myAudio.play();
        masterPlay.innerText = "⏸";
    }
    else{
        myAudio.pause();
        masterPlay.innerText = "▶";
    }
});


myAudio.addEventListener('timeupdate', ()=>{
    progress = parseInt((myAudio.currentTime/myAudio.duration)* 100);
    progressBar.value = progress;
});

progressBar.addEventListener('change', ()=>{
    myAudio.currentTime = progressBar.value * myAudio.duration/100;
});


let next = document.getElementById('next');
let previous = document.getElementById('previous');

next.addEventListener('click', ()=>{
    songIndex++;
    if(songIndex >= songs.length){
        songIndex = 0;
    }
    myAudio.src = songs[songIndex];
    myAudio.play();
});

previous.addEventListener('click', ()=>{
    songIndex--;
    if(songIndex < 0){
        songIndex = songs.length - 1;
    }
    myAudio.src = songs[songIndex];
    myAudio.play();
});


document.querySelectorAll(".songItem").forEach(item=>{
    item.classList.remove("active");
});
document.getElementById(songIndex).classList.add("active");


myAudio.addEventListener("loadedmetadata", ()=>{
    let totalMin = Math.floor(myAudio.duration / 60);
    let totalSec = Math.floor(myAudio.duration % 60);
    document.getElementById("totalTime").innerText =
        totalMin + ":" + (totalSec < 10 ? "0" : "") + totalSec;
});


let volume = document.getElementById("volume");

volume.addEventListener("input", ()=>{
    myAudio.volume = volume.value;
});


Array.from(document.getElementsByClassName("songItem")).forEach((element)=>{
    element.addEventListener("click", (e)=>{
        songIndex = parseInt(e.target.id);
        myAudio.src = songs[songIndex];
        myAudio.play();
        masterPlay.innerText = "⏸";

        document.getElementById("currentSongName").innerText = "Song " + (songIndex+1);

        document.querySelectorAll(".songItem").forEach(item=>{
            item.classList.remove("active");
        });

        e.target.classList.add("active");
    });
});


myAudio.addEventListener("ended", ()=>{
    songIndex++;
    if(songIndex >= songs.length){
        songIndex = 0;
    }
    myAudio.src = songs[songIndex];
    myAudio.play();
});


myAudio.addEventListener("timeupdate", ()=>{
    let currMin = Math.floor(myAudio.currentTime / 60);
    let currSec = Math.floor(myAudio.currentTime % 60);
    document.getElementById("currentTime").innerText =
        currMin + ":" + (currSec < 10 ? "0" : "") + currSec;
});


myAudio.addEventListener("timeupdate", ()=>{
    let currMin = Math.floor(myAudio.currentTime / 60);
    let currSec = Math.floor(myAudio.currentTime % 60);

    let totalMin = Math.floor(myAudio.duration / 60);
    let totalSec = Math.floor(myAudio.duration % 60);

    document.getElementById("currentTime").innerText =
        currMin + ":" + (currSec < 10 ? "0" : "") + currSec +
        " / " +
        totalMin + ":" + (totalSec < 10 ? "0" : "") + totalSec;
});


myAudio.addEventListener('timeupdate', ()=>{
    let progress = (myAudio.currentTime/myAudio.duration)*100;
    progressBar.value = progress;
});