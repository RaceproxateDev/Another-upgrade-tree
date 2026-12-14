const TREE_UPGS = {
    1: {
        title: "The Initiation",
        desc() { return "Start generating points (+1.00/s)" },
        number: "1",
        curr: "Points",
        type: "Points",
        size: 50,

        x: 600,
        y: 50,

        cost: new OmegaNum(0),
        scale: new OmegaNum(1),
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
        },

        getCurr() {
            return player.points;
        },
    },

    2: {
        title: "Classic Boost",
        desc() { return "Double your point gain" },
        number: "2",
        curr: "Points",
        type: "Points",
        size: 50,

        x: 600,
        y: 200,

        cost: new OmegaNum(10),
        scale: new OmegaNum(1),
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
        },

        getCurr() {
            return player.points;
        },
    },

    3: {
        title: "First buyable",
        desc() { return "Increase your point gain by +100%" },
        number: "3",
        curr: "Points",
        type: "Points",
        size: 50,

        x: 500,
        y: 280,

        cost: new OmegaNum(50),
        scale: new OmegaNum(1.5),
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
        },

        getCurr() {
            return player.points;
        },
    },

    4: {
        title: "Super Boost",
        desc() { return "Triple your point gain" },
        number: "4",
        curr: "Points",
        type: "Points",
        size: 50,

        x: 600,
        y: 350,

        cost: new OmegaNum(200),
        scale: new OmegaNum(1),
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
        },

        getCurr() {
            return player.points;
        },
    },

    5: {
        title: "Different upgrade!",
        desc() { return `Multiply your point gain based on points <br> Current: ${format(this.effect())}x Points` },
        number: "5",
        curr: "Points",
        type: "Points",
        size: 50,

        x: 750,
        y: 200,

        cost: new OmegaNum(2000),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "gray",
            border: "white",
            color: "black",
            branchcolor: "white",
        },

        branches: [6],

        effect() {
            let exp = new OmegaNum(0.5)
            if (TREE_UPGS['P4'].isMax()) exp = exp.add(0.15)

            return new OmegaNum(1).add(OmegaNum.log10(player.points).pow(exp)).max(1);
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
        },

        getCurr() {
            return player.points;
        },
    },

    6: {
        title: "Finally",
        desc() { return `Unlock Levels` },
        number: "6",
        curr: "Points",
        type: "Points",
        size: 50,

        x: 700,
        y: 300,

        cost: new OmegaNum(5000),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "gray",
            border: "white",
            color: "black",
            branchcolor: "white",
        },

        branches: ['lvl1', 7],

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
        },

        getCurr() {
            return player.points;
        },
    },

    'lvl1': {
        title: "A level upgrade?",
        desc() { return `Double your XP gain <br><br> NOTE: level upgrades doesn't subtract levels` },
        number: "L1",
        curr: "Levels",
        type: "Level",
        size: 50,

        x: 900,
        y: 300,

        cost: new OmegaNum(2),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "darkblue",
            border: "blue",
            color: "steelblue",
            branchcolor: "darkblue",
        },

        branches: ['lvl2', 7],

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
            while (player.level.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['lvl1'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['lvl1'] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.level;
        },
    },

    'lvl2': {
        title: "XP Tripler",
        desc() { return `Triples your XP gain` },
        number: "L2",
        curr: "Levels",
        type: "Level",
        size: 50,

        x: 900,
        y: 200,

        cost: new OmegaNum(3),
        scale: new OmegaNum(1),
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
            while (player.level.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['lvl2'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['lvl2'] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.level;
        },
    },

    7: {
        title: "Point to XP",
        desc() { return `4x XP` },
        number: "7",
        curr: "Points",
        type: "Points",
        size: 50,

        x: 600,
        y: 500,

        cost: new OmegaNum(20000),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "gray",
            border: "white",
            color: "black",
            branchcolor: "white",
        },

        branches: [],

        effect() {
            return new OmegaNum(4);
        },

        unlocked() { return TREE_UPGS[6].isMax() && TREE_UPGS['lvl1'].isMax() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades[7]));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades[7] || 0);

            if (player.points.gte(cost) && level.lt(this.max)) {
                player.points = player.points.sub(cost);
                player.TreeUpgrades[7] = level.add(1);
            }
        },

        buyMax() {
            while (player.points.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades[7] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades[7] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.points;
        },
    },

    'lvl3': {
        title: "XP to Points",
        desc() { return `10x Points` },
        number: "L3",
        curr: "Levels",
        type: "Level",
        size: 50,

        x: 500,
        y: 600,

        cost: new OmegaNum(6),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "darkblue",
            border: "blue",
            color: "steelblue",
            branchcolor: "darkblue",
        },

        branches: [7],

        effect() {
            return new OmegaNum(10);
        },

        unlocked() { return TREE_UPGS[7].isMax() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades['lvl3']));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades['lvl3'] || 0);

            if (player.level.gte(cost) && level.lt(this.max)) {
                player.TreeUpgrades['lvl3'] = level.add(1);
            }
        },

        buyMax() {
            while (player.level.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['lvl3'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['lvl3'] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.level;
        },
    },

    8: {
        title: "New things...",
        desc() { return `Unlock a reset layer. <p style="color: red;">[PERMANENT]</p>` },
        number: "8",
        curr: "Points",
        type: "Points[P]",
        size: 50,

        x: 650,
        y: 650,

        cost: new OmegaNum(1e6),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "gray",
            border: "white",
            color: "black",
            branchcolor: "white",
        },

        branches: [7],

        effect() {
            return new OmegaNum(1);
        },

        unlocked() { return TREE_UPGS[7].isMax() || TREE_UPGS[8].isMax() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades[8]));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades[8] || 0);

            if (player.points.gte(cost) && level.lt(this.max)) {
                player.points = player.points.sub(cost);
                player.TreeUpgrades[8] = level.add(1);
            }
        },

        buyMax() {
            while (player.points.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades[8] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades[8] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.points;
        },
    },

    'P1': {
        title: "Classic Boost II",
        desc() { return `First Prestige upgrade! Triple your point gain` },
        number: "P1",
        curr: "Prestige Points",
        type: "Prestige",
        size: 65,

        x: 650,
        y: 850,

        cost: new OmegaNum(1),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "darkcyan",
            border: "cyan",
            color: "cyan",
            branchcolor: "cyan",
        },

        branches: [8],

        effect() {
            return new OmegaNum(3);
        },

        unlocked() { return player.prestige.didPrestige === true },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades['P1']));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades['P1'] || 0);

            if (player.prestige.points.gte(cost) && level.lt(this.max)) {
                player.prestige.points = player.prestige.points.sub(cost);
                player.TreeUpgrades['P1'] = level.add(1);
            }
        },

        buyMax() {
            while (player.prestige.points.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['P1'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['P1'] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.prestige.points;
        },
    },

    'P2': {
        title: "XP Booster",
        desc() { return `Might as well boost XP, duplicate your XP gain` },
        number: "P2",
        curr: "Prestige Points",
        type: "Prestige",
        size: 65,

        x: 650,
        y: 1000,

        cost: new OmegaNum(4),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "darkcyan",
            border: "cyan",
            color: "cyan",
            branchcolor: "cyan",
        },

        branches: ['P1'],

        effect() {
            return new OmegaNum(2);
        },

        unlocked() { return TREE_UPGS['P1'].isMax() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades['P2']));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades['P2'] || 0);

            if (player.prestige.points.gte(cost) && level.lt(this.max)) {
                player.prestige.points = player.prestige.points.sub(cost);
                player.TreeUpgrades['P2'] = level.add(1);
            }
        },

        buyMax() {
            while (player.prestige.points.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['P2'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['P2'] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.prestige.points;
        },
    },

    'P3': {
        title: "Prestiged Points",
        desc() { return `Another buyable. Increases your point gain by 100%` },
        number: "P3",
        curr: "Prestige Points",
        type: "Prestige",
        size: 65,

        x: 700,
        y: 1150,

        cost: new OmegaNum(1),
        scale: new OmegaNum(1.5),
        max: new OmegaNum(100),

        style: {
            backgroundColor: "darkcyan",
            border: "cyan",
            color: "cyan",
            branchcolor: "cyan",
        },

        branches: ['P2'],

        effect() {
            return player.TreeUpgrades['P3'].add(1)
        },

        unlocked() { return TREE_UPGS['P2'].isMax() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades['P3']));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades['P3'] || 0);

            if (player.prestige.points.gte(cost) && level.lt(this.max)) {
                player.prestige.points = player.prestige.points.sub(cost);
                player.TreeUpgrades['P3'] = level.add(1);
            }
        },

        buyMax() {
            while (player.prestige.points.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['P3'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['P3'] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.prestige.points;
        },
    },

    'P4': {
        title: "Upgrading Upgrades",
        desc() { return `Improve 5's formula` },
        number: "P4",
        curr: "Prestige Points",
        type: "Prestige",
        size: 65,

        x: 600,
        y: 1150,

        cost: new OmegaNum(10),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "darkcyan",
            border: "cyan",
            color: "cyan",
            branchcolor: "cyan",
        },

        branches: ['P2'],

        effect() {
            return new OmegaNum(1);
        },

        unlocked() { return TREE_UPGS['P2'].isMax() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades['P4']));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades['P4'] || 0);

            if (player.prestige.points.gte(cost) && level.lt(this.max)) {
                player.prestige.points = player.prestige.points.sub(cost);
                player.TreeUpgrades['P4'] = level.add(1);
            }
        },

        buyMax() {
            while (player.prestige.points.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['P4'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['P4'] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.prestige.points;
        },
    },

    'P5': {
        title: "Special upgrade II",
        desc() { return `Multiply your point gain based on prestige points <br><br> Current: ${format(this.effect())}x Points <p style='color: red;'>[Hardcapped at 5,000x]</p>` },
        number: "P5",
        curr: "Prestige Points",
        type: "Prestige",
        size: 65,

        x: 500,
        y: 1000,

        cost: new OmegaNum(20),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "darkcyan",
            border: "cyan",
            color: "cyan",
            branchcolor: "cyan",
        },

        branches: ['P4'],

        effect() {
            let exp = new OmegaNum(0.88)
            let b = new OmegaNum(1).add(player.prestige.points.pow(exp));
            let multHardcap = new OmegaNum(5000)

            if (b.gte(multHardcap)) b = new OmegaNum(multHardcap)

            return b;
        },

        unlocked() { return TREE_UPGS['P4'].isMax() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades['P5']));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades['P5'] || 0);

            if (player.prestige.points.gte(cost) && level.lt(this.max)) {
                player.prestige.points = player.prestige.points.sub(cost);
                player.TreeUpgrades['P5'] = level.add(1);
            }
        },

        buyMax() {
            while (player.prestige.points.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['P5'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['P5'] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.prestige.points;
        },
    },

    'P6': {
        title: "Auto era",
        desc() { return `Unlock Automation` },
        number: "P6",
        curr: "Prestige Points",
        type: "Prestige",
        size: 65,

        x: 500,
        y: 1250,

        cost: new OmegaNum(60),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "darkcyan",
            border: "cyan",
            color: "cyan",
            branchcolor: "cyan",
        },

        branches: ['P4'],

        effect() {
            return new OmegaNum(1);
        },

        unlocked() { return TREE_UPGS['P4'].isMax() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades['P6']));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades['P6'] || 0);

            if (player.prestige.points.gte(cost) && level.lt(this.max)) {
                player.prestige.points = player.prestige.points.sub(cost);
                player.TreeUpgrades['P6'] = level.add(1);
            }
        },

        buyMax() {
            while (player.prestige.points.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['P6'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['P6'] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.prestige.points;
        },
    },

    
    'Au1': {
        title: "Point Automator",
        desc() { return `Automate point upgrades. <br> <span style='color: red;'>[PERMANENT]</span>` },
        number: "Au1",
        curr: "Points",
        type: "Automation[P]",
        size: 50,

        x: 850,
        y: 1250,

        cost: new OmegaNum(1e8),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "darkred",
            border: "red",
            color: "red",
            branchcolor: "red",
        },

        branches: [],

        effect() {
            return new OmegaNum(1);
        },

        unlocked() { return TREE_UPGS['P6'].isMax() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades['Au1']));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades['Au1'] || 0);

            if (player.points.gte(cost) && level.lt(this.max)) {
                player.points = player.points.sub(cost);
                player.TreeUpgrades['Au1'] = level.add(1);
            }
        },

        buyMax() {
            while (player.points.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['Au1'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['Au1'] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.points;
        },
    },

    'P7': {
        title: "XP Ultra boost",
        desc() { return `We need to get quick to the next reset layer, here's a 10x XP boost.` },
        number: "P7",
        curr: "Prestige Points",
        type: "Prestige",
        size: 65,

        x: 650,
        y: 1250,

        cost: new OmegaNum(150),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "darkcyan",
            border: "cyan",
            color: "cyan",
            branchcolor: "cyan",
        },

        branches: ['P4'],

        effect() {
            return new OmegaNum(10);
        },

        unlocked() { return TREE_UPGS['P4'].isMax() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades['P7']));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades['P7'] || 0);

            if (player.prestige.points.gte(cost) && level.lt(this.max)) {
                player.prestige.points = player.prestige.points.sub(cost);
                player.TreeUpgrades['P7'] = level.add(1);
            }
        },

        buyMax() {
            while (player.prestige.points.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['P7'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['P7'] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.prestige.points;
        },
    },

    'P8': {
        title: "Self Boosting",
        desc() { return `Duplicates your prestige point gain.` },
        number: "P8",
        curr: "Prestige Points",
        type: "Prestige",
        size: 65,

        x: 550,
        y: 1350,

        cost: new OmegaNum(600),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "darkcyan",
            border: "cyan",
            color: "cyan",
            branchcolor: "cyan",
        },

        branches: ['P7', 'P6'],

        effect() {
            return new OmegaNum(2);
        },

        unlocked() { return TREE_UPGS['P6'].isMax() && TREE_UPGS['P7'].isMax() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades['P8']));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades['P8'] || 0);

            if (player.prestige.points.gte(cost) && level.lt(this.max)) {
                player.prestige.points = player.prestige.points.sub(cost);
                player.TreeUpgrades['P8'] = level.add(1);
            }
        },

        buyMax() {
            while (player.prestige.points.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['P8'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['P8'] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.prestige.points;
        },
    },

    'P9': {
        title: "Extension",
        desc() { return `Unlock more point Upgrades` },
        number: "P9",
        curr: "Prestige Points",
        type: "Prestige",
        size: 65,

        x: 600,
        y: 1450,

        cost: new OmegaNum(1500),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "darkcyan",
            border: "cyan",
            color: "cyan",
            branchcolor: "cyan",
        },

        branches: ['P8'],

        effect() {
            return new OmegaNum(1);
        },

        unlocked() { return TREE_UPGS['P8'].isMax() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades['P9']));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades['P9'] || 0);

            if (player.prestige.points.gte(cost) && level.lt(this.max)) {
                player.prestige.points = player.prestige.points.sub(cost);
                player.TreeUpgrades['P9'] = level.add(1);
            }
        },

        buyMax() {
            while (player.prestige.points.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['P9'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['P9'] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.prestige.points;
        },
    },

    9: {
        title: "Exponential Boost",
        desc() { return `^1.1 Points` },
        number: "9",
        curr: "Points",
        type: "Points",
        size: 50,

        x: 750,
        y: 500,

        cost: new OmegaNum(2.5e9),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "gray",
            border: "white",
            color: "black",
            branchcolor: "white",
        },

        branches: [7],

        effect() {
            return new OmegaNum(1.1);
        },

        unlocked() { return TREE_UPGS['P9'].isMax() && TREE_UPGS[7].isMax() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades[9]));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades[9] || 0);

            if (player.points.gte(cost) && level.lt(this.max)) {
                player.points = player.points.sub(cost);
                player.TreeUpgrades[9] = level.add(1);
            }
        },

        buyMax() {
            while (player.points.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades[9] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades[9] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.points;
        },
    },

    10: {
        title: "Super XP Boost",
        desc() { return `Centiplicate your XP Gain` },
        number: "10",
        curr: "Points",
        type: "Points",
        size: 50,

        x: 700,
        y: 580,

        cost: new OmegaNum(1e11),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "gray",
            border: "white",
            color: "black",
            branchcolor: "white",
        },

        branches: [9],

        effect() {
            return new OmegaNum(100);
        },

        unlocked() { return TREE_UPGS[9].isMax() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades[10]));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades[10] || 0);

            if (player.points.gte(cost) && level.lt(this.max)) {
                player.points = player.points.sub(cost);
                player.TreeUpgrades[10] = level.add(1);
            }
        },

        buyMax() {
            while (player.points.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades[10] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades[10] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.points;
        },
    },

    11: {
        title: "Point to Prestige",
        desc() { return `Doubles your prestige point Gain` },
        number: "11",
        curr: "Points",
        type: "Points",
        size: 50,

        x: 850,
        y: 580,

        cost: new OmegaNum(3e12),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "gray",
            border: "white",
            color: "black",
            branchcolor: "white",
        },

        branches: [10],

        effect() {
            return new OmegaNum(2);
        },

        unlocked() { return TREE_UPGS[10].isMax() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades[11]));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades[11] || 0);

            if (player.points.gte(cost) && level.lt(this.max)) {
                player.points = player.points.sub(cost);
                player.TreeUpgrades[11] = level.add(1);
            }
        },

        buyMax() {
            while (player.points.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades[11] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades[11] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.points;
        },
    },

    'P10': {
        title: "The last boost",
        desc() { return `100x XP and 2.5x XP if you have level 20+` },
        number: "P10",
        curr: "Prestige Points",
        type: "Prestige",
        size: 65,

        x: 700,
        y: 1350,

        cost: new OmegaNum(1e6),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "darkcyan",
            border: "cyan",
            color: "cyan",
            branchcolor: "cyan",
        },

        branches: ['P9'],

        effect() {
            return new OmegaNum(100);
        },

        unlocked() { return TREE_UPGS['P9'].isMax() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades['P10']));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades['P10'] || 0);

            if (player.prestige.points.gte(cost) && level.lt(this.max)) {
                player.prestige.points = player.prestige.points.sub(cost);
                player.TreeUpgrades['P10'] = level.add(1);
            }
        },

        buyMax() {
            while (player.prestige.points.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['P10'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['P10'] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.prestige.points;
        },
    },

    'lvl4': {
        title: "???",
        desc() { return `Unlock a new reset layer. <p style='color: red;'>[PERMANENT]</p>` },
        number: "L4",
        curr: "Levels",
        type: "Level[P]",
        size: 50,

        x: 500,
        y: 450,

        cost: new OmegaNum(25),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "darkblue",
            border: "blue",
            color: "steelblue",
            branchcolor: "darkblue",
        },

        branches: ['lvl3'],

        effect() {
            return new OmegaNum(1);
        },

        unlocked() { return TREE_UPGS['lvl3'].isMax() || TREE_UPGS['lvl4'].isMax() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades['lvl4']));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades['lvl4'] || 0);

            if (player.level.gte(cost) && level.lt(this.max)) {
                player.TreeUpgrades['lvl4'] = level.add(1);
            }
        },

        buyMax() {
            while (player.level.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['lvl4'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['lvl4'] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.level;
        },
    },

    'PB1': {
        title: "XP Gainer",
        desc() { return `Multiply your XP by 1.5 every level.` },
        number: "PB1",
        curr: "Prestige Points",
        type: "Prestige",
        size: 65,

        x: 600,
        y: 1600,

        cost: new OmegaNum(1e8),
        scale: new OmegaNum(3),
        max: new OmegaNum(100),

        style: {
            backgroundColor: "darkcyan",
            border: "cyan",
            color: "cyan",
            branchcolor: "cyan",
        },

        branches: [],

        effect() {
            return OmegaNum.pow(1.5, player.TreeUpgrades['PB1']);
        },

        unlocked() { return UPG_TREE_MILESTONES[3].isCompleted() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades['PB1']));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades['PB1'] || 0);

            if (player.prestige.points.gte(cost) && level.lt(this.max)) {
                player.prestige.points = player.prestige.points.sub(cost);
                player.TreeUpgrades['PB1'] = level.add(1);
            }
        },

        buyMax() {
            while (player.prestige.points.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['PB1'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['PB1'] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.prestige.points;
        },
    },

    'EN1': {
        title: "Greather Boost",
        desc() { return `First energy upgrade, boost your point gain ^1.15.` },
        number: "EN1",
        curr: "Energy",
        type: "Energy",
        size: 65,

        x: 600,
        y: 1750,

        cost: new OmegaNum(1),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "rgb(134, 134, 0)",
            border: "yellow",
            color: "yellow",
            branchcolor: "yellow",
        },

        branches: [],

        effect() {
            return new OmegaNum(1.15)
        },

        unlocked() { return ENERGY_MILESTONES[1].isCompleted() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades['EN1']));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades['EN1'] || 0);

            if (player.Energy.energy.gte(cost) && level.lt(this.max)) {
                player.Energy.energy = player.Energy.energy.sub(cost);
                player.TreeUpgrades['EN1'] = level.add(1);
            }
        },

        buyMax() {
            while (player.Energy.energy.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['EN1'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['EN1'] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.Energy.energy;
        },
    },

    'EN2': {
        title: "Greather Boost II",
        desc() { return `This boost is different! 25x XP` },
        number: "EN2",
        curr: "Energy",
        type: "Energy",
        size: 65,

        x: 600,
        y: 1850,

        cost: new OmegaNum(2),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "rgb(134, 134, 0)",
            border: "yellow",
            color: "yellow",
            branchcolor: "yellow",
        },

        branches: ['EN1'],

        effect() {
            return new OmegaNum(25)
        },

        unlocked() { return TREE_UPGS['EN1'].isMax() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades['EN2']));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades['EN2'] || 0);

            if (player.Energy.energy.gte(cost) && level.lt(this.max)) {
                player.Energy.energy = player.Energy.energy.sub(cost);
                player.TreeUpgrades['EN2'] = level.add(1);
            }
        },

        buyMax() {
            while (player.Energy.energy.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['EN2'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['EN2'] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.Energy.energy;
        },
    },

    'EN3': {
        title: "Energical Automation I",
        desc() { return `Automate Level upgrades` },
        number: "EN3",
        curr: "Energy",
        type: "Energy",
        size: 65,

        x: 500,
        y: 1950,

        cost: new OmegaNum(20),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "rgb(134, 134, 0)",
            border: "yellow",
            color: "yellow",
            branchcolor: "yellow",
        },

        branches: ['EN2'],

        effect() {
            return new OmegaNum(1)
        },

        unlocked() { return TREE_UPGS['EN2'].isMax() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades['EN3']));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades['EN3'] || 0);

            if (player.Energy.energy.gte(cost) && level.lt(this.max)) {
                player.Energy.energy = player.Energy.energy.sub(cost);
                player.TreeUpgrades['EN3'] = level.add(1);
            }
        },

        buyMax() {
            while (player.Energy.energy.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['EN3'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['EN3'] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.Energy.energy;
        },
    },

    'EN4': {
        title: "Energical Keeper I",
        desc() { return `Keep point upgrades on prestige` },
        number: "EN4",
        curr: "Energy",
        type: "Energy",
        size: 65,

        x: 600,
        y: 1950,

        cost: new OmegaNum(50),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "rgb(134, 134, 0)",
            border: "yellow",
            color: "yellow",
            branchcolor: "yellow",
        },

        branches: ['EN2'],

        effect() {
            return new OmegaNum(1)
        },

        unlocked() { return TREE_UPGS['EN2'].isMax() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades['EN4']));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades['EN4'] || 0);

            if (player.Energy.energy.gte(cost) && level.lt(this.max)) {
                player.Energy.energy = player.Energy.energy.sub(cost);
                player.TreeUpgrades['EN4'] = level.add(1);
            }
        },

        buyMax() {
            while (player.Energy.energy.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['EN4'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['EN4'] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.Energy.energy;
        },
    },

    'EN5': {
        title: "Energical Boost I",
        desc() { return `Well, this is a great energy upgrade because it gives you ^1.25 points!` },
        number: "EN5",
        curr: "Energy",
        type: "Energy",
        size: 65,

        x: 700,
        y: 1950,

        cost: new OmegaNum(100),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "rgb(134, 134, 0)",
            border: "yellow",
            color: "yellow",
            branchcolor: "yellow",
        },

        branches: ['EN2'],

        effect() {
            return new OmegaNum(1.25)
        },

        unlocked() { return TREE_UPGS['EN2'].isMax() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades['EN5']));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades['EN5'] || 0);

            if (player.Energy.energy.gte(cost) && level.lt(this.max)) {
                player.Energy.energy = player.Energy.energy.sub(cost);
                player.TreeUpgrades['EN5'] = level.add(1);
            }
        },

        buyMax() {
            while (player.Energy.energy.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['EN5'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['EN5'] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.Energy.energy;
        },
    },

    'EN6': {
        title: "Energical Automation I",
        desc() { return `It feels very repetitive, isn't it? Well, with this upgrade, automate Prestige upgrades!` },
        number: "EN6",
        curr: "Energy",
        type: "Energy",
        size: 65,

        x: 550,
        y: 2050,

        cost: new OmegaNum(800),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "rgb(134, 134, 0)",
            border: "yellow",
            color: "yellow",
            branchcolor: "yellow",
        },

        branches: ['EN3', 'EN4'],

        effect() {
            return new OmegaNum(1)
        },

        unlocked() { return TREE_UPGS['EN3'].isMax() && TREE_UPGS['EN4'].isMax() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades['EN6']));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades['EN6'] || 0);

            if (player.Energy.energy.gte(cost) && level.lt(this.max)) {
                player.Energy.energy = player.Energy.energy.sub(cost);
                player.TreeUpgrades['EN6'] = level.add(1);
            }
        },

        buyMax() {
            while (player.Energy.energy.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['EN6'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['EN6'] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.Energy.energy;
        },
    },

    'EN7': {
        title: "Energical Keeper II",
        desc() { return `Why don't we keep that automation upgrade? Keeps Automation upgrades on Energy` },
        number: "EN7",
        curr: "Energy",
        type: "Energy",
        size: 65,

        x: 650,
        y: 2050,

        cost: new OmegaNum(2000),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "rgb(134, 134, 0)",
            border: "yellow",
            color: "yellow",
            branchcolor: "yellow",
        },

        branches: ['EN4', 'EN5'],

        effect() {
            return new OmegaNum(1)
        },

        unlocked() { return TREE_UPGS['EN4'].isMax() && TREE_UPGS['EN5'].isMax() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades['EN7']));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades['EN7'] || 0);

            if (player.Energy.energy.gte(cost) && level.lt(this.max)) {
                player.Energy.energy = player.Energy.energy.sub(cost);
                player.TreeUpgrades['EN7'] = level.add(1);
            }
        },

        buyMax() {
            while (player.Energy.energy.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['EN7'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['EN7'] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.Energy.energy;
        },
    },

    'EN8': {
        title: "Challenging",
        desc() { return `Did you like that first challenge? I hope you liked it because here's another one. Unlock another energy challenge` },
        number: "EN8",
        curr: "Energy",
        type: "Energy",
        size: 65,

        x: 600,
        y: 2150,

        cost: new OmegaNum(6000),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "rgb(134, 134, 0)",
            border: "yellow",
            color: "yellow",
            branchcolor: "yellow",
        },

        branches: ['EN6', 'EN7'],

        effect() {
            return new OmegaNum(1)
        },

        unlocked() { return TREE_UPGS['EN6'].isMax() && TREE_UPGS['EN7'].isMax() && ENERGY_CHALLENGES[1].isCompleted() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades['EN8']));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades['EN8'] || 0);

            if (player.Energy.energy.gte(cost) && level.lt(this.max)) {
                player.Energy.energy = player.Energy.energy.sub(cost);
                player.TreeUpgrades['EN8'] = level.add(1);
            }
        },

        buyMax() {
            while (player.Energy.energy.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['EN8'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['EN8'] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.Energy.energy;
        },
    },

    'EN9': {
        title: "Passiver I",
        desc() { return `Doing prestige resets again and again and again... It's boring! Why don't we make that u can get passive prestige point gain? Get +1% of prestige points that u would gain on reset/s` },
        number: "EN9",
        curr: "Energy",
        type: "Energy",
        size: 65,

        x: 650,
        y: 2250,

        cost: new OmegaNum(14000),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "rgb(134, 134, 0)",
            border: "yellow",
            color: "yellow",
            branchcolor: "yellow",
        },

        branches: ['EN8'],

        effect() {
            return new OmegaNum(1)
        },

        unlocked() { return TREE_UPGS['EN8'].isMax() && ENERGY_CHALLENGES[2].isCompleted() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades['EN9']));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades['EN9'] || 0);

            if (player.Energy.energy.gte(cost) && level.lt(this.max)) {
                player.Energy.energy = player.Energy.energy.sub(cost);
                player.TreeUpgrades['EN9'] = level.add(1);
            }
        },

        buyMax() {
            while (player.Energy.energy.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['EN9'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['EN9'] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.Energy.energy;
        },
    },

    'EN10': {
        title: "Energy Energizer I",
        desc() { return `Resetting for energy again and again for just a bit of Energy... Doubles Energy gain!` },
        number: "EN10",
        curr: "Energy",
        type: "Energy",
        size: 65,

        x: 550,
        y: 2250,

        cost: new OmegaNum(25000),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "rgb(134, 134, 0)",
            border: "yellow",
            color: "yellow",
            branchcolor: "yellow",
        },

        branches: ['EN8'],

        effect() {
            return new OmegaNum(2)
        },

        unlocked() { return TREE_UPGS['EN8'].isMax() && ENERGY_CHALLENGES[2].isCompleted() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades['EN10']));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades['EN10'] || 0);

            if (player.Energy.energy.gte(cost) && level.lt(this.max)) {
                player.Energy.energy = player.Energy.energy.sub(cost);
                player.TreeUpgrades['EN10'] = level.add(1);
            }
        },

        buyMax() {
            while (player.Energy.energy.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['EN10'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['EN10'] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.Energy.energy;
        },
    },

    'ENQ1': {
        title: "Energized QoL I",
        desc() { return `Going from one point to another is tiring, unlock the Teleporter! (Also unlock the point, prestige and energy teleporters) <br> <p style='color: red;'>[PERMANENT]</p>` },
        number: "ENQ1",
        curr: "Energy",
        type: "Energy[P]",
        size: 65,

        x: 400,
        y: 2200,

        cost: new OmegaNum(1),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "rgb(134, 134, 0)",
            border: "yellow",
            color: "yellow",
            branchcolor: "yellow",
        },

        branches: [],

        effect() {
            return new OmegaNum(2)
        },

        unlocked() { return TREE_UPGS['EN8'].isMax() && ENERGY_CHALLENGES[2].isCompleted() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades['ENQ1']));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades['ENQ1'] || 0);

            if (player.Energy.energy.gte(cost) && level.lt(this.max)) {
                player.Energy.energy = player.Energy.energy.sub(cost);
                player.TreeUpgrades['ENQ1'] = level.add(1);
            }
        },

        buyMax() {
            while (player.Energy.energy.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['ENQ1'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['ENQ1'] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.Energy.energy;
        },
    },

    'EN11': {
        title: "Energized Prestige",
        desc() { return `This prestige softcap... Well, weaken it! Weakens prestige softcap.` },
        number: "EN11",
        curr: "Energy",
        type: "Energy",
        size: 65,

        x: 600,
        y: 2350,

        cost: new OmegaNum(60000),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "rgb(134, 134, 0)",
            border: "yellow",
            color: "yellow",
            branchcolor: "yellow",
        },

        branches: ['EN10', 'EN9'],

        effect() {
            return new OmegaNum(1)
        },

        unlocked() { return TREE_UPGS['EN10'].isMax() && TREE_UPGS['EN9'].isMax() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades['EN11']));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades['EN11'] || 0);

            if (player.Energy.energy.gte(cost) && level.lt(this.max)) {
                player.Energy.energy = player.Energy.energy.sub(cost);
                player.TreeUpgrades['EN11'] = level.add(1);
            }
        },

        buyMax() {
            while (player.Energy.energy.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['EN11'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['EN11'] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.Energy.energy;
        },
    },

    'EN12': {
        title: "Energized Energy",
        desc() { return `Triples your energy gain!` },
        number: "EN12",
        curr: "Energy",
        type: "Energy",
        size: 65,

        x: 700,
        y: 2350,

        cost: new OmegaNum(75000),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "rgb(134, 134, 0)",
            border: "yellow",
            color: "yellow",
            branchcolor: "yellow",
        },

        branches: ['EN11'],

        effect() {
            return new OmegaNum(3)
        },

        unlocked() { return TREE_UPGS['EN11'].isMax() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades['EN12']));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades['EN12'] || 0);

            if (player.Energy.energy.gte(cost) && level.lt(this.max)) {
                player.Energy.energy = player.Energy.energy.sub(cost);
                player.TreeUpgrades['EN12'] = level.add(1);
            }
        },

        buyMax() {
            while (player.Energy.energy.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['EN12'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['EN12'] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.Energy.energy;
        },
    },

    'EN13': {
        title: "Energized Energy",
        desc() { return `Unlock a new side reset layer. [SOON]` },
        number: "EN12",
        curr: "Energy",
        type: "Energy",
        size: 65,

        x: 600,
        y: 2450,

        cost: new OmegaNum(100000),
        scale: new OmegaNum(1),
        max: new OmegaNum(1),

        style: {
            backgroundColor: "rgb(134, 134, 0)",
            border: "yellow",
            color: "yellow",
            branchcolor: "yellow",
        },

        branches: ['EN12'],

        effect() {
            return new OmegaNum(1)
        },

        unlocked() { return TREE_UPGS['EN12'].isMax() },

        getCost() {
            return this.cost.mul(this.scale.pow(player.TreeUpgrades['EN13']));
        },

        buy() {
            let cost = this.getCost();
            let level = new OmegaNum(player.TreeUpgrades['EN13'] || 0);

            if (player.Energy.energy.gte(cost) && level.lt(this.max)) {
                player.Energy.energy = player.Energy.energy.sub(cost);
                player.TreeUpgrades['EN13'] = level.add(1);
            }
        },

        buyMax() {
            while (player.Energy.energy.gte(this.getCost()) && new OmegaNum(player.TreeUpgrades['EN13'] || 0).lt(this.max)) {
                this.buy();
            }
        },

        isMax() { 
            let lvl = new OmegaNum(player.TreeUpgrades['EN13'] || 0);

            return lvl.gte(this.max); 
        },

        getCurr() {
            return player.Energy.energy;
        },
    },
}