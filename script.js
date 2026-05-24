const willSee = document.querySelector(".bir");
const maybeSee = document.querySelector(".nomi");

 
function manSee(){
    maybeSee.innerHTML = willSee.value;
    

}
willSee.onclick = manSee;


const secondTry = document.querySelector(".ikki");
const oneAgain = document.querySelector(".kodi");
 
function manSee(){
    oneAgain.innerHTML = secondTry.value;
}
secondTry.onclick = manSee;











