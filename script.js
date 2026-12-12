
/* =================================
   ARTIFACT DATA
   Edit your five projects here!
================================= */

const artifacts = [

    {
        number: "01",
        title: "Emotion Recognition & Neuroscience",
        category: "RESEARCH / MACHINE LEARNING",
        image: "images/artifact1.jpg",

        shortDescription:
            "Exploring how computational models can interpret emotional responses through brain activity.",

        description:
            "This research project explores the relationship between emotional perception and neural representations. The work involves reviewing bio-inspired deep learning approaches, organizing fMRI and intracranial EEG datasets, and investigating computational models for mapping brain activity to emotional responses.\n\nMy contributions include literature review, neuroimaging data preprocessing, evaluating baseline models, and exploring approaches to represent emotional valence and arousal.",

        technologies: [
            "Python",
            "Machine Learning",
            "fMRI",
            "Neuroscience",
            "Data Processing"
        ],

        link: ""
    },

    {
        number: "02",
        title: "Edge AI & Computer Vision",
        category: "ARTIFICIAL INTELLIGENCE",
        image: "images/artifact2.jpg",

        shortDescription:
            "Deploying AI models and exploring computer vision on NVIDIA Jetson hardware.",

        description:
            "This project explores the deployment and optimization of artificial intelligence models on edge devices. Using an NVIDIA Jetson platform, I worked with computer vision models and investigated the interaction between hardware and software.\n\nThis experience provided exposure to model inference, GPU acceleration, quantization, and the practical challenges of running AI applications on resource-constrained hardware.",

        technologies: [
            "Python",
            "PyTorch",
            "CUDA",
            "NVIDIA Jetson",
            "Computer Vision"
        ],

        link: ""
    },

    {
        number: "03",
        title: "Reinforcement Learning",
        category: "ARTIFICIAL INTELLIGENCE",
        image: "images/artifact3.jpg",

        shortDescription:
            "Implementing Q-learning and value iteration to solve decision-making problems.",

        description:
            "This project investigates reinforcement learning through the implementation of Q-learning and value iteration in a gridworld environment.\n\nI explored how exploration strategies, learning rates, discount factors, and stochastic transitions affect an agent's performance. I also compared model-based value iteration with model-free learning through sampled experiences.\n\nThe project strengthened my understanding of Markov decision processes, policy optimization, and reinforcement learning.",

        technologies: [
            "Python",
            "Q-Learning",
            "Value Iteration",
            "MDPs",
            "NumPy"
        ],

        link: ""
    },

    {
        number: "04",
        title: "Traveling Salesperson Optimization",
        category: "ALGORITHMS / SOFTWARE",
        image: "images/artifact4.jpg",

        shortDescription:
            "Comparing search and optimization algorithms to solve the Traveling Salesperson Problem.",

        description:
            "This project explores different approaches to solving the Traveling Salesperson Problem, an optimization problem involving finding an efficient route through a collection of cities.\n\nI implemented and evaluated several algorithms, including nearest neighbor, local search, simulated annealing, genetic algorithms, and A* search. I compared solution quality and runtime across different problem sizes.\n\nThis project developed my understanding of heuristic search, optimization, and algorithmic performance.",

        technologies: [
            "Python",
            "Algorithms",
            "Heuristic Search",
            "Optimization"
        ],

        link: ""
    },

    {
        number: "05",
        title: "Systems Programming & Cache Management",
        category: "COMPUTER ENGINEERING",
        image: "images/artifact5.jpg",

        shortDescription:
            "Exploring software memory management, page tables, and cache behavior.",

        description:
            "This project explores low-level software concepts involving memory management, page tables, and cache behavior.\n\nI worked with software-based memory mappings and investigated how access permissions and cache configurations influence program execution. This involved understanding page-table entries, memory permissions, and the relationship between hardware architecture and software behavior.\n\nThe project helped strengthen my understanding of computer architecture and systems-level programming.",

        technologies: [
            "Python",
            "Computer Architecture",
            "Memory Management",
            "Systems Programming"
        ],

        link: ""
    }

];


/* =================================
   GENERATE ARTIFACT CARDS
================================= */

const artifactGrid = document.getElementById("artifactGrid");

artifacts.forEach((artifact, index) => {

    const card = document.createElement("article");

    card.className = "artifact-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `View ${artifact.title}`);

    card.innerHTML = `

        <div class="artifact-image">

            <img
                src="${artifact.image}"
                alt="${artifact.title}"
                loading="lazy"
                onerror="this.style.display='none'"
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


/* =================================
   ARTIFACT MODAL
================================= */

const modal = document.getElementById("artifactModal");

const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalCategory = document.getElementById("modalCategory");
const modalDescription = document.getElementById("modalDescription");
const modalSkills = document.getElementById("modalSkills");
const modalLink = document.getElementById("modalLink");
const modalClose = document.getElementById("modalClose");

let lastFocusedElement = null;


function openArtifact(index) {

    const artifact = artifacts[index];

    lastFocusedElement = document.activeElement;

    modalImage.src = artifact.image;
    modalImage.alt = artifact.title;

    modalTitle.textContent = artifact.title;

    modalCategory.textContent = artifact.category;

    modalDescription.textContent = artifact.description;

    // Display technology tags

    modalSkills.innerHTML = "";

    artifact.technologies.forEach(tech => {

        const tag = document.createElement("span");

        tag.textContent = tech;

        modalSkills.appendChild(tag);

    });

    // Only display the project link if one exists

    if (artifact.link.trim() !== "") {

        modalLink.href = artifact.link;
        modalLink.style.display = "inline-block";

    } else {

        modalLink.style.display = "none";

    }

    modal.classList.add("active");

    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    modalClose.focus();

}


function closeArtifact() {

    modal.classList.remove("active");

    modal.setAttribute("aria-hidden", "true");

    document.body.style.overflow = "";

    if (lastFocusedElement) {
        lastFocusedElement.focus();
    }

}


// Close using X button

modalClose.addEventListener("click", closeArtifact);


// Close by clicking outside the modal

modal.addEventListener("click", (event) => {

    if (event.target === modal) {
        closeArtifact();
    }

});


// Close using Escape key

document.addEventListener("keydown", (event) => {

    if (event.key === "Escape" && modal.classList.contains("active")) {
        closeArtifact();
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

setInterval(() => {

    changingText.style.opacity = 0;

    setTimeout(() => {

        phraseIndex = (phraseIndex + 1) % phrases.length;

        changingText.textContent = phrases[phraseIndex];

        changingText.style.opacity = 1;

    }, 300);

}, 3000);


/* =================================
   MOBILE NAVIGATION
================================= */

const menuToggle = document.getElementById("menuToggle");

const navigation = document.querySelector(".navbar nav");


menuToggle.addEventListener("click", () => {

    const isOpen = navigation.classList.toggle("active");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.textContent = isOpen ? "×" : "☰";

});


// Close mobile menu after clicking a navigation link

document.querySelectorAll(".navbar nav a").forEach(link => {

    link.addEventListener("click", () => {

        navigation.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.textContent = "☰";

    });

});


/* =================================
   FADE-IN ANIMATIONS
================================= */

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

    element.style.transition = "opacity 0.8s ease, transform 0.8s ease";

    observer.observe(element);

});


/* =================================
   CONSOLE MESSAGE
================================= */

console.log("Welcome to Gracelyn's Portfolio!");
console.log("Built with HTML, CSS, and JavaScript.");
