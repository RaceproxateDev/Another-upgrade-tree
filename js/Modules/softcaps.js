const SOFTCAPS = {
    'Points': {
        effect() {
            let p = new OmegaNum(0.05)
            let r = new OmegaNum(1).div(player.points.log10().pow(p)).max(0.1)

            if (player.points.gte(1e9)) return r;
            return new OmegaNum(1)
        }
    },

    'Levels': {
        effect() {
            let p = new OmegaNum(0.05)

            if (UPG_TREE_MILESTONES[2].isCompleted()) p = p.sub(0.01);
            if (UPG_TREE_MILESTONES[5].isCompleted()) p = p.sub(0.02);

            let r = new OmegaNum(1).times(player.level.pow(p))

            if (player.level.gte(25)) return r;
            return new OmegaNum(1)
        }
    },

    'Prestige': {
        effect() {
            let p = new OmegaNum(0.05)
            
            if (ENERGY_CHALLENGES[1].isCompleted()) p = p.sub(0.01)
            if (TREE_UPGS['EN11'].isMax()) p = p.sub(0.01)

            let r = new OmegaNum(1).div(player.prestige.points.log10().pow(p)).max(0.1)

            if (player.prestige.points.gte(1000)) return r;
            return new OmegaNum(1)
        }
    },
}