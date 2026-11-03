const RESETS = {
    prestige: {
        reset(force) {
            if (force || (player.points.gte(1e6) && player.level.gte(6))) {
                if (!force) {
                    player.prestige.points = player.prestige.points.add(CURRENCIES.prestigePoints.calcGain())

                    if (player.prestige.didPrestige === false) player.prestige.didPrestige = true;
                }

                player.points = new OmegaNum(0)
                player.level = new OmegaNum(0)
                player.XP = new OmegaNum(0)
                
                for (let x in TREE_UPGS) {
                    if (TREE_UPGS[x].type === "Points" || TREE_UPGS[x].type === "Level") {
                        player.TreeUpgrades[x] = new OmegaNum(0)
                    }
                }
            }
        }
    }
}