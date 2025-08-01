// Handle Envelope Opening
document.getElementById("envelope").addEventListener("click", function() {
    document.getElementById("envelope").style.transform = "rotateX(180deg)";
    setTimeout(() => {
        document.getElementById("envelope").style.display = "none"; // Hide envelope after opening
        document.getElementById("story").classList.add("show"); // Show story section
    }, 1000);
});

// Photo Slider Functionality
let currentIndex = 0;
const slides = document.querySelectorAll(".slide");
const totalSlides = slides.length;

function updateSlider() {
    const slider = document.querySelector(".slider");
    slider.style.transform = `translateX(${-currentIndex * 100}%)`;
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % totalSlides;
    updateSlider();
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
    updateSlider();
}

// Enable Swiping for Mobile Users
let touchStartX = 0;
let touchEndX = 0;

document.querySelector(".slider-container").addEventListener("touchstart", (e) => {
    touchStartX = e.touches[0].clientX;
});

document.querySelector(".slider-container").addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].clientX;
    if (touchStartX - touchEndX > 50) {
        nextSlide();
    } else if (touchEndX - touchStartX > 50) {
        prevSlide();
    }
});

// Yes / No Question Handling
let yesButton = document.getElementById("yes-btn");
let noButton = document.getElementById("no-btn");
let enlargeCount = 0;
let yesClickedCount = 0; // Counter to track how many times "Yes" has been clicked

function onYesClick() {
    yesClickedCount++;

    // First click: Change the button text and disable both buttons
    if (yesClickedCount === 1) {
        yesButton.textContent = "SORRY NAAA 💖";
        yesButton.disabled = true;
        noButton.disabled = true;
    }

    // Second click: Blackout effect and light-off effect
    if (yesClickedCount === 2) {
        // Add blackout effect to the screen
        document.body.style.backgroundColor = "black"; // Turns background to black
        yesButton.classList.add("light-off"); // Add light-off effect to the button
    }
}

function onNoClick() {
    // Grow the Yes button progressively with a pleasing emoji
    enlargeCount++;
    yesButton.classList.add("enlarged-yes");
    yesButton.innerHTML = "Yes ❤️ " + "😍";

    // Reset the No button size
    noButton.classList.remove("enlarged-yes");

    // Prevent the Yes button from growing once it reaches the maximum size
    if (enlargeCount > 5) {
        yesButton.classList.add("max-size");
    }

    // Prevent enlarging the Yes button too soon
    setTimeout(() => {
        yesButton.classList.remove("enlarged-yes");
        yesButton.innerHTML = "Yes ❤️ ";
    }, 1000);
}
