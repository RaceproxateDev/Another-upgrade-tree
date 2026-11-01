var player = getPlayerData();
var template = getPlayerData();

const settingsInfo = {
    autoSaving: true,
    savingInterval: 10000,

    saveString: "TheUnlocker_PlayerData",
}

function getPlayerData() {
    let s = {
        stage: 0,

        points: new OmegaNum(0),
        pointTreeUpgrades: [],
    }
    for (let x in POINT_TREE_UPGS) s.pointTreeUpgrades[x] = new OmegaNum(0);

    return s;
}

function saveGame() {
    localStorage.setItem(settingsInfo.saveString, btoa(unescape(encodeURIComponent(JSON.stringify(player)))));
}

function fixSave(data, Template) {
    let u = {}

    for (let k in Template) {
        if (data[k] === undefined || data[k] === null) {
            if (Template[k] instanceof OmegaNum) {
                u[k] = new OmegaNum(Template[k]);
            }

            else if (typeof Template[k] === "object") {
                u[k] = (Array.isArray(Template[k])) ? (Template[k].map((item) => item instanceof OmegaNum ? new OmegaNum(item) : item)) : fixSave({}, Template[k])
            }

            else {
                u[k] = Template[k];
            }
        } else {
            if (typeof data[k] === 'string' && Template[k] instanceof OmegaNum) {
                let parsed = new OmegaNum(data[k]);

                if (parsed.isNaN()) {
                    u[k] = data[k];
                } else {
                    u[k] = parsed;
                }
            }

            else if (typeof data[k] === "object") {
                if (Array.isArray(data[k])) {
                    u[k] = data[k].map((item, index) => {
                        if (data[k][index] === 'string') {
                            let parsed = new OmegaNum(data[k][index]);

                            if (!parsed.isNaN()) {
                                return parsed;
                            }
                        }

                        return item;
                    });
                }

                else {
                    u[k] = fixSave(data[k], Template[k]);
                }
            }

            else {
                u[k] = data[k];
            }
        }
    }

    return u;
}

function loadGame() {
    let data = localStorage.getItem(settingsInfo.saveString);

    if (data) {
        let parsedData = JSON.parse(decodeURIComponent(escape(atob(data))));

        player = fixSave(parsedData, template);
    }
}

function autoSave() {
    if (settingsInfo.autoSaving) {
        saveGame();
    }
}

function resetGame() {
    if (confirm("Are you sure you want to reset?")) {
        player = getPlayerData();
        saveGame();
        location.reload();
    }
}

function exportData() {
    try {
        const d = localStorage.getItem(settingsInfo.saveString)

        if (!d) { alert("No save data has been found!"); return }

        navigator.clipboard.writeText(d).then(() => {
            alert("Exported to clipboard!")
        })
    }
    catch (e) {
        alert("Invalid Export" + e)
    }
}

function importData() {
    let inp = prompt("Paste your save here:");
    if (!inp) return;

    try {
        let s = JSON.parse(decodeURIComponent(escape(atob(inp))))

        fixSave(s, template)

        player = s;

        saveGame()
        location.reload()
    } catch (e) {
        alert("Invalid save data")
        console.log(e)
    }
}

function update() {
    setInterval(autoSave, settingsInfo.savingInterval);
}

window.addEventListener("load", () => {
    loadGame();
});

window.addEventListener("beforeunload", () => {
    saveGame();
});

setInterval(autoSave, settingsInfo.savingInterval);