const AUTOMATION = {
    'PointUpgAutobuy': {
        unlocked() { return TREE_UPGS['Au1'].isMax() },

        automate() {
            for (let x in TREE_UPGS) {
                if ((TREE_UPGS[x].type === "Points" || TREE_UPGS[x].type === "Points[P]") && this.unlocked() && player.Automation['PointUpgAutobuy'] === true) {
                    if (!TREE_UPGS[x].unlocked()) continue;
                    TREE_UPGS[x].buyMax();
                }
            }
        },

        onoff() { player.Automation['PointUpgAutobuy'] = !player.Automation['PointUpgAutobuy'] },
    },

    'LevelUpgsAutobuy': {
        unlocked() { return TREE_UPGS['EN3'].isMax() },

        automate() {
            for (let x in TREE_UPGS) {
                if ((TREE_UPGS[x].type === "Level" || TREE_UPGS[x].type === "Level[P]") && this.unlocked() && player.Automation['LevelUpgsAutobuy'] === true) {
                    if (!TREE_UPGS[x].unlocked()) continue;
                    TREE_UPGS[x].buyMax();
                }
            }
        },

        onoff() { player.Automation['LevelUpgsAutobuy'] = !player.Automation['LevelUpgsAutobuy'] },
    },

    'PrestigeUpgsAutobuy': {
        unlocked() { return TREE_UPGS['EN6'].isMax() },

        automate() {
            for (let x in TREE_UPGS) {
                if ((TREE_UPGS[x].type === "Prestige" || TREE_UPGS[x].type === "Prestige[P]") && this.unlocked() && player.Automation['PrestigeUpgsAutobuy'] === true) {
                    if (!TREE_UPGS[x].unlocked()) return;
                    TREE_UPGS[x].buyMax();
                }
            }
        },

        onoff() { player.Automation['PrestigeUpgsAutobuy'] = !player.Automation['PrestigeUpgsAutobuy'] },
    }
}