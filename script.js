// ===== TRACK NUMBER OF "NO" CLICKS =====
let noClickCount = 0;


// ===== BUTTON HANDLER =====
function selectOption(option) {

    if (option === 'yes') {
        flashRainbowColors(function () {
            document.getElementById('question').style.display = 'none';
            displayCatHeart();
        });
    }

    else if (option === 'no') {

        noClickCount++;

        const noButton = document.getElementById('no-button');

        // Messages that change each click
        const messages = [
            "You sure?",
            "Really sure??",
            "The flip dude",
            "Don't break my heart pls",
            "Last chance...",
            "You're being mean wth",
            "bruhhhh",
            "I'm running out of ideas",
            "NO MORE BEEF"
        ];

        if (noClickCount <= messages.length) {
            noButton.innerText = messages[noClickCount - 1];
        } else {
            noButton.innerText = "boi what the hell boi";
        }

        growYesButton();
        addExtraGif();
    }
}


// ===== MAKE YES BUTTON BIGGER =====
function growYesButton() {
    const yesButton = document.getElementById('yes-button');
    const currentSize = window.getComputedStyle(yesButton).getPropertyValue('font-size');
    const newSize = parseFloat(currentSize) * 1.25;

    yesButton.style.fontSize = newSize + 'px';
}


// ===== ADD RANDOM GIF EACH TIME =====
function addExtraGif() {

    const imageContainer = document.getElementById('image-container');

    const newGif = new Image();

    const gifs = [
        "tanjiro.gif",
        "zenitsu.gif",
        "shinobu.gif",
        "nezuko.gif"
    ];

    newGif.src = gifs[Math.floor(Math.random() * gifs.length)];
    newGif.style.width = "150px";

    // RANDOM POSITION (this makes it funny)
    newGif.style.position = "absolute";
    newGif.style.left = Math.random() * 80 + "%";
    newGif.style.top = Math.random() * 70 + "%";

    imageContainer.appendChild(newGif);
}


// ===== RAINBOW FLASH EFFECT =====
function flashRainbowColors(callback) {

    const colors = ['#ff0000','#ff7f00','#ffff00','#00ff00','#0000ff','#4b0082','#9400d3'];
    let i = 0;

    const interval = setInterval(function () {
        document.body.style.backgroundColor = colors[i];
        i = (i + 1) % colors.length;
    }, 200);

    setTimeout(function () {
        clearInterval(interval);
        document.body.style.backgroundColor = '#FADADD';
        callback();
    }, 2000);
}


// ===== INITIAL CAT =====
function displayCat() {
    const imageContainer = document.getElementById('image-container');

    const catImage = new Image();
    catImage.src = 'cat.gif';
    catImage.style.width = "200px";

    imageContainer.appendChild(catImage);
}


// ===== FINAL HEART CAT =====
function displayCatHeart() {

    const imageContainer = document.getElementById('image-container');
    imageContainer.innerHTML = "";

    const catHeartImage = new Image();
    catHeartImage.src = 'cat-heart.gif';
    catHeartImage.style.width = "250px";

    imageContainer.appendChild(catHeartImage);

    document.getElementById('options').style.display = 'none';
}


// SHOW FIRST IMAGE
displayCat();
