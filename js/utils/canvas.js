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

let cz = 1;
const min_zoom = 0.6;
const max_zoom = 2.5;

function drawTreeUpgs(location) {
    ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
    ctx.clearRect(0, 0, canvas.width / devicePixelRatio, canvas.height / devicePixelRatio);

    ctx.save();
    ctx.translate(camx, camy);
    ctx.scale(cz,cz);

    drawBranches(location);

    for (let x in location) {
        let upg = location[x];

        if (!upg.unlocked()) continue;

        let isHovered = (hupg === x);
        let currsize = isHovered ? upg.size * 0.95 : upg.size;

        let canAfford = !upg.isMax() && upg.getCurr().gte(upg.getCost());

        if (canAfford) {
            ctx.shadowColor = "lime";
            ctx.shadowBlur = 20;
            ctx.fillStyle = "lime";
            ctx.fillRect(upg.x - currsize / 2, upg.y - currsize / 2, currsize, currsize);
            ctx.shadowBlur = 0;
        }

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
    ctx.lineWidth = 5;

    for (let x in location) {
        let upg = location[x];

        if (!upg.unlocked()) continue;

        for (let b of (upg.branches || [])) {
            let t = location[b];

            if (!t || !t.unlocked()) continue;

            ctx.strokeStyle = upg.style.branchcolor || "white";

            ctx.beginPath()
            ctx.moveTo(upg.x, upg.y)
            ctx.lineTo(t.x, t.y)
            ctx.stroke()
        }
    }
}

function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    canvas.style.width = `${window.innerWidth}px`
    canvas.style.height = `${window.innerHeight}px`

    drawTreeUpgs(TREE_UPGS);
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

canvas.addEventListener("contextmenu", (event) => {
    event.preventDefault();

    const rect = canvas.getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    let c = getClickedUpgrade(TREE_UPGS, (mouseX - camx) / cz, (mouseY - camy) / cz);

    if (c !== null) {
        TREE_UPGS[c].buyMax();
        drawTreeUpgs(TREE_UPGS);

        if (selectedupg === c) {
            openUpgradeInfo(TREE_UPGS, selectedupg);
        }
    }
})

canvas.addEventListener("click", (event) => {
    if (gamePaused === true) return;

    const rect = canvas.getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    let c = getClickedUpgrade(TREE_UPGS, (mouseX - camx) / cz, (mouseY - camy) / cz);

    if (didDrag) {
        didDrag = false;
        return;
    }

    if (c !== null) {
        clickUpg(TREE_UPGS, c);
    }
});

let hupg = null;

canvas.addEventListener("pointermove", (event) => {
    if (gamePaused === true) return;

    const rect = canvas.getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    let prevHupg = hupg;
    
    hupg = getClickedUpgrade(TREE_UPGS, (mouseX - camx) / cz, (mouseY - camy) / cz);

    if (hupg !== prevHupg) {
        drawTreeUpgs(TREE_UPGS);
    }
});

canvas.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "touch") return;
    if (event.button !== 0) return;
    
    isDragging = true;
    didDrag = false;

    dragStartX = event.clientX;
    dragStartY = event.clientY;

    startCamX = camx;
    startCamY = camy;

    canvas.setPointerCapture(event.pointerId);
});

canvas.addEventListener("wheel", (event)=>{
    event.preventDefault();

    const r = canvas.getBoundingClientRect();
    const mx = (event.clientX - r.left);
    const my = (event.clientY - r.top);

    const oz = cz;
    const f = event.deltaY < 0 ? 1.1 : 1 / 1.1;

    cz = Math.max(min_zoom, Math.min(max_zoom, cz * f));
    
    const zf = cz / oz;

    camx = mx - (mx - camx) * zf;
    camy = my - (my - camy) * zf;

    drawTreeUpgs(TREE_UPGS);
}, {passive: false});

let ld = 0;
let lx = 0, ly = 0;

let ts = false;
let tsx = 0, tsy = 0;
let tm = false;

canvas.addEventListener("touchstart", (e)=> {
    if (e.touches.length===1) {
        tsx = e.touches[0].clientX;
        tsy = e.touches[0].clientY;
        tm = false;
    }
    else if (e.touches.length===2){
        const a = e.touches[0];
        const b = e.touches[1];

        ld = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
        lx = (a.clientX + b.clientX) / 2;
        ly = (a.clientY + b.clientY) / 2;
    }
}, { passive: true });

canvas.addEventListener("touchmove", (e)=> {
    if (e.touches.length === 1) {
        const to = e.touches[0];

        if (Math.abs(to.clientX - tsx) > 10 || Math.abs(to.clientY - tsy) > 10) {
            tm = true;
        }
    }
    if (e.touches.length !== 2) return;

    e.preventDefault();

    const a = e.touches[0], b = e.touches[1], r = canvas.getBoundingClientRect();
    const d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);

    const mx = (a.clientX + b.clientX) / 2 - r.left;
    const my = (a.clientY + b.clientY) / 2 - r.top;

    const oz = cz;

    cz = Math.max(min_zoom, Math.min(max_zoom, cz * d / ld));
    const zof = cz / oz;

    camx = mx - (lx - r.left - camx) * zof;
    camy = my - (ly - r.top - camy) * zof;

    ld = d;
    lx = mx + r.left;
    ly = my + r.top;

    drawTreeUpgs(TREE_UPGS);
}, { passive: false });

canvas.addEventListener("touchend", (e)=>{
    if (e.touches.length === 2) {
        const a = e.touches[0], b = e.touches[1];

        ld = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
        lx = (a.clientX + b.clientX) / 2;
        ly = (a.clientY + b.clientY) / 2;
    } else if (e.touches.length === 0) {
        ld = 0;

        if (!tm && e.changedTouches.length === 1) {
            const t = e.changedTouches[0];
            const r = canvas.getBoundingClientRect();

            const mx = (t.clientX - r.left - camx) / cz;
            const my = (t.clientY - r.top - camy) / cz;

            const u = getClickedUpgrade(TREE_UPGS, mx, my);
            if (u !== null) clickUpg(TREE_UPGS, u);
        }
    }
})

window.addEventListener("pointermove", (event) => {
    if (!isDragging || gamePaused === true) return;

    let dx = event.clientX - dragStartX;
    let dy = event.clientY - dragStartY;

    if (Math.abs(dx) > 1 || Math.abs(dy) > 1) {
        didDrag = true;
        canvas.style.cursor = "grabbing";
    }

    camx = startCamX + dx;
    camy = startCamY + dy;

    drawTreeUpgs(TREE_UPGS);
})

window.addEventListener("pointerup", (event) => {
    isDragging = false;
    canvas.style.cursor = "default";
});

function teleportCoordinates(x, y) {
    camx = x;
    camy = y;

    drawTreeUpgs(TREE_UPGS);
}

function openUpgradeInfo(loc, id) {
    const panel = document.getElementById("infoPanel");
    panel.style.display = "flex";

    let lvl = new OmegaNum(player.TreeUpgrades[id] || 0);
    document.getElementById("infoPanelTitle").innerText = loc[id].title + ` [${format(lvl)}/${format(loc[id].max)}]`;
    document.getElementById("infoPanelDesc").innerHTML = loc[id].desc();
    document.getElementById("infoPanelCost").innerText = (loc[id].isMax()) ? "Maxed" : `Cost: ${format(loc[id].getCost())} ${loc[id].curr}`;

    const buyButton = document.getElementById("infoPanelBtn");

    buyButton.onclick = () => {
        buyUpg();
    };
}

function buyUpg() {
    if (selectedupg !== null) {
        let upg = TREE_UPGS[selectedupg];
        upg.buy();

        openUpgradeInfo(TREE_UPGS, selectedupg);
        drawTreeUpgs(TREE_UPGS);
    }
}

function closeUpgradeInfo() {
    const panel = document.getElementById("infoPanel");
    panel.style.display = "none";
    selectedupg = null;
}

function autoUpdate() {
    drawTreeUpgs(TREE_UPGS);

    if (selectedupg !== null) {
        openUpgradeInfo(TREE_UPGS, selectedupg);
    }

    requestAnimationFrame(autoUpdate);
}

autoUpdate();

resizeCanvas();
window.addEventListener("resize", resizeCanvas);