const TREE_UPGS = {
    1: {
        title: "The Initiation",
        desc() { return "Start generating points (+1.00/s)" },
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
            branchcolor: "white",
        },

        branches: [2],

        effect() {
            return new OmegaNum(1);
        },

        unlocked() { return true; },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades[1]));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades[1] || 0);

            if (player.points.gte(cost) && level.lt(this.max)) {
                player.points = player.points.sub(cost);
                player.TreeUpgrades[1] = level.add(1);
            }
        },

        buyMax() {
            while (player.points.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades[1] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades[1] || 0);

            return lvl.gte(this.max); 
        }
    },

    2: {
        title: "Classic Boost",
        desc() { return "Double your point gain" },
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
            branchcolor: "white",
        },

        branches: [3, 4, 5],

        effect() {
            return new OmegaNum(2);
        },

        unlocked() { return TREE_UPGS[1].isMax(); },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades[2]));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades[2] || 0);

            if (player.points.gte(cost) && level.lt(this.max)) {
                player.points = player.points.sub(cost);
                player.TreeUpgrades[2] = level.add(1);
            }
        },

        buyMax() {
            while (player.points.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades[2] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades[2] || 0);

            return lvl.gte(this.max); 
        }
    },

    3: {
        title: "First buyable",
        desc() { return "Increase your point gain by +100%" },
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
            branchcolor: "white",
        },

        branches: [],

        effect() {
            return new OmegaNum(player.TreeUpgrades[3]).add(1);
        },

        unlocked() { return TREE_UPGS[2].isMax(); },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades[3]));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades[3] || 0);

            if (player.points.gte(cost) && level.lt(this.max)) {
                player.points = player.points.sub(cost);
                player.TreeUpgrades[3] = level.add(1);
            }
        },

        buyMax() {
            while (player.points.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades[3] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades[3] || 0);

            return lvl.gte(this.max); 
        }
    },

    4: {
        title: "Super Boost",
        desc() { return "Triple your point gain" },
        number: "4",
        curr: "Points",
        size: 50,

        x: 600,
        y: 350,

        cost: new OmegaNum(200),
        scale: new OmegaNum(1),
        level: new OmegaNum(0),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "gray",
            border: "white",
            color: "black",
            branchcolor: "white",
        },

        branches: [6],

        effect() {
            return new OmegaNum(3);
        },

        unlocked() { return TREE_UPGS[2].isMax(); },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades[4]));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades[4] || 0);

            if (player.points.gte(cost) && level.lt(this.max)) {
                player.points = player.points.sub(cost);
                player.TreeUpgrades[4] = level.add(1);
            }
        },

        buyMax() {
            while (player.points.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades[4] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades[4] || 0);

            return lvl.gte(this.max); 
        }
    },

    5: {
        title: "Different upgrade!",
        desc() { return `Multiply your point gain based on Points \n\n Current: ${(this.isMax()) ? format(this.effect()) : '1.00'}x Points` },
        number: "5",
        curr: "Points",
        size: 50,

        x: 750,
        y: 200,

        cost: new OmegaNum(2000),
        scale: new OmegaNum(1),
        level: new OmegaNum(0),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "gray",
            border: "white",
            color: "black",
            branchcolor: "white",
        },

        branches: [6],

        effect() {
            return new OmegaNum(1).add(OmegaNum.log10(player.points).pow(0.5));
        },

        unlocked() { return TREE_UPGS[2].isMax(); },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades[5]));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades[5] || 0);

            if (player.points.gte(cost) && level.lt(this.max)) {
                player.points = player.points.sub(cost);
                player.TreeUpgrades[5] = level.add(1);
            }
        },

        buyMax() {
            while (player.points.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades[5] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades[5] || 0);

            return lvl.gte(this.max); 
        }
    },

    6: {
        title: "Finally",
        desc() { return `Unlock Levels` },
        number: "6",
        curr: "Points",
        size: 50,

        x: 700,
        y: 300,

        cost: new OmegaNum(5000),
        scale: new OmegaNum(1),
        level: new OmegaNum(0),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "gray",
            border: "white",
            color: "black",
            branchcolor: "white",
        },

        branches: ['lvl1'],

        effect() {
            return new OmegaNum(1);
        },

        unlocked() { return TREE_UPGS[4].isMax() && TREE_UPGS[5].isMax() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades[6]));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades[6] || 0);

            if (player.points.gte(cost) && level.lt(this.max)) {
                player.points = player.points.sub(cost);
                player.TreeUpgrades[6] = level.add(1);
            }
        },

        buyMax() {
            while (player.points.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades[6] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades[6] || 0);

            return lvl.gte(this.max); 
        }
    },

    'lvl1': {
        title: "A level upgrade?",
        desc() { return `Double your XP gain \n\n NOTE: level upgrades does not subtract levels` },
        number: "L1",
        curr: "Levels",
        size: 50,

        x: 900,
        y: 300,

        cost: new OmegaNum(2),
        scale: new OmegaNum(1),
        level: new OmegaNum(0),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "darkblue",
            border: "blue",
            color: "steelblue",
            branchcolor: "darkblue",
        },

        branches: ['lvl2'],

        effect() {
            return new OmegaNum(2);
        },

        unlocked() { return TREE_UPGS[6].isMax() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades['lvl1']));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades['lvl1'] || 0);

            if (player.level.gte(cost) && level.lt(this.max)) {
                player.TreeUpgrades['lvl1'] = level.add(1);
            }
        },

        buyMax() {
            while (player.points.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['lvl1'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['lvl1'] || 0);

            return lvl.gte(this.max); 
        }
    },

    'lvl2': {
        title: "XP Tripler",
        desc() { return `Triples your XP gain` },
        number: "L2",
        curr: "Levels",
        size: 50,

        x: 900,
        y: 200,

        cost: new OmegaNum(3),
        scale: new OmegaNum(1),
        level: new OmegaNum(0),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "darkblue",
            border: "blue",
            color: "steelblue",
            branchcolor: "blue",
        },

        branches: [],

        effect() {
            return new OmegaNum(3);
        },

        unlocked() { return TREE_UPGS['lvl1'].isMax() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades['lvl2']));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades['lvl2'] || 0);

            if (player.level.gte(cost) && level.lt(this.max)) {
                player.TreeUpgrades['lvl2'] = level.add(1);
            }
        },

        buyMax() {
            while (player.points.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['lvl2'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['lvl2'] || 0);

            return lvl.gte(this.max); 
        }
    },
}