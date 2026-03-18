console.log("Hello from logicJs");

// getting element
function getEle(id)
{
    return document.getElementById(id);
}

// make selected
function makeSelected(id)
{
    id.addEventListener("click",function(){
        // initially make everyone green
        allBtn.classList.add("btn-success");
        thriveBtn.classList.add("btn-success");
        struggleBtn.classList.add("btn-success");

        id.classList.remove("btn-success");
        id.classList.add("btn-neutral");

    })

}


function showTotalCnt(){
    const totalCnt = getEle("total-cnt");
    const allCard = getEle("all-cards");
    totalCnt.innerText = allCard.children.length;

}

// getting the buttons
const allBtn = getEle("all");
const thriveBtn = getEle("thriving");
const struggleBtn = getEle("struggle");



// button toggling
makeSelected(thriveBtn);
makeSelected(allBtn);
makeSelected(struggleBtn);

// showing total cnt
showTotalCnt();







