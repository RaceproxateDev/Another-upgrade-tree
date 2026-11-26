const UPG_TREE_MILESTONES = {
    1: {
        style: {
            color: "darkgreen",
        },

        html: "UpgradeTreeMilestone1",
        htmldesc: "UpgradeTreeMilestone1desc",

        requires() { return player.tree_upgrader.upgrades.gte(1) && player.tree_upgrader.Milestones[1] === false },
        isCompleted() { return player.tree_upgrader.Milestones[1] === true },

        isUnlocked() { return true },

        desc() { return `First Milestone! And I don't know what to put here, but here's a 5x Points and ^1.5 your XP gain` },

        complete() {
            if (this.requires() && !this.isCompleted()) {
                player.tree_upgrader.Milestones[1] = true;
            }

            document.getElementById(this.html).style.backgroundColor = (this.isCompleted()) ? this.style.color : 'gray'
            document.getElementById(this.html).style.display = (this.isUnlocked()) ? 'block' : 'none'

            if (this.isCompleted()) document.getElementById(this.htmldesc).innerHTML = this.desc();
        }
    },

    2: {
        style: {
            color: "darkgreen",
        },

        html: "UpgradeTreeMilestone2",
        htmldesc: "UpgradeTreeMilestone2desc",

        requires() { return player.tree_upgrader.upgrades.gte(2) && player.tree_upgrader.Milestones[2] === false },
        isCompleted() { return player.tree_upgrader.Milestones[2] === true },

        isUnlocked() { return UPG_TREE_MILESTONES[1].isCompleted() },

        desc() { return `Shhhh! It's me, user01, This milestone weakens the level's requirement softcap, also I will give you a gift: 2x Prestige Points! Oh and 10x XP` },

        complete() {
            if (this.requires() && !this.isCompleted()) {
                player.tree_upgrader.Milestones[2] = true;
            }

            document.getElementById(this.html).style.backgroundColor = (this.isCompleted()) ? this.style.color : 'gray'
            document.getElementById(this.html).style.display = (this.isUnlocked()) ? 'block' : 'none'

            if (this.isCompleted()) document.getElementById(this.htmldesc).innerHTML = this.desc();
        }
    },

    3: {
        style: {
            color: "darkgreen",
        },

        html: "UpgradeTreeMilestone3",
        htmldesc: "UpgradeTreeMilestone3desc",

        requires() { return player.tree_upgrader.upgrades.gte(3) && player.tree_upgrader.Milestones[3] === false },
        isCompleted() { return player.tree_upgrader.Milestones[3] === true },

        isUnlocked() { return UPG_TREE_MILESTONES[2].isCompleted() },

        desc() { return `Getting levels must be tiring but don't worry, now levels boost XP gain. <br><br> Currenty: ${format(this.effect())}x XP <br><br> Also unlock a Prestige buyable!` },

        complete() {
            if (this.requires() && !this.isCompleted()) {
                player.tree_upgrader.Milestones[3] = true;
            }

            document.getElementById(this.html).style.backgroundColor = (this.isCompleted()) ? this.style.color : 'gray'
            document.getElementById(this.html).style.display = (this.isUnlocked()) ? 'block' : 'none'

            if (this.isCompleted()) document.getElementById(this.htmldesc).innerHTML = this.desc();
        },

        effect() {
            let exp = new OmegaNum(0.6)
            if (UPG_TREE_MILESTONES[4].isCompleted()) exp = exp.add(0.15)
            if (UPG_TREE_MILESTONES[5].isCompleted()) exp = exp.add(0.25)

            return new OmegaNum(1).add(player.level.pow(exp));
        },
    },

    4: {
        style: {
            color: "darkgreen",
        },

        html: "UpgradeTreeMilestone4",
        htmldesc: "UpgradeTreeMilestone4desc",

        requires() { return player.tree_upgrader.upgrades.gte(4) && player.tree_upgrader.Milestones[4] === false },
        isCompleted() { return player.tree_upgrader.Milestones[4] === true },

        isUnlocked() { return UPG_TREE_MILESTONES[3].isCompleted() },

        desc() { return `It's coming soon, boost your XP Gain by 25x and improve slightly Upgrade Milestone #3's boost` },

        complete() {
            if (this.requires() && !this.isCompleted()) {
                player.tree_upgrader.Milestones[4] = true;
            }

            document.getElementById(this.html).style.backgroundColor = (this.isCompleted()) ? this.style.color : 'gray'
            document.getElementById(this.html).style.display = (this.isUnlocked()) ? 'block' : 'none'

            if (this.isCompleted()) document.getElementById(this.htmldesc).innerHTML = this.desc();
        },
    },

    5: {
        style: {
            color: "darkgreen",
        },

        html: "UpgradeTreeMilestone5",
        htmldesc: "UpgradeTreeMilestone5desc",

        requires() { return player.tree_upgrader.upgrades.gte(5) && player.tree_upgrader.Milestones[5] === false },
        isCompleted() { return player.tree_upgrader.Milestones[5] === true },

        isUnlocked() { return UPG_TREE_MILESTONES[4].isCompleted() },

        desc() { return `It's me again! user01, this softcap is very unfair so weaken the level's requirement softcap again, and also another gift: 3x Points and strengthen the Upgrade Milestone #3's boost!` },

        complete() {
            if (this.requires() && !this.isCompleted()) {
                player.tree_upgrader.Milestones[5] = true;
            }

            document.getElementById(this.html).style.backgroundColor = (this.isCompleted()) ? this.style.color : 'gray'
            document.getElementById(this.html).style.display = (this.isUnlocked()) ? 'block' : 'none'

            if (this.isCompleted()) document.getElementById(this.htmldesc).innerHTML = this.desc();
        },
    },

    6: {
        style: {
            color: "darkgreen",
        },

        html: "UpgradeTreeMilestone6",
        htmldesc: "UpgradeTreeMilestone6desc",

        requires() { return player.tree_upgrader.upgrades.gte(6) && player.tree_upgrader.Milestones[6] === false },
        isCompleted() { return player.tree_upgrader.Milestones[6] === true },

        isUnlocked() { return UPG_TREE_MILESTONES[5].isCompleted() },

        desc() { return `I think it's time for unlocking a new thing! Unlock a new reset layer` },

        complete() {
            if (this.requires() && !this.isCompleted()) {
                player.tree_upgrader.Milestones[6] = true;
            }

            document.getElementById(this.html).style.backgroundColor = (this.isCompleted()) ? this.style.color : 'gray'
            document.getElementById(this.html).style.display = (this.isUnlocked()) ? 'block' : 'none'

            if (this.isCompleted()) document.getElementById(this.htmldesc).innerHTML = this.desc();
        },
    }
}

const ENERGY_MILESTONES = {
    1: {
        style: {
            color: "rgb(143, 143, 2)",
        },

        html: "EnergyMilestone1",
        htmldesc: "EnergyMilestone1desc",

        requires() { return player.Energy.total.gte(1) && player.Energy.Milestones[1] === false },
        isCompleted() { return player.Energy.Milestones[1] === true },

        isUnlocked() { return true },

        desc() { return `First Energy Milestone, It's pretty good because it gives you 10x Points and 8x XP, also 3x Prestige Points, also unlock Energy upgrades.` },

        complete() {
            if (this.requires() && !this.isCompleted()) {
                player.Energy.Milestones[1] = true;
            }

            document.getElementById(this.html).style.backgroundColor = (this.isCompleted()) ? this.style.color : 'gray'
            document.getElementById(this.html).style.display = (this.isUnlocked()) ? 'block' : 'none'

            if (this.isCompleted()) document.getElementById(this.htmldesc).innerHTML = this.desc();
        },
    },

    2: {
        style: {
            color: "rgb(143, 143, 2)",
        },

        html: "EnergyMilestone2",
        htmldesc: "EnergyMilestone2desc",

        requires() { return player.Energy.total.gte(100) && player.Energy.Milestones[2] === false },
        isCompleted() { return player.Energy.Milestones[2] === true },

        isUnlocked() { return ENERGY_MILESTONES[1].isCompleted() },

        desc() { return `This milestone is a special one! Unlock Energy challenges and 1.35x Energy` },

        complete() {
            if (this.requires() && !this.isCompleted()) {
                player.Energy.Milestones[2] = true;
            }

            document.getElementById(this.html).style.backgroundColor = (this.isCompleted()) ? this.style.color : 'gray'
            document.getElementById(this.html).style.display = (this.isUnlocked()) ? 'block' : 'none'

            if (this.isCompleted()) document.getElementById(this.htmldesc).innerHTML = this.desc();
        },
    },

    3: {
        style: {
            color: "rgb(143, 143, 2)",
        },

        html: "EnergyMilestone3",
        htmldesc: "EnergyMilestone3desc",

        requires() { return player.Energy.total.gte(15000) && player.Energy.Milestones[3] === false },
        isCompleted() { return player.Energy.Milestones[3] === true },

        isUnlocked() { return ENERGY_MILESTONES[2].isCompleted() },

        desc() { return `Those tree upgrades are a bit useless... Boost Prestige Point gain based on Tree Upgrades! <br><br> Currently: ${format(this.effect())}x Prestige Points` },

        complete() {
            if (this.requires() && !this.isCompleted()) {
                player.Energy.Milestones[3] = true;
            }

            document.getElementById(this.html).style.backgroundColor = (this.isCompleted()) ? this.style.color : 'gray'
            document.getElementById(this.html).style.display = (this.isUnlocked()) ? 'block' : 'none'

            if (this.isCompleted()) document.getElementById(this.htmldesc).innerHTML = this.desc();
        },

        effect() {
            let exp = new OmegaNum(1.25)

            return new OmegaNum(1).add(player.tree_upgrader.upgrades.pow(exp))
        },
    }
}

function completeMilestones(loc) {
    for (let x in loc) {
        loc[x].complete()
    }
}