const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let camx = 0;
let camy = 0;

let isDragging = false;
let didDrag = false;

let dragStartX = 0;
let dragStartY = 0;

let startCamX = 0;
let startCamY = 0;

let selectedupg = null;

function drawTreeUpgs(location) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.save();
    ctx.translate(camx, camy);

    drawBranches(location);

    for (let x in location) {
        let upg = location[x];

        if (!upg.unlocked()) continue;

        let isHovered = (hupg === x);
        let currsize = isHovered ? upg.size * 0.95 : upg.size;


        ctx.fillStyle = upg.style.backgroundColor;
        ctx.fillRect(upg.x - currsize / 2, upg.y - currsize / 2, currsize, currsize);

        ctx.strokeStyle = (upg.isMax()) ? "green" : upg.style.border;
        ctx.lineWidth = 4;
        ctx.strokeRect(upg.x - currsize / 2, upg.y - currsize / 2, currsize, currsize);

        ctx.fillStyle = upg.style.color;
        ctx.textAlign = "center";
        ctx.font = `20px Roboto Mono`;
        ctx.textBaseline = "middle";
        ctx.fillText(`${upg.number}`, upg.x, upg.y);
    }

    ctx.restore();
}

function drawBranches(location) {
    ctx.strokeStyle = "white";
    ctx.lineWidth = 5;

    for (let x in location) {
        let upg = location[x];

        if (!upg.unlocked()) continue;

        for (let b of (upg.branches || [])) {
            let t = location[b];

            if (!t || !t.unlocked()) continue;

            ctx.beginPath()
            ctx.moveTo(upg.x, upg.y)
            ctx.lineTo(t.x, t.y)
            ctx.stroke()
        }
    }
}

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    drawTreeUpgs(POINT_TREE_UPGS);
};

function getClickedUpgrade(location, mouseX, mouseY) {
    for (let x in location) {
        let upg = location[x];
        if (!upg.unlocked()) continue;

        let halfSize = upg.size / 2;
        if (mouseX >= upg.x - halfSize && mouseX <= upg.x + halfSize && mouseY >= upg.y - halfSize && mouseY <= upg.y + halfSize) {
            return x;
        }
    }

    return null;
}

function clickUpg(location, id) {
    if (location[id]) {
        selectedupg = id;
        openUpgradeInfo(location, id);
        drawTreeUpgs(location);
    }
}

canvas.addEventListener("click", (event) => {
    const rect = canvas.getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    let c = getClickedUpgrade(POINT_TREE_UPGS, mouseX - camx, mouseY - camy);

    if (didDrag) {
        didDrag = false;
        return;
    }

    if (c !== null) {
        clickUpg(POINT_TREE_UPGS, c);
    }
});

let hupg = null;

canvas.addEventListener("mousemove", (event) => {
    const rect = canvas.getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    let prevHupg = hupg;
    hupg = getClickedUpgrade(POINT_TREE_UPGS, mouseX - camx, mouseY - camy);

    if (hupg !== prevHupg) {
        drawTreeUpgs(POINT_TREE_UPGS);
    }
});

canvas.addEventListener("mousedown", (event) => {
    if (event.button !== 0) return;
    
    isDragging = true;
    didDrag = false;

    dragStartX = event.clientX;
    dragStartY = event.clientY;

    startCamX = camx;
    startCamY = camy;

    canvas.style.cursor = "grabbing";
});

window.addEventListener("mousemove", (event) => {
    if (!isDragging) return;

    let dx = event.clientX - dragStartX;
    let dy = event.clientY - dragStartY;

    if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
        didDrag = true;
    }

    camx = startCamX + dx;
    camy = startCamY + dy;

    drawTreeUpgs(POINT_TREE_UPGS);
})

window.addEventListener("mouseup", (event) => {
    isDragging = false;
    canvas.style.cursor = "default";
});

function openUpgradeInfo(loc, id) {
    const panel = document.getElementById("infoPanel");
    panel.style.display = "flex";

    let lvl = new OmegaNum(player.pointTreeUpgrades[id] || 0);
    document.getElementById("infoPanelTitle").innerText = loc[id].title + ` [${format(lvl)}/${format(loc[id].max)}]`;
    document.getElementById("infoPanelDesc").innerText = loc[id].desc;
    document.getElementById("infoPanelCost").innerText = (loc[id].isMax()) ? "Maxed" : `Cost: ${format(loc[id].getCost())} ${loc[id].curr}`;

    const buyButton = document.getElementById("infoPanelBtn");

    buyButton.onclick = () => {
        buyUpg();
    };
}

function buyUpg() {
    if (selectedupg !== null) {
        let upg = POINT_TREE_UPGS[selectedupg];
        upg.buy();

        openUpgradeInfo(POINT_TREE_UPGS, selectedupg);
        drawTreeUpgs(POINT_TREE_UPGS);
    }
}

function closeUpgradeInfo() {
    const panel = document.getElementById("infoPanel");
    panel.style.display = "none";
    selectedupg = null;
}

function autoUpdate() {
    drawTreeUpgs(POINT_TREE_UPGS);
    requestAnimationFrame(autoUpdate);
}

autoUpdate();

resizeCanvas();
window.addEventListener("resize", resizeCanvas);