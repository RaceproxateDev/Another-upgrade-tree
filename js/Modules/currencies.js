const CURRENCIES = {
    points: {
        calcMult() {
            let mult = new OmegaNum(0);
            if (TREE_UPGS[1].isMax()) mult = mult.add(TREE_UPGS[1].effect());
            if (TREE_UPGS[2].isMax()) mult = mult.times(TREE_UPGS[2].effect());
            if (player.TreeUpgrades[3].gt(0)) mult = mult.times(TREE_UPGS[3].effect())
            if (TREE_UPGS[4].isMax()) mult = mult.times(TREE_UPGS[4].effect());
            if (TREE_UPGS[5].isMax()) mult = mult.times(TREE_UPGS[5].effect());
            if (player.level.gt(0)) mult = mult.times(CURRENCIES.level.calcLevelPointBoost())
            if (TREE_UPGS['lvl3'].isMax()) mult = mult.times(TREE_UPGS['lvl3'].effect())
            if (TREE_UPGS['P1'].isMax()) mult = mult.times(TREE_UPGS['P1'].effect())
            if (player.TreeUpgrades['P3'].gt(0)) mult = mult.times(TREE_UPGS['P3'].effect())
            if (TREE_UPGS['P5'].isMax()) mult = mult.times(TREE_UPGS['P5'].effect())
            if (TREE_UPGS[9].isMax()) mult = mult.pow(TREE_UPGS[9].effect())
            if (UPG_TREE_MILESTONES[1].isCompleted()) mult = mult.times(5)
            if (UPG_TREE_MILESTONES[5].isCompleted()) mult = mult.times(3)
            if (ENERGY_MILESTONES[1].isCompleted()) mult = mult.times(10)
            if (TREE_UPGS['EN1'].isMax()) mult = mult.pow(TREE_UPGS['EN1'].effect())
            if (TREE_UPGS['EN5'].isMax()) mult = mult.pow(TREE_UPGS['EN5'].effect())
            if (ENERGY_CHALLENGES[1].inChallenge()) mult = mult.pow(0.6)
            if (ENERGY_CHALLENGES[2].isCompleted()) mult = mult.times(10)
            if (ENERGY_CHALLENGES[2].inChallenge()) mult = mult.pow(0.9)
            
            mult = mult.pow(SOFTCAPS['Points'].effect())

            return mult;
        }
    },

    level: {
        calcBulk() {
            let bulk = new OmegaNum(1)

            return bulk;
        },

        calcMaxLevelXPReq() {
            let base = new OmegaNum(10)
            let scale = new OmegaNum(2)

            scale = scale.pow(SOFTCAPS['Levels'].effect())

            return base.times(scale.pow(player.level))
        },

        calcLevelPointBoost() { return new OmegaNum(1).times(new OmegaNum(1.35).pow(player.level)) },
    },

    XP: {
        calcMult() {
            let mult = new OmegaNum(0);
            if (TREE_UPGS[6].isMax()) mult = mult.add(1)
            if (TREE_UPGS['lvl1'].isMax()) mult = mult.times(TREE_UPGS['lvl1'].effect())
            if (TREE_UPGS['lvl2'].isMax()) mult = mult.times(TREE_UPGS['lvl2'].effect())
            if (TREE_UPGS[7].isMax()) mult = mult.times(TREE_UPGS[7].effect())
            if (TREE_UPGS['P2'].isMax()) mult = mult.times(TREE_UPGS['P2'].effect())
            if (TREE_UPGS['P7'].isMax()) mult = mult.times(TREE_UPGS['P7'].effect())
            if (TREE_UPGS[10].isMax()) mult = mult.times(TREE_UPGS[10].effect())
            if (TREE_UPGS['P10'].isMax()) mult = mult.times(TREE_UPGS['P10'].effect())
            if (player.level.gte(20) && TREE_UPGS['P10'].isMax()) mult = mult.times(2.5)
            if (UPG_TREE_MILESTONES[1].isCompleted()) mult = mult.pow(1.5)
            if (UPG_TREE_MILESTONES[2].isCompleted()) mult = mult.times(10)
            if (UPG_TREE_MILESTONES[3].isCompleted()) mult = mult.times(UPG_TREE_MILESTONES[3].effect())
            mult = mult.times(TREE_UPGS['PB1'].effect())
            if (UPG_TREE_MILESTONES[4].isCompleted()) mult = mult.times(25)
            if (ENERGY_MILESTONES[1].isCompleted()) mult = mult.times(8)
            if (TREE_UPGS['EN2'].isMax()) mult = mult.times(TREE_UPGS['EN2'].effect())
            if (ENERGY_CHALLENGES[1].inChallenge()) mult = mult.pow(0.8)

            return mult
        }
    },

    prestigePoints: {
        calcMult() {
            let mult = new OmegaNum(1)
            mult = mult.pow(SOFTCAPS['Prestige'].effect())
            if (TREE_UPGS['P8'].isMax()) mult = mult.times(TREE_UPGS['P8'].effect())
            if (TREE_UPGS[11].isMax()) mult = mult.times(TREE_UPGS[11].effect())
            if (UPG_TREE_MILESTONES[2].isCompleted()) mult = mult.times(2)
            if (ENERGY_MILESTONES[1].isCompleted()) mult = mult.times(3)
            if (ENERGY_CHALLENGES[2].inChallenge()) mult = mult.div(1000).sqrt()
            if (ENERGY_CHALLENGES[2].isCompleted()) mult = mult.pow(1.1)
            if (ENERGY_MILESTONES[3].isCompleted()) mult = mult.times(ENERGY_MILESTONES[3].effect())

            return mult;
        },

        calcGain() {
            let exp1 = new OmegaNum(0.8)
            let exp2 = new OmegaNum(0.85)

            return player.points.div(1e6).pow(exp1).add(player.level.div(6).pow(exp2)).times(this.calcMult())
        },

        calcPassiveGain() {
            let p = new OmegaNum(0)
            if (TREE_UPGS['EN9'].isMax()) p = p.add(0.01)

            return this.calcGain().times(p)
        },
    },

    upgrades_tree: {
        calcReq() {
            let scale = new OmegaNum(5)
            let b = new OmegaNum(25)

            return b.add(scale.times(player.tree_upgrader.upgrades))
        },

        calcBulk() {
            let b = new OmegaNum(1)

            return b;
        }
    },

    energy: {
        calcMult() {
            let mult = new OmegaNum(1)
            if (ENERGY_MILESTONES[2].isCompleted()) mult = mult.times(1.35)
            if (TREE_UPGS['EN10'].isMax()) mult = mult.times(TREE_UPGS['EN10'].effect())
            if (TREE_UPGS['EN12'].isMax()) mult = mult.times(TREE_UPGS['EN12'].effect())

            return mult
        },

        calcGain() {
            let exp1 = new OmegaNum(0.3)
            let exp2 = new OmegaNum(1.15)

            return (player.prestige.points.div(1e10).pow(exp1).times(player.level.div(50).pow(exp2))).times(this.calcMult())
        }
    }
}