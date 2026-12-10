const engine = "images/engine.png";
const coaches = [
    "images/coach-01.png",
    "images/coach-02.png",
    "images/coach-03.png",
    "images/coach-04.png",
    "images/coach-05.png",
    "images/coach-06.png",
    "images/coach-07.png",
    "images/coach-08.png",
    "images/coach-09.png",
    "images/coach-10.png"
];

const trainSlider = document.getElementById("trainSlider");
const forwardButton = document.getElementById("forwardButton");
const reverseButton = document.getElementById("reverseButton");

let currentPosition = 1;
let isMoving = false;
const animationDuration = 850;

createSlide(null);
createSlide(engine);
coaches.forEach(image => {
    createSlide(image);
});
createSlide(null);

function createSlide(image) {
    const slide = document.createElement("div");
    slide.classList.add("train-slide");
    if (image !== null) {
        slide.style.backgroundImage = `url("${image}")`;
    }
    trainSlider.appendChild(slide);
}

trainSlider.style.transform = `translateX(-${currentPosition * 100}%)`;

function moveTrain(direction, signal) {
    if (isMoving) {
        return;
    }
    const newPosition = currentPosition + direction;
    if (newPosition < 0 || newPosition > coaches.length + 2) {
        return;
    }
    isMoving = true;
    signal.classList.add("active");
    currentPosition = newPosition;
    trainSlider.style.transform = `translateX(-${currentPosition * 100}%)`;
    setTimeout(() => {
        signal.classList.remove("active");
        isMoving = false;
    }, animationDuration);
}

forwardButton.addEventListener("click", () => {
    moveTrain(1, forwardButton);
});

reverseButton.addEventListener("click", () => {
    moveTrain(-1, reverseButton);
});