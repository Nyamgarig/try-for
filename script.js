let love = 25;

/* Hearts */
function spawnHearts(count = 10) {
    for (let i = 0; i < count; i++) {
        const heart = document.createElement("div");
        heart.className = "heart";
        heart.innerHTML = "❤️";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.animationDuration = (Math.random() * 3 + 3) + "s";
        document.body.appendChild(heart);

        setTimeout(() => heart.remove(), 6000);
    }
}

/* Ambient hearts */
function startHearts() {
    setInterval(() => spawnHearts(2), 2500);
}

/* Love meter */
let lovePercent = 0;

function boostLove() {
    love = Math.min(love, 100);
    document.getElementById("loveFill").style.width = love + "%";
    spawnHearts(15);
    if(love < 100){
        addLoveImage();
    }
    love += 25;
    if (love == 100) {
        addLoveImage();
        document.querySelector(".meter-text").innerText =
            "My love for you is infinite 💖";
    }
}

// 4 зурагны байрлалыг тодорхойлно
const loveImages = [
    {src: 'heart1.png', left: '150px', top: '120px'},
    {src: 'heart2.png', left: '1100px', top: '120px'},
    {src: 'heart3.png', left: '150px', top: '450px'},
    {src: 'heart4.png', left: '1100px', top: '450px'},
];

let currentImage = 0; // дараагийн зураг ямар байхыг хянах хувьсагч

function boostLove() {
    const fill = document.getElementById("loveFill");

    if(!fill) return; // love meter байхгүй бол гаргахгүй

    // Love meter дүүргэх (жишээ)
    let width = parseInt(fill.style.width) || 0;
    if(width < 100) width += 25; // 25% нэмэгдэнэ
    fill.style.width = width + "%";

    // 4 зураг дарааллаар гаргах
    addNextLoveImage();
}

function addNextLoveImage() {
    const data = loveImages[currentImage];
    const img = document.createElement("img");
    img.src = data.src;
    img.style.position = "fixed";
    img.style.width = "200px";
    img.style.height = "200px";
    img.style.left = data.left;
    img.style.top = data.top;
    img.style.transform =  `rotate(${Math.random()*45}deg)`;
    img.style.transition = "all 1s ease";
    document.body.appendChild(img);

    // Дараагийн зураг руу шилжих
    currentImage++;
 
}

/* Modal */
function openMemory(text) {
    document.getElementById("memoryText").innerText = text;
    document.getElementById("memoryModal").classList.remove("hidden");
    spawnHearts(10);
}

function closeMemory() {
    document.getElementById("memoryModal").classList.add("hidden");
}

let musicPlaying = false;

function toggleMusic() {
    const music = document.getElementById("bgMusic");
    if (!musicPlaying) {
        music.play();
    } else {
        music.pause();
    }
    musicPlaying = !musicPlaying;
    function toggleNight() {
    document.body.classList.toggle("night");
}
}