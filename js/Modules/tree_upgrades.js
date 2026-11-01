const POINT_TREE_UPGS = {
    1: {
        title: "The Initiation",
        desc: "Start generating points (+1/s)",
        number: "1",
        curr: "Points",
        size: 50,

        x: 600,
        y: 50,

        cost: new OmegaNum(0),
        scale: new OmegaNum(1),
        level: new OmegaNum(0),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "gray",
            border: "white",
            color: "black",
        },

        effect() {
            return new OmegaNum(1);
        },

        unlocked() { return true; },

        getCost() {
            return this.cost.mul(this.scale.pow(player.pointTreeUpgrades[1]));
        },

        buy() {
            if (player.points.gte(this.getCost()) && player.pointTreeUpgrades[1].lt(this.max)) {
                player.points = player.points.sub(this.getCost());
                player.pointTreeUpgrades[1] = player.pointTreeUpgrades[1].add(1);
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.pointTreeUpgrades[1] || 0);

            return lvl.gte(this.max); 
        }
    }
}