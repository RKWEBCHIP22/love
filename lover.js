
const rotor = document.getElementById("heartRotor");
const layers = document.getElementById("heartLayers");
const stage = document.getElementById("heartStage");

const yourName = document.getElementById("yourName");
const loveName = document.getElementById("loveName");

const nameOne = document.getElementById("nameOne");
const nameTwo = document.getElementById("nameTwo");

let rotateX = -10;
let rotateY = 0;

let dragging = false;
let lastX = 0;
let lastY = 0;
let autoRotate = true;

// Heart SVG shape
const heartPath = `
M160 285
C135 260 25 190 25 105
C25 35 110 15 160 85
C210 15 295 35 295 105
C295 190 185 260 160 285 Z
`;

// Create 3D heart layers
for (let i = 0; i < 17; i++) {

    const svg = document.createElementNS(
        "http://www.w3.org/2000/svg", "svg"
    );

    svg.setAttribute("viewBox", "0 0 320 320");
    svg.classList.add("heart-layer");

    const path = document.createElementNS(
        "http://www.w3.org/2000/svg", "path"
    );

    path.setAttribute("d", heartPath);

    if (i === 16) {
        path.setAttribute("fill", "url(#heartGradient)");
        svg.classList.add("front");
    } else {
        const shade = 95 - i * 3;
        path.setAttribute("fill", `hsl(340, 95%, ${shade}%)`);
    }

    if (i === 16) {
        const defs = document.createElementNS(
            "http://www.w3.org/2000/svg", "defs"
        );

        const gradient = document.createElementNS(
            "http://www.w3.org/2000/svg", "linearGradient"
        );

        gradient.setAttribute("id", "heartGradient");
        gradient.setAttribute("x1", "0%");
        gradient.setAttribute("y1", "0%");
        gradient.setAttribute("x2", "100%");
        gradient.setAttribute("y2", "100%");

        const colors = [
            ["0%", "#ff9acb"],
            ["45%", "#ff174f"],
            ["100%", "#8b002c"]
        ];

        colors.forEach(([offset, color]) => {
            const stop = document.createElementNS(
                "http://www.w3.org/2000/svg", "stop"
            );

            stop.setAttribute("offset", offset);
            stop.setAttribute("stop-color", color);
            gradient.appendChild(stop);
        });

        defs.appendChild(gradient);
        svg.appendChild(defs);
    }

    svg.appendChild(path);

    // Every layer has a different depth
    svg.style.transform = `translateZ(${i * 3 - 48}px)`;

    layers.appendChild(svg);
}

// Update names
document.getElementById("createBtn").addEventListener("click", () => {

    const first = yourName.value.trim();
    const second = loveName.value.trim();

    if (!first || !second) {
        alert("Please enter both names ❤️");
        return;
    }

    nameOne.textContent = first;
    nameTwo.textContent = second;

    rotateX = -10;
    rotateY = 0;

    updateRotation();

    document.getElementById("formBox").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
});

// 3D rotation function
function updateRotation() {
    rotor.style.transform =
        `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
}

// Mouse and touch controls
stage.addEventListener("pointerdown", (e) => {

    dragging = true;
    lastX = e.clientX;
    lastY = e.clientY;

    stage.setPointerCapture(e.pointerId);
});

stage.addEventListener("pointermove", (e) => {

    if (!dragging) return;

    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;

    rotateY += dx * 0.7;
    rotateX -= dy * 0.7;

    lastX = e.clientX;
    lastY = e.clientY;

    updateRotation();
});

function stopDragging() {
    dragging = false;
}

stage.addEventListener("pointerup", stopDragging);
stage.addEventListener("pointercancel", stopDragging);

// Automatic rotation
function animate() {

    if (autoRotate && !dragging) {
        rotateY += 0.25;
        updateRotation();
    }

    requestAnimationFrame(animate);
}

animate();

// Automatic rotation button
document.getElementById("autoBtn").addEventListener("click", function() {

    autoRotate = !autoRotate;

    this.textContent = autoRotate
        ? "⏸ Stop Rotation"
        : "▶ Start Rotation";
});

// Floating hearts and stars
const stars = document.getElementById("stars");

for (let i = 0; i < 45; i++) {

    const star = document.createElement("div");

    star.className = "star";
    star.textContent = Math.random() > 0.5 ? "♥" : "✦";

    star.style.left = Math.random() * 100 + "%";
    star.style.fontSize = (10 + Math.random() * 20) + "px";
    star.style.animationDuration = (5 + Math.random() * 10) + "s";
    star.style.animationDelay = (-Math.random() * 15) + "s";

    stars.appendChild(star);
}

// Share button
document.getElementById("shareBtn").addEventListener("click", async () => {

    const first = nameOne.textContent;
    const second = nameTwo.textContent;

    if (first === "Your Name" || second === "Love Name") {
        alert("पहले दोनों नाम डालें ❤️");
        return;
    }

    const message = `${first} ❤️ ${second}\nMade with Love!`;

    try {
        if (navigator.share) {
            await navigator.share({
                title: "Our Love ❤️",
                text: message
            });
        } else {
            await navigator.clipboard.writeText(message);
            alert("Love message copied ❤️");
        }
    } catch (error) {
        console.log("Sharing cancelled");
    }
});

// Download heart as SVG image
document.getElementById("downloadBtn").addEventListener("click", () => {

    const first = nameOne.textContent;
    const second = nameTwo.textContent;

    if (first === "Your Name" || second === "Love Name") {
        alert("पहले दोनों नाम डालें ❤️");
        return;
    }

    const svg = `
    <svg xmlns="http://www.w3.org/2000/svg"
         width="600" height="600" viewBox="0 0 320 320">

        <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#ff9acb"/>
                <stop offset="50%" stop-color="#ff174f"/>
                <stop offset="100%" stop-color="#8b002c"/>
            </linearGradient>
        </defs>

        <rect width="320" height="320" fill="#180019"/>

        <path d="${heartPath}" fill="url(#g)"
              stroke="#ffb5df" stroke-width="3"/>

        <g fill="white" text-anchor="middle"
           font-family="Arial" font-weight="bold">
            <text x="160" y="137" font-size="25">${escapeXML(first)}</text>
            <text x="160" y="177" font-size="32" fill="#ffe36b">♥</text>
            <text x="160" y="220" font-size="25">${escapeXML(second)}</text>
        </g>
    </svg>`;

    const blob = new Blob([svg], {
        type: "image/svg+xml"
    });

    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "Our-Love.svg";
    a.click();

    URL.revokeObjectURL(url);
});

// Prevent special characters breaking downloaded SVG
function escapeXML(value) {
    return value.replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&apos;"
    })[char]);
}

// Again button
document.getElementById("againBtn").addEventListener("click", () => {

    yourName.value = "";
    loveName.value = "";

    nameOne.textContent = "Your Name";
    nameTwo.textContent = "Love Name";

    rotateX = -10;
    rotateY = 0;

    updateRotation();

    yourName.focus();
});
