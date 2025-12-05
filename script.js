let currentIndex = 0;
let videoList = [];
let originalList = [];

document.addEventListener("DOMContentLoaded", function () {
    fetch("songs.json")
        .then(resp => resp.json())
        .then(data => {
            videoList = data;
            originalList = JSON.parse(JSON.stringify(data));

            loadPlaylist(data);
            loadVideo(0);
        });
});

function loadPlaylist(videos) {
    const playlist = document.getElementById("playlist");
    playlist.innerHTML = "";

    videos.forEach((video, index) => {
        let li = document.createElement("li");
        li.className = "list-group-item bg-secondary text-white mb-2 d-flex align-items-center";

        li.innerHTML = `
            <img src="${video.thumbnail}" width="70" class="rounded me-3">
            <span class="song-title"><b>${video.title}</b></span>
        `;

        li.addEventListener("click", () => loadVideo(index));
        playlist.appendChild(li);
    });
}

function loadVideo(index) {
    currentIndex = index;

    const iframe = document.getElementById("youtubePlayer");

    // ⛔ No conversion needed – URL is already embed form
    iframe.src = videoList[index].url;

    document.querySelectorAll("#playlist li").forEach((li, i) => {
        li.classList.toggle("active-video", i === index);
    });

    const activeLi = document.querySelector("#playlist li.active-video");
    if (activeLi) {
        activeLi.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
}

document.getElementById("nextBtn").addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % videoList.length;
    loadVideo(currentIndex);
});

document.getElementById("prevBtn").addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + videoList.length) % videoList.length;
    loadVideo(currentIndex);
});

const searchBox = document.getElementById("searchSong");
const playlist = document.getElementById("playlist");

searchBox.addEventListener("keyup", function () {
    let filter = searchBox.value.toLowerCase();

    if (filter.length < 3) {
        loadPlaylist(videoList);
        return;
    }

    let filtered = videoList.filter(v => v.title.toLowerCase().includes(filter));
    loadPlaylist(filtered);
});

document.getElementById("refreshBtn").addEventListener("click", () => {
    searchBox.value = "";
    videoList = JSON.parse(JSON.stringify(originalList));
    loadPlaylist(originalList);
    loadVideo(0);
});
