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

        branches: [2],

        effect() {
            return new OmegaNum(1);
        },

        unlocked() { return true; },

        getCost() {
            return this.cost.mul(this.scale.pow(player.pointTreeUpgrades[1]));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.pointTreeUpgrades[1] || 0);

            if (player.points.gte(cost) && level.lt(this.max)) {
                player.points = player.points.sub(cost);
                player.pointTreeUpgrades[1] = level.add(1);
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.pointTreeUpgrades[1] || 0);

            return lvl.gte(this.max); 
        }
    },

    2: {
        title: "Classic Boost",
        desc: "Double your point gain",
        number: "2",
        curr: "Points",
        size: 50,

        x: 600,
        y: 200,

        cost: new OmegaNum(10),
        scale: new OmegaNum(1),
        level: new OmegaNum(0),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "gray",
            border: "white",
            color: "black",
        },

        branches: [3],

        effect() {
            return new OmegaNum(2);
        },

        unlocked() { return POINT_TREE_UPGS[1].isMax(); },

        getCost() {
            return this.cost.mul(this.scale.pow(player.pointTreeUpgrades[2]));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.pointTreeUpgrades[2] || 0);

            if (player.points.gte(cost) && level.lt(this.max)) {
                player.points = player.points.sub(cost);
                player.pointTreeUpgrades[2] = level.add(1);
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.pointTreeUpgrades[2] || 0);

            return lvl.gte(this.max); 
        }
    },

    3: {
        title: "First buyable",
        desc: "Increase your point gain by +100%",
        number: "3",
        curr: "Points",
        size: 50,

        x: 500,
        y: 280,

        cost: new OmegaNum(50),
        scale: new OmegaNum(1.5),
        level: new OmegaNum(0),
        max: new OmegaNum(100),

        style: {
            backgroundColor: "gray",
            border: "white",
            color: "black",
        },

        branches: [],

        effect() {
            return new OmegaNum(player.pointTreeUpgrades[3]).add(1);
        },

        unlocked() { return POINT_TREE_UPGS[2].isMax(); },

        getCost() {
            return this.cost.mul(this.scale.pow(player.pointTreeUpgrades[3]));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.pointTreeUpgrades[3] || 0);

            if (player.points.gte(cost) && level.lt(this.max)) {
                player.points = player.points.sub(cost);
                player.pointTreeUpgrades[3] = level.add(1);
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.pointTreeUpgrades[3] || 0);

            return lvl.gte(this.max); 
        }
    }
}