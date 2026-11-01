const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let selectedupg = null;

function drawTreeUpgs(location) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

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

    let c = getClickedUpgrade(POINT_TREE_UPGS, mouseX, mouseY);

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
    hupg = getClickedUpgrade(POINT_TREE_UPGS, mouseX, mouseY);

    if (hupg !== prevHupg) {
        drawTreeUpgs(POINT_TREE_UPGS);
    }
});

function openUpgradeInfo(loc, id) {
    const panel = document.getElementById("infoPanel");
    panel.style.display = "flex";

    let lvl = new OmegaNum(player.pointTreeUpgrades[id] || 0);
    document.getElementById("infoPanelTitle").innerText = loc[id].title + ` [${format(lvl)}/${format(loc[id].max)}]`;
    document.getElementById("infoPanelDesc").innerText = loc[id].desc;
    document.getElementById("infoPanelCost").innerText = `Cost: ${format(loc[id].getCost())} ${loc[id].curr}`;

    const buyButton = document.getElementById("infoPanelBtn");

    buyButton.onclick = () => {
        loc[id].buy();

        openUpgradeInfo(loc, id);
        drawTreeUpgs(loc);
    }
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);