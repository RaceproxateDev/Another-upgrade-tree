const AUTOMATION = {
    'PointUpgAutobuy': {
        unlocked() { return TREE_UPGS['Au1'].isMax() },

        automate() {
            for (let x in TREE_UPGS) {
                if (TREE_UPGS[x].type === "Points" && this.unlocked() && player.Automation['PointUpgAutobuy'] === true) {
                    if (!TREE_UPGS[x].unlocked()) continue;
                    TREE_UPGS[x].buyMax();
                }
            }
        },

        onoff() { player.Automation['PointUpgAutobuy'] = !player.Automation['PointUpgAutobuy'] },
    }
}