const dragon = document.getElementById("dragon");

let mouseX = window.innerWidth / 3;
let mouseY = window.innerHeight / 1.5;

let dragonX = mouseX;
let dragonY = mouseY;
let angle = 0;

document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animate() {
    // Calculate dragon position
    dragonX += (mouseX - dragonX) * 0.1;
    dragonY += (mouseY - dragonY) * 0.1;

    // Calculate angle
    let dx = mouseX - dragonX;
    let dy = mouseY - dragonY;
    angle = Math.atan2(dy, dx) * (180 / Math.PI);

    dragon.style.left = dragonX + "px";
    dragon.style.top = dragonY + "px";
    dragon.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;
    document.addEventListener("click", () => {
    dragon.src = "ds.png"; 
    setTimeout(() => {
        dragon.src = "c.png";
    }, 900);
});

    requestAnimationFrame(animate);
}

animate();
