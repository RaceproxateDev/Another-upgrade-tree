const DIALOGUES = {
    1: {
        trigger() { return player.dialogues_triggered[1] === false },

        1: {
            name: "???",
            txt: "Hello, welcome to my incremental game...",
            next: 2,
        },
        2: {
            name: "???",
            txt: "Your mission is simple, reach true infinity.",
            next: 3,
        },
        3: {
            name: "???",
            txt: "If this feels too much, don't worry, I'm here to help you",
            next: 4,
        },
        4: {
            name: "???",
            txt: "Well, see you later",
            next: null,
        }
    },

    2: {
        trigger() { return TREE_UPGS[6].isMax() && player.dialogues_triggered[2] === false },

        1: {
            name: "???",
            txt: "this is getting boring already...",
            next: 2,
        },
        2: {
            name: "???",
            txt: "what if we add... Levels?",
            next: 3,
        },
        3: {
            name: "???",
            txt: "for now, they're useful for boosting point gain and adds variety to the game",
            next: 4,
        },
        4: {
            name: "???",
            txt: "let's keep that for now, see you later.",
            next: null,
        }
    },

    3: {
        trigger() { return TREE_UPGS[8].isMax() && player.dialogues_triggered[3] === false },

        1: {
            name: "???",
            txt: "damn, this is also getting boring...",
            next: 2,
        },
        2: {
            name: "???",
            txt: "if we want to reach true infinity, we must sacrifice for power...",
            next: 3,
        },
        3: {
            name: "???",
            txt: "what if we add a reset layer, you know, you reset for a currency and you can buy more things to get power and repeat...",
            next: 4,
        },
        4: {
            name: "???",
            txt: "well, repeating the same of resetting and rebuying is also boring, so I will add more upgrades in the main tree...",
            next: 5,
        },
        5: {
            name: "???",
            txt: "and... that's it for now, see you later...",
            next: null,
        }
    },

    4: {
        trigger() { return TREE_UPGS['P6'].isMax() && player.dialogues_triggered[4] === false },

        1: {
            name: "???",
            txt: "Oh! You progressed a lot, well... Doesn't buying upgrades feel repetitive?",
            next: 2,
        },
        2: {
            name: "???",
            txt: "Hmmm... I know what to do... Automation!",
            next: 3,
        },
        3: {
            name: "???",
            txt: "I will add Automation upgrades in the tree and you spend currencies, reach levels... to unlock them.",
            next: 4,
        },
        4: {
            name: "???",
            txt: "It will automate Point and Level upgrades for now, see you later.",
            next: 5,
        },
        5: {
            name: "????",
            txt: "Oh, he is doing it again...",
            next: 6,
        },
        6: {
            name: "????",
            txt: "He's using you to test if you can reach the supposed 'True Infinity', I tried to tell him that this was not possible...",
            next: 7,
        },
        7: {
            name: "????",
            txt: "He never listens me. I think he wants you trapped here for eternity...",
            next: 8,
        },
        8: {
            name: "????",
            txt: "I wouldn't trust him if I were you...",
            next: null,
        }
    },

    5: {
        trigger() { return player.points.gte(1e9) && player.dialogues_triggered[5] === false },

        1: {
            name: "???",
            txt: "Interesting, you reached 1e9 Points, with those upgrades it's fast and I think it's also unbalanced.",
            next: 2,
        },
        2: {
            name: "???",
            txt: "For now I will add softcaps, just a small reduction, nothing more.",
            next: 3,
        },
        3: {
            name: "???",
            txt: "That's it for now, I will also put softcaps on other currencies.",
            next: null,
        }
    }
}

let current = null
let cline = null
let cid = null

let isChat = false
let charindx = 0
let typingInterval = null

function startDialogue(dialogueId) {
    let d = DIALOGUES[dialogueId];

    gamePaused = true;

    if (current !== null) return;

    if (!d || !d.trigger()) return;

    current = d;
    cline = 1;
    cid = dialogueId;

    document.getElementById("dialogueBox").style.display = "block";

    showDialogLine();
}

function showDialogLine() {
    let line = current[cline];

    document.getElementById("DialogueName").textContent = line.name

    let alltxt = document.getElementById("DialogueTxt")
    alltxt.textContent = ""

    charindx = 0
    isChat = true

    clearInterval(typingInterval)

    typingInterval = setInterval(() => {
        alltxt.textContent += line.txt[charindx]
        charindx++

        if (charindx >= line.txt.length) {
            clearInterval(typingInterval)
            isChat = false
        }
    }, 100)
}

function nextDialogLine() {
    let line = current[cline]

    if (line.next === null) {
        player.dialogues_triggered[cid] = true;
        endDialogue(); 
        return;
    }

    if (isChat) {
        clearInterval(typingInterval)
        document.getElementById("DialogueTxt").textContent = current[cline].txt;

        isChat = false;
        return;
    }

    cline = line.next
    showDialogLine();
}

function endDialogue() {
    current = null;
    cline = null;
    cid = null;

    clearInterval(typingInterval);
    isChat = false;

    gamePaused = false;

    document.getElementById("dialogueBox").style.display = "none";
}

function updateDialogues() {
    if (current === null) {
        for (let x in DIALOGUES) {
            if (DIALOGUES[x].trigger()) {
                startDialogue(x);
                break;
            }
        }
    }
}