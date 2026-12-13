
/* =================================
   ARTIFACT DATA
================================= */

const artifacts = [
    {
        number: "01",
        title: "Emotion Recognition & Neuroscience",
        category: "Neuroscience / Machine Learning",
        images: [
            "assets/Emotion_1.jpg",
            "assets/Emotion_2.png",
            "assets/Emotion_3.jpeg"
        ],
        shortDescription: "Exploring emotion recognition through brain activity and deep learning.",
        description: "This research project explores how the human brain processes and interprets emotional visual stimuli. I work with fMRI and intracranial EEG data, investigating preprocessing techniques and machine learning approaches that can connect neural activity with emotional responses. The project combines neuroscience, signal processing, and artificial intelligence to better understand the relationship between brain representations and emotion.",
        technologies: ["Python", "Machine Learning", "fMRI", "EEG"],
        link: "#"
    },
    {
        number: "02",
        title: "Edge AI & Computer Vision",
        category: "Artificial Intelligence",
        images: [
            "assets/artifact2.jpg",
            "assets/artifact2-2.jpg",
            "assets/artifact2-3.jpg"
        ],
        shortDescription: "Deploying computer vision models on NVIDIA Jetson hardware.",
        description: "This project explores the deployment of artificial intelligence models on edge devices. Using an NVIDIA Jetson Orin, I worked with computer vision models and investigated model optimization, quantization, and hardware acceleration. The project emphasizes the challenges of running machine learning applications under memory, computational, and power constraints.",
        technologies: ["Python", "PyTorch", "CUDA", "NVIDIA Jetson"],
        link: "#"
    },
    {
        number: "03",
        title: "Air Pollution Forecasting",
        category: "Climate Science / Machine Learning",
        images: [
            "assets/artifact3.jpg",
            "assets/artifact3-2.jpg",
            "assets/artifact3-3.jpg"
        ],
        shortDescription: "Investigating air pollution prediction capabilities in rural areas.",
        description: "This project investigates reinforcement learning through the implementation of Q-learning and value iteration algorithms. I explored how agents learn optimal policies through interactions with an environment, examining the effects of exploration, learning rates, initialization, and transition uncertainty. The project provided practical experience with Markov decision processes and model-free learning.",
        technologies: ["Python", "Machine Learning", "Random Forest", "XGBoost", "Climate Science"],
        link: "#"
    },
    {
        number: "04",
        title: "Over Terrain Vehicle",
        category: "Robotics",
        images: [
            "assets/artifact4.jpg",
            "assets/artifact4-2.jpg",
            "assets/artifact4-3.jpg"
        ],
        shortDescription: "Developing an autonomous robotic vehicle capable of navigating obstacles and responding to its environment.",
        description: "This robotics project focuses on designing and programming an autonomous Over Terrain Vehicle (OTV) capable of navigating a randomized course. I worked on developing the vehicle's control and navigation logic, integrating sensor inputs, and coordinating hardware and software components to support autonomous movement. Through this project, I explored the challenges of robotics, real-time decision-making, sensor integration, and autonomous navigation.",
        technologies: ["Arduino", "Circuits", "C", "Hardware"],
        link: "#"
    },
    {
        number: "05",
        title: "Volunteer at Samaritan's Purse",
        category: "Volunteering",
        images: [
            "assets/artifact5.jpg",
            "assets/artifact5-2.jpg",
            "assets/artifact5-3.jpg"
        ],
        shortDescription: "Volunteering with Samaritan's Purse to support humanitarian relief efforts and serve communities in need.",
        description: "This volunteer experience with Samaritan's Purse provided an opportunity to contribute to humanitarian outreach and community service initiatives. Through volunteering, I supported efforts focused on helping individuals and families facing difficult circumstances. This experience strengthened my appreciation for teamwork, service, and the importance of making a positive impact in the community.",
        technologies: ["Volunteering"],
        link: "#"
    }
];


/* =================================
   ARTIFACT CARDS
================================= */

const artifactGrid = document.getElementById("artifactGrid");

if (artifactGrid) {

    artifacts.forEach((artifact, index) => {

        const card = document.createElement("article");

        card.className = "artifact-card";
        card.tabIndex = 0;
        card.setAttribute("role", "button");
        card.setAttribute("aria-label", `View ${artifact.title}`);

        // Always display the FIRST image in the image array
        const firstImage = artifact.images[0];

        card.innerHTML = `
            <div class="artifact-image">

                <img
                    src="${firstImage}"
                    alt="${artifact.title}"
                    loading="lazy"
                >

                <span class="artifact-category">
                    ${artifact.category}
                </span>

            </div>

            <div class="artifact-info">

                <span class="artifact-number">
                    ARTIFACT / ${artifact.number}
                </span>

                <h3>${artifact.title}</h3>

                <p>${artifact.shortDescription}</p>

                <div class="artifact-tech">
                    ${artifact.technologies.slice(0, 3).map(tech =>
                        `<span>${tech}</span>`
                    ).join("")}
                </div>

                <span class="view-project">
                    Explore artifact ↗
                </span>

            </div>
        `;

        // Hide only the image if it cannot load
        const cardImage = card.querySelector("img");

        cardImage.onerror = function () {
            this.style.display = "none";
        };

        card.addEventListener("click", () => {
            openArtifact(index);
        });

        card.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openArtifact(index);
            }
        });

        artifactGrid.appendChild(card);

    });

}


/* =================================
   SLIDESHOW / ARTIFACT MODAL
================================= */

const modal = document.getElementById("artifactModal");

const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalDescription = document.getElementById("modalDescription");
const modalSkills = document.getElementById("modalSkills");
const modalLink = document.getElementById("modalLink");
const modalClose = document.getElementById("modalClose");

const slideCounter = document.getElementById("slideCounter");
const nextButton = document.getElementById("nextSlide");
const prevButton = document.getElementById("prevSlide");

let currentArtifactIndex = 0;
let currentSlideIndex = 0;
let lastFocusedElement = null;


// Open an artifact
function openArtifact(index) {

    if (!modal) return;

    currentArtifactIndex = index;
    currentSlideIndex = 0;

    const artifact = artifacts[index];

    if (!artifact) return;

    lastFocusedElement = document.activeElement;

    modalCategory.textContent = artifact.category;
    modalTitle.textContent = artifact.title;
    modalDescription.textContent = artifact.description;

    modalSkills.innerHTML = artifact.technologies
        .map(skill => `<span class="skill-tag">${skill}</span>`)
        .join("");

    modalLink.href = artifact.link;
    modalLink.style.display =
        artifact.link === "#" ? "none" : "inline-block";

    // Display the first image
    showSlide();

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

}


// Display the current slideshow image
function showSlide() {

    const artifact = artifacts[currentArtifactIndex];

    if (!artifact || !artifact.images.length) return;

    const images = artifact.images;

    const imagePath = images[currentSlideIndex];

    // Reset the image before loading another slide
    modalImage.style.display = "block";
    modalImage.alt = artifact.title;
    modalImage.src = imagePath;

    // Handle an image that cannot be found
    modalImage.onerror = function () {

        this.style.display = "none";

        slideCounter.textContent =
            `Image ${currentSlideIndex + 1} of ${images.length} — Image unavailable`;

    };

    // Update image counter
    slideCounter.textContent =
        `${currentSlideIndex + 1} / ${images.length}`;

    // Show arrows only if there are multiple images
    prevButton.style.display =
        images.length > 1 ? "block" : "none";

    nextButton.style.display =
        images.length > 1 ? "block" : "none";

}


// Move to the next image
function nextSlide() {

    const images = artifacts[currentArtifactIndex].images;

    currentSlideIndex =
        (currentSlideIndex + 1) % images.length;

    showSlide();

}


// Move to the previous image
function prevSlide() {

    const images = artifacts[currentArtifactIndex].images;

    currentSlideIndex =
        (currentSlideIndex - 1 + images.length) % images.length;

    showSlide();

}


// Slideshow arrow buttons
if (nextButton) {
    nextButton.addEventListener("click", nextSlide);
}

if (prevButton) {
    prevButton.addEventListener("click", prevSlide);
}


// Close modal
function closeArtifact() {

    if (!modal) return;

    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    if (lastFocusedElement) {
        lastFocusedElement.focus();
    }

}


// Close button
if (modalClose) {
    modalClose.addEventListener("click", closeArtifact);
}


// Close when clicking outside modal
if (modal) {

    modal.addEventListener("click", (event) => {

        if (event.target === modal) {
            closeArtifact();
        }

    });

}


// Keyboard controls
document.addEventListener("keydown", (event) => {

    if (!modal || !modal.classList.contains("active")) return;

    if (event.key === "Escape") {
        closeArtifact();
    }

    if (event.key === "ArrowRight") {
        nextSlide();
    }

    if (event.key === "ArrowLeft") {
        prevSlide();
    }

});


/* =================================
   DYNAMIC HERO TEXT
================================= */

const phrases = [
    "technology and innovation.",
    "artificial intelligence.",
    "software and engineering.",
    "machine learning.",
    "creative problem solving."
];

let phraseIndex = 0;

const changingText = document.getElementById("changing-text");

if (changingText) {

    setInterval(() => {

        changingText.style.opacity = 0;

        setTimeout(() => {

            phraseIndex = (phraseIndex + 1) % phrases.length;

            changingText.textContent = phrases[phraseIndex];

            changingText.style.opacity = 1;

        }, 300);

    }, 3000);

}


/* =================================
   MOBILE NAVIGATION
================================= */

const menuToggle = document.getElementById("menuToggle");
const navigation = document.querySelector(".navbar nav");

if (menuToggle && navigation) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navigation.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.textContent = isOpen ? "×" : "☰";

    });


    // Close menu after clicking a navigation link
    document.querySelectorAll(".navbar nav a").forEach(link => {

        link.addEventListener("click", () => {

            navigation.classList.remove("active");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.textContent = "☰";

        });

    });

}


/* =================================
   FADE-IN ANIMATIONS
================================= */

if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.style.opacity = 1;

                entry.target.style.transform = "translateY(0)";

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.1
    });


    document.querySelectorAll(
        ".artifact-card, .reflection-card, .about-grid"
    ).forEach(element => {

        element.style.opacity = 0;

        element.style.transform = "translateY(25px)";

        element.style.transition =
            "opacity 0.8s ease, transform 0.8s ease";

        observer.observe(element);

    });

}


/* =================================
   CONSOLE MESSAGE
================================= */

console.log("Welcome to Gracelyn's Portfolio!");
console.log("Built with HTML, CSS, and JavaScript.");
