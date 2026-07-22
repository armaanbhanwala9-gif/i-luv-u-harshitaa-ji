window.onload = function () {

    setTimeout(() => {
        document.getElementById("loader").style.display = "none";
        document.getElementById("main").style.display = "block";
    }, 2500);

};

const startBtn = document.getElementById("startBtn");
const galleryBtn = document.getElementById("galleryBtn");
const videoBtn = document.getElementById("videoBtn");
const finalBtn = document.getElementById("finalBtn");

const hero = document.querySelector(".hero");
const message = document.getElementById("messageSection");
const gallery = document.getElementById("gallery");
const videos = document.getElementById("videos");
const finalPage = document.getElementById("final");

startBtn.addEventListener("click", () => {

    const music = document.getElementById("bgMusic");

    if (music) {
        music.play().catch(() => {});
    }

    hero.style.display = "none";
    message.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

galleryBtn.addEventListener("click", () => {

    message.style.display = "none";
    gallery.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

videoBtn.addEventListener("click", () => {

    gallery.style.display = "none";
    videos.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

finalBtn.addEventListener("click", () => {

    videos.style.display = "none";
    finalPage.style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});

document.getElementById("yesBtn").addEventListener("click", () => {

    document.getElementById("main").style.display = "none";
    document.getElementById("lovePage").style.display = "block";

});

const noBtn = document.getElementById("noBtn");

noBtn.addEventListener("mouseenter", () => {

    const x = Math.random() * (window.innerWidth - 150);
    const y = Math.random() * (window.innerHeight - 80);

    noBtn.style.position = "fixed";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

});