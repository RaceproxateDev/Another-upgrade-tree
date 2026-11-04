const AUTOMATION = {
    'PointUpgAutobuy': {
        unlocked() { return TREE_UPGS['Au1'].isMax() },

        automate() {
            for (let x in TREE_UPGS) {
                if (TREE_UPGS[x].type === "Points" && player.Automation['PointUpgAutobuy'] === true) {
                    TREE_UPGS[x].buyMax();
                }
            }
        },

        onoff() { player.Automation['PointUpgAutobuy'] = !player.Automation['PointUpgAutobuy'] },
    }
}