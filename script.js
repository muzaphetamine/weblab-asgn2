
// ===== TRAIN IMAGES =====

const engine = "images/engine.png";

const coaches = [
    "images/coach-01.png",
    "images/coach-02.png",
    "images/coach-03.png",
    "images/coach-04.png"
];


// ===== HTML ELEMENTS =====

const trainSlider = document.getElementById("trainSlider");

const forwardButton = document.getElementById("forwardButton");
const reverseButton = document.getElementById("reverseButton");


// ===== TRAIN VARIABLES =====

let currentPosition = 1;

let isMoving = false;

const animationDuration = 850;


// ===== CREATE TRAIN SLIDES =====

// Empty track before engine
createSlide(null);

// Engine
createSlide(engine);

// Coaches
coaches.forEach(image => {
    createSlide(image);
});

// Empty track after last coach
createSlide(null);


// Create an individual slide
function createSlide(image) {

    const slide = document.createElement("div");

    slide.classList.add("train-slide");

    if (image !== null) {
        slide.style.backgroundImage = `url("${image}")`;
    }

    trainSlider.appendChild(slide);
}


// ===== SET INITIAL POSITION =====

// Show the engine immediately when the page opens
trainSlider.style.transform =
    `translateX(-${currentPosition * 100}%)`;


// ===== MOVE THE TRAIN =====

function moveTrain(direction, signal) {

    // Prevent clicks during animation
    if (isMoving) {
        return;
    }

    // Calculate next slide
    const newPosition = currentPosition + direction;

    // Check slide boundaries
    if (newPosition < 0 ||
        newPosition > coaches.length + 2) {
        return;
    }

    isMoving = true;

    // Turn clicked signal green
    signal.classList.add("active");

    // Update position
    currentPosition = newPosition;

    // Slide the train
    trainSlider.style.transform =
        `translateX(-${currentPosition * 100}%)`;

    // Reset signal after animation
    setTimeout(() => {

        signal.classList.remove("active");

        isMoving = false;

    }, animationDuration);
}


// ===== SIGNAL CLICK EVENTS =====

// Left signal: Next slide
forwardButton.addEventListener("click", () => {

    moveTrain(1, forwardButton);

});


// Right signal: Previous slide
reverseButton.addEventListener("click", () => {

    moveTrain(-1, reverseButton);

});
