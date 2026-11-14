const ENERGY_CHALLENGES = {
    1: {
        inChallenge() { return player.Energy.inChallenge === "The First Challenge" },
        requires() { return player.level.gte(35) },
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
    }
}

function updateChallenges(loc) {
    for (let x in loc) {
        let c = loc[x]
        let cbtn = document.getElementById(c.htmlbtn);

        cbtn.style.borderColor = c.inChallenge() ? "yellow" : c.isCompleted() ? c.style.colorcompleted : c.style.colornormal;
    }
}