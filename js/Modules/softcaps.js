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
            let r = new OmegaNum(1).times(player.level.pow(p))

            if (player.level.gte(25)) return r;
            return new OmegaNum(1)
        }
    },

    'Prestige': {
        effect() {
            let p = new OmegaNum(0.05)
            let r = new OmegaNum(1).div(player.prestige.points.log10().pow(p)).max(0.1)

            if (player.prestige.points.gte(1000)) return r;
            return new OmegaNum(1)
        }
    },
}