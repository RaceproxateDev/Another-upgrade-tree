const CURRENCIES = {
    points: {
        calcMult() {
            let mult = new OmegaNum(0);
            if (TREE_UPGS[1].isMax()) mult = mult.add(TREE_UPGS[1].effect());
            if (TREE_UPGS[2].isMax()) mult = mult.times(TREE_UPGS[2].effect());
            mult = mult.times(TREE_UPGS[3].effect())
            if (TREE_UPGS[4].isMax()) mult = mult.times(TREE_UPGS[4].effect());
            if (TREE_UPGS[5].isMax()) mult = mult.times(TREE_UPGS[5].effect());
            mult = mult.times(CURRENCIES.level.calcLevelPointBoost())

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

            return base.times(scale.pow(player.level))
        },

        calcLevelPointBoost() { return new OmegaNum(1).times(new OmegaNum(1.35).pow(player.level)) },
    },

    XP: {
        calcMult() {
            let mult = new OmegaNum(0);
            if (TREE_UPGS[6].isMax()) mult = mult.add(1)
            if (TREE_UPGS['lvl1'].isMax()) mult = mult.times(2)
            if (TREE_UPGS['lvl2'].isMax()) mult = mult.times(3)

            return mult
        }
    }
}