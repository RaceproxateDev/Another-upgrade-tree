const ENERGY_CHALLENGES = {
    1: {
        inChallenge() { return player.Energy.inChallenge === "The First Challenge" },
        requires() { return player.level.gte(35) },
        unlocked() { return true },
        enterexit() { 
            if (!this.inChallenge()) {
                player.Energy.inChallenge = "The First Challenge"
                RESETS.energy.reset(true, false)
            } else {
                this.complete()
                player.Energy.inChallenge = ""
            }
        },

        complete() {
            if (this.requires() && this.inChallenge()) {
                player.Energy.Challenges[1] = true
            }
        },

        isCompleted() { return player.Energy.Challenges[1] === true },

        htmlbtn: 'EnergyChallenge1',

        style: {
            colorcompleted: "lime",
            colornormal: "darkkhaki",
        }
    },

    2: {
        inChallenge() { return player.Energy.inChallenge === "Prestige Reduction" },
        requires() { return player.prestige.points.gte(1e16) },
        unlocked() { return TREE_UPGS['EN8'].isMax() },
        enterexit() { 
            if (!this.inChallenge()) {
                player.Energy.inChallenge = "Prestige Reduction"
                RESETS.energy.reset(true, false)
            } else {
                this.complete()
                player.Energy.inChallenge = ""
            }
        },

        complete() {
            if (this.requires() && this.inChallenge()) {
                player.Energy.Challenges[2] = true
            }
        },

        isCompleted() { return player.Energy.Challenges[2] === true },

        htmlbtn: 'EnergyChallenge2',

        style: {
            colorcompleted: "lime",
            colornormal: "darkkhaki",
        }
    }
}

function updateChallenges(loc) {
    for (let x in loc) {
        let c = loc[x]
        let cbtn = document.getElementById(c.htmlbtn);

        cbtn.style.display = c.unlocked() ? "block" : "none"
        cbtn.style.borderColor = c.inChallenge() ? "yellow" : c.isCompleted() ? c.style.colorcompleted : c.style.colornormal;
    }
}