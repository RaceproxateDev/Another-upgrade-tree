const RESETS = {
    prestige: {
        keepUpgs() {
            let keep = []
            if (TREE_UPGS['EN4'].isMax()) keep.push('Points')

            return keep;
        },

        reset(force, nokeep = false) {
            if (force || (player.points.gte(1e6) && player.level.gte(6))) {
                if (!force) {
                    player.prestige.points = player.prestige.points.add(CURRENCIES.prestigePoints.calcGain())

                    if (player.prestige.didPrestige === false) player.prestige.didPrestige = true;
                }

                player.points = new OmegaNum(0)
                player.level = new OmegaNum(0)
                player.XP = new OmegaNum(0)
                
                for (let x in TREE_UPGS) {
                    if (["Points", "Level"].includes(TREE_UPGS[x].type) && (nokeep || !this.keepUpgs().includes(TREE_UPGS[x].type))) {
                        player.TreeUpgrades[x] = new OmegaNum(0)
                    }
                }
            }
        }
    },

    upgrade: {
        keepUpgs() {
            let keep = []
            

            return keep
        },

        reset(force, nokeep = false) {
            if (force || player.level.gte(CURRENCIES.upgrades_tree.calcReq())) {
                if (!force) {
                    player.tree_upgrader.upgrades = player.tree_upgrader.upgrades.add(CURRENCIES.upgrades_tree.calcBulk())
                    if (player.tree_upgrader.didUpgrade === false) player.tree_upgrader.didUpgrade = true
                }

                player.prestige.points = new OmegaNum(0)
                
                for (let x in TREE_UPGS) {
                    if (["Prestige", "Automation"].includes(TREE_UPGS[x].type) && (nokeep || !this.keepUpgs().includes(TREE_UPGS[x].type))) {
                        player.TreeUpgrades[x] = new OmegaNum(0)
                    }
                }

                RESETS.prestige.reset(true, true);
            }
        }
    },

    energy: {
        keepMilestones() { return [] },
        keepUpgs() {
            let k = [];
            if (TREE_UPGS['EN7'].isMax()) k.push("Automation")
            
            return k;
        },

        reset(force, nokeep = false) {
            if (force || (player.prestige.points.gte(1e10) && player.level.gte(50))) {
                if (!force) {
                    player.Energy.energy = player.Energy.energy.add(CURRENCIES.energy.calcGain())
                    player.Energy.total = player.Energy.total.add(CURRENCIES.energy.calcGain())
                    if (player.Energy.didEnergy === false) player.Energy.didEnergy = true;
                }

                player.tree_upgrader.upgrades = new OmegaNum(0)
                for (let x in UPG_TREE_MILESTONES) {
                    if (!this.keepMilestones().includes(player.tree_upgrader.Milestones[x]) || nokeep) player.tree_upgrader.Milestones[x] = false;
                }

                for (let x in TREE_UPGS) {
                    if (["Prestige", "Automation"].includes(TREE_UPGS[x].type) && (nokeep || !this.keepUpgs().includes(TREE_UPGS[x].type))) {
                        player.TreeUpgrades[x] = new OmegaNum(0)
                    }
                }

                RESETS.prestige.reset(true, true);
            }
        }
    }
}