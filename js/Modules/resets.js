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
    },

    upgrade: {
        reset(force) {
            if (force || player.level.gte(CURRENCIES.upgrades_tree.calcReq())) {
                if (!force) {
                    player.tree_upgrader.upgrades = player.tree_upgrader.upgrades.add(CURRENCIES.upgrades_tree.calcBulk())
                    if (player.tree_upgrader.didUpgrade === false) player.tree_upgrader.didUpgrade = true
                }

                player.prestige.points = new OmegaNum(0)
                
                for (let x in TREE_UPGS) {
                    if (TREE_UPGS[x].type === "Prestige" || TREE_UPGS[x].type === "Automation") {
                        player.TreeUpgrades[x] = new OmegaNum(0)
                    }
                }

                RESETS.prestige.reset(true);
            }
        }
    }
}