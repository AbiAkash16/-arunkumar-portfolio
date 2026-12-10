
// =====================================
// ARUNKUMAR PORTFOLIO - INTERACTIONS
// =====================================

// 1. Interactive Analytics Chart
const chartCanvas = document.getElementById("heroChart");

if (chartCanvas && window.Chart) {
    new Chart(chartCanvas, {
        type: "line",
        data: {
            labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun"],
            datasets: [{
                label: "Sample Performance",
                data: [25, 42, 35, 60, 48, 85],
                borderColor: "#62e6d5",
                backgroundColor: "rgba(98,230,213,0.12)",
                fill: true,
                tension: 0.45,
                borderWidth: 3,
                pointRadius: 4,
                pointBackgroundColor: "#62e6d5"
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: {
                    grid: { display: false },
                    ticks: { color: "#929bad" }
                },
                y: {
                    grid: { color: "rgba(255,255,255,0.06)" },
                    ticks: { color: "#929bad" }
                }
            }
        }
    });
}

// 2. Scroll Reveal Animation
const revealElements = document.querySelectorAll(
    ".section, .experience-card, .project-card, .skill-card"
);

revealElements.forEach(element => {
    element.style.opacity = "0";
    element.style.transform = "translateY(30px)";
    element.style.transition = "opacity 0.8s ease, transform 0.8s ease";
});

const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});

// 3. Smooth Navigation
document.querySelectorAll('.nav-links a, .nav-btn, .hero-buttons a').forEach(link => {
    link.addEventListener("click", function(event) {
        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// 4. Skill Card Hover Interaction
document.querySelectorAll(".skill-card").forEach(card => {
    card.addEventListener("mouseenter", () => {
        card.style.boxShadow = "0 10px 30px rgba(98,230,213,0.10)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.boxShadow = "none";
    });
});

// 5. Footer Year
const footer = document.querySelector("footer p");

if (footer) {
    footer.textContent =
        `© ${new Date().getFullYear()} Arunkumar. Designed with purpose.`;
}

console.log("Arunkumar Portfolio Loaded Successfully!");
