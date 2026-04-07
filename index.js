let scorH = document.getElementById("scoreH")
let scorG = document.getElementById("scoreG")
let homePts = 0
let guestPts = 0
function newgame() {   
    scorH.textContent= 0
    scorG.textContent= 0 
}


function hm1() {
    homePts +=1
    updateScores()
}
function hm2() {
    homePts +=2
    updateScores()
}
function hm3() {
    homePts +=3
    updateScores()
}
function gs1() {
    guestPts +=1
    updateScores()
}
function gs2() {
   guestPts +=2
    updateScores()
}
function gs3() {
    guestPts +=3
    updateScores()
}
console.log(homePts)
function updateScores() {
    scorH.textContent = homePts
    scorG.textContent = guestPts
}
