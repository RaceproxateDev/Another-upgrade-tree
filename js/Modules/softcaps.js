const SOFTCAPS = {
    'Points': {
        effect() {
            let baseExp = new OmegaNum(1)
            if (player.points.gte(1e9)) baseExp = baseExp.sub(0.2)
            
            return baseExp
        }
    },
    'Prestige': {
        effect() {
            let baseExp = new OmegaNum(1)
            if (player.points.gte(1000)) baseExp = baseExp.sub(0.05)
            
            return baseExp
        }
    },
}