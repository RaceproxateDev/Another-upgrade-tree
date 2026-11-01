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
            txt: "If this feels too much, don't worry, i'm here to help you",
            next: 4,
        },
        4: {
            name: "???",
            txt: "Well, see you later",
            next: null,
        }
    }
}

let current = null
let cline = null

function startDialogue(dialogueId) {
    let d = DIALOGUES[dialogueId];

    if (current !== null) return;

    if (!d || !d.trigger()) return;

    current = d;
    cline = 1;

    document.getElementById("dialogueBox").style.display = "block";

    showDialogLine();
}

function showDialogLine() {
    let line = current[cline];

    document.getElementById("DialogueName").textContent = line.name
    document.getElementById("DialogueTxt").textContent = line.txt
}

function nextDialogLine() {
    let line = current[cline]

    if (line.next === null) {
        player.dialogues_triggered[current] = true;
        endDialogue(); 
        return;
    }

    cline = line.next
    showDialogLine();
}

function endDialogue() {
    current = null;
    cline = null;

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