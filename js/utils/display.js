let allcontent = document.getElementsByClassName("content");

function showContent(contentid) {
    if (gamePaused === true) return;

    for (let i = 0; i < allcontent.length; i++) {
        allcontent[i].style.display = (allcontent[i].id === contentid) ? "block" : "none"
    }
}