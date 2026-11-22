var player = getPlayerData();
var template = getPlayerData();

let gamePaused = false

const settingsInfo = {
    autoSaving: true,
    savingInterval: 10000,

    saveString: "TheUnlocker_PlayerData",
}

function getPlayerData() {
    let s = {
        dialogues_triggered: {},

        points: new OmegaNum(0),
        TreeUpgrades: {},
        Automation: {},

        level: new OmegaNum(0),
        XP: new OmegaNum(0),

        prestige: {
            points: new OmegaNum(0),
            didPrestige: false,
        },

        tree_upgrader: {
            upgrades: new OmegaNum(0),
            didUpgrade: false,

            Milestones: {},
        },

        Energy: {
            energy: new OmegaNum(0),
            total: new OmegaNum(0),
            didEnergy: false,

            Milestones: {},
            Challenges: {},
            inChallenge: "",
        }
    }

    for (let x in DIALOGUES) s.dialogues_triggered[x] = false;
    for (let x in TREE_UPGS) s.TreeUpgrades[x] = new OmegaNum(0)
    for (let x in AUTOMATION) s.Automation[x] = true;
    for (let x in UPG_TREE_MILESTONES) s.tree_upgrader.Milestones[x] = false;
    for (let x in ENERGY_MILESTONES) s.Energy.Milestones[x] = false;
    for (let x in ENERGY_CHALLENGES) s.Energy.Challenges[x] = false;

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
    if (!confirm("Are you sure you want to reset?")) return;

    try {
        player = getPlayerData();
        saveGame();
        location.reload();
    } catch (e) {
        console.error("Reset error:", e);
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

        player = fixSave(s, template)

        saveGame()
        location.reload()
    } catch (e) {
        alert("Invalid save data")
        console.log(e)
    }
}

function update() {
    updateDialogues();

    document.getElementById("pointsDisplayTxt").textContent = `Points: ${format(player.points)} (+${format(CURRENCIES.points.calcMult())}/s)`;

    document.getElementById("levelsDisplayTxt").style.display = (TREE_UPGS[6].isMax()) ? "block" : "none";
    document.getElementById("levelsDisplayTxt").textContent = `Level: ${format(player.level)} (XP: ${format(player.XP)}/${format(CURRENCIES.level.calcMaxLevelXPReq())}) [${format(CURRENCIES.level.calcLevelPointBoost())}x Points]`

    document.getElementById("PrestigeTab").style.display = (TREE_UPGS[8].isMax() || player.prestige.didPrestige === true) ? "block" : "none"
    document.getElementById("prestigeDisplayTxt").style.display = (player.prestige.didPrestige === true) ? 'block' : 'none'
    document.getElementById("prestigeDisplayTxt").textContent = `Prestige Points: ${format(player.prestige.points)} (+${(player.points.gte(1e6) && player.level.gte(6)) ? format(CURRENCIES.prestigePoints.calcGain()) : "0.00"})`
    
    document.getElementById("PrestigePointGainTxt").textContent = (player.points.gte(1e6) && player.level.gte(6)) ? `You will gain +${format(CURRENCIES.prestigePoints.calcGain())} Prestige Points on reset` : "You need 1,000,000 Points and level 6 atleast";

    document.getElementById("AutobuyPointUpgsBtn").style.display = (AUTOMATION['PointUpgAutobuy'].unlocked()) ? 'block' : 'none'
    document.getElementById("AutobuyPointUpgsBtn").innerHTML = (player.Automation['PointUpgAutobuy'] === true) ? 'Autobuy Point Upgrades: ON' : 'Autobuy Point Upgrades: OFF'
    document.getElementById("AutobuyLevelUpgsBtn").style.display = (AUTOMATION['LevelUpgsAutobuy'].unlocked()) ? 'block' : 'none'
    document.getElementById("AutobuyLevelUpgsBtn").innerHTML = (player.Automation['LevelUpgsAutobuy'] === true) ? 'Autobuy Level Upgrades: ON' : 'Autobuy Level Upgrades: OFF'
    document.getElementById("AutobuyPrestigeUpgsBtn").style.display = (AUTOMATION['PrestigeUpgsAutobuy'].unlocked()) ? 'block' : 'none'
    document.getElementById("AutobuyPrestigeUpgsBtn").innerHTML = (player.Automation['PrestigeUpgsAutobuy'] === true) ? 'Autobuy Prestige upgrades: ON' : 'Autobuy Prestige upgrades: OFF'

    document.getElementById("PointSoftcapTxt").style.display = (player.points.gte(1e9)) ? 'block' : 'none'
    document.getElementById("PointSoftcapTxt").innerHTML = `[At 1e9 Points] Points: ^${format(SOFTCAPS['Points'].effect())} gain`
    document.getElementById("PrestigePointSoftcapTxt").style.display = (player.prestige.points.gte(1000)) ? 'block' : 'none'
    document.getElementById("PrestigePointSoftcapTxt").innerHTML = `[At 1,000 Prestige Points] Prestige Points: ^${format(SOFTCAPS['Prestige'].effect())} gain`
    document.getElementById("LevelSoftcapTxt").style.display = (player.level.gte(25)) ? 'block' : 'none'
    document.getElementById("LevelSoftcapTxt").innerHTML = `[At Level 25] Level: ^${format(SOFTCAPS['Levels'].effect())} req.`

    document.getElementById("UpgradeTreeTab").style.display = (TREE_UPGS['lvl4'].isMax() || player.tree_upgrader.didUpgrade === true) ? 'block' : 'none'
    document.getElementById("UpgradeTreeReqTxt").innerHTML = `You need level ${format(CURRENCIES.upgrades_tree.calcReq())}`
    document.getElementById("UpgradeTreeDisplayTxt").innerHTML = `Upgrade Milestones [${format(player.tree_upgrader.upgrades)} Upgrades]`

    document.getElementById("EnergyResetTab").style.display = (UPG_TREE_MILESTONES[6].isCompleted() || player.Energy.didEnergy === true) ? 'block' : 'none'
    document.getElementById("EnergyGainTxt").innerHTML = !(player.prestige.points.gte(1e10) && player.level.gte(50)) ? 'You need atleast 1e10 Prestige Points and level 50' : `You will gain +${format(CURRENCIES.energy.calcGain())} Energy on reset`
    document.getElementById("energyDisplayTxt").style.display = (player.Energy.didEnergy === true) ? 'block' : 'none'
    document.getElementById("energyDisplayTxt").innerHTML = `Energy: ${format(player.Energy.energy)} (+${format(CURRENCIES.energy.calcGain())})`
    document.getElementById("totalEnergyDisplayTxt").innerHTML = `Energy Milestones [${format(player.Energy.total)} Total Energy]`
    document.getElementById("EnergyChallengesContainer").style.display = (ENERGY_MILESTONES[2].isCompleted()) ? 'block' : 'none'

    document.getElementById("teleportcol").style.display = (TREE_UPGS['ENQ1'].isMax()) ? 'block' : 'none'

    if (gamePaused === true) return;

    player.points = player.points.add(CURRENCIES.points.calcMult().mul(0.1));
    player.XP = player.XP.add(CURRENCIES.XP.calcMult().mul(0.1))
    player.prestige.points = player.prestige.points.add(CURRENCIES.prestigePoints.calcPassiveGain().mul(0.1))

    if (player.XP.gte(CURRENCIES.level.calcMaxLevelXPReq())) {
        player.XP = new OmegaNum(0)
        player.level = player.level.add(CURRENCIES.level.calcBulk())
    }

    for (let x in AUTOMATION) {
        AUTOMATION[x].automate();
    }

    completeMilestones(UPG_TREE_MILESTONES);
    completeMilestones(ENERGY_MILESTONES);

    updateChallenges(ENERGY_CHALLENGES);
}

window.addEventListener("load", () => {
    loadGame();
    showContent('');
});

window.addEventListener("beforeunload", () => {
    saveGame();
});

setInterval(autoSave, settingsInfo.savingInterval);
setInterval(update, 100);