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
            txt: "Uhh... I know what to do... Automation!",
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
    },

    6: {
        trigger() { return TREE_UPGS['lvl4'].isMax() && player.dialogues_triggered[6] === false },

        1: {
            name: "???",
            txt: "I think it's time... for the next reset layer.",
            next: 2,
        },
        2: {
            name: "???",
            txt: "Well... you reached level 25 and you progressed a lot.",
            next: 3,
        },
        3: {
            name: "???",
            txt: "This next reset layer will be called... 'Upgrade'",
            next: 4,
        },
        4: {
            name: "???",
            txt: "Or more specifically 'Upgrade your tree'",
            next: 5,
        },
        5: {
            name: "???",
            txt: "This reset won't be like you reset for a currency, it'll be more like a reset count, you reset and it gives you a reward... like milestones.",
            next: 6,
        },
        6: {
            name: "???",
            txt: "I implemented it, well, this is for now, see you later...",
            next: 7,
        },
        7: {
            name: "????",
            txt: "He added what? softcaps? see what I meant when I said that you will be trapped for eternity?",
            next: 8,
        },
        8: {
            name: "????",
            txt: "This is unfair to me, oh and my name? well u can call me user01",
            next: 9,
        },
        9: {
            name: "user01",
            txt: "I will try to help you with that new reset layer that he made... I will add boosts that weaken his softcap thing, I hope he doesn't see me",
            next: 10,
        },
        10: {
            name: "user01",
            txt: "Also, you know what? I know what will happen next, he will add 'that upgrade'",
            next: 11,
        },
        11: {
            name: "user01",
            txt: "what's that 'upgrade' you may ask? well... It's part of this game's core and that upgrade activates it",
            next: 12,
        },
        12: {
            name: "user01",
            txt: "The core will give him powers and it will be a complete chaos...",
            next: 13,
        },
        13: {
            name: "user01",
            txt: "After he gets all the power... he will betray you, just don't activate it",
            next: 14,
        },
        14: {
            name: "user01",
            txt: "That's it for now, goodbye",
            next: null,
        }
    },

    7: {
        trigger() { return UPG_TREE_MILESTONES[6].isCompleted() && player.dialogues_triggered[7] === false },

        1: {
            name: "???",
            txt: "It was fun? well whatever, we can't rely on implementing more and more milestones.",
            next: 2,
        },
        2: {
            name: "???",
            txt: "Uhhh... Milestones were fun and great, same as buying tree upgrades, so... what if we combine both?",
            next: 3,
        },
        3: {
            name: "???",
            txt: "this time I've got an idea for the name: 'Energy', what a great name...",
            next: 4,
        },
        4: {
            name: "???",
            txt: "Also while you were doing the upgrade resets, I thought of 1 thing: 'Challenges', a very fun way to make the game harder and achieve goals, then get rewards for it!",
            next: 5,
        },
        5: {
            name: "???",
            txt: "that's a very cool idea but that will be unlocked with an energy milestone.",
            next: 6,
        },
        6: {
            name: "???",
            txt: "and last but not least, we've got energy upgrades, these will have very great boosts!",
            next: 7,
        },
        7: {
            name: "???",
            txt: "well, for now, that's all... see you later.",
            next: null,
        }
    },

    8: {
        trigger() { return TREE_UPGS['EN13'].isMax() && player.dialogues_triggered[8] === false && false },

        1: {
            name: "???",
            txt: "Well, you progressed a lot, it's time for me to present to you a new layer.",
            next: 2,
        },
        2: {
            name: "???",
            txt: "It's not the next layer, it's a side layer.",
            next: 3,
        },
        3: {
            name: "???",
            txt: "this side layer will reset all your energy and perform an energy reset.",
            next: 4,
        },
        4: {
            name: "???",
            txt: "this reset will contain more milestones, but another type...",
            next: 5,
        },
        5: {
            name: "???",
            txt: "Oh! Boosts, you reach a certain amount and it boosts a currency based on your power...",
            next: 6,
        },
        6: {
            name: "???",
            txt: "Also, power gain will be based on Energy and power will be useful for the next layer.",
            next: 7,
        },
        7: {
            name: "???",
            txt: "Well, that's it for all, see you later.",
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

    if (!d || d.trigger() === false) return;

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