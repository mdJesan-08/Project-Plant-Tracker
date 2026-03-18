console.log("Hello from logicJs");

function getBtn(id)
{
    return document.getElementById(id);
}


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
const allBtn = getBtn("all");
const thriveBtn = getBtn("thriving");
const struggleBtn = getBtn("struggle");

console.log(allBtn,thriveBtn,struggleBtn);

makeSelected(thriveBtn);
makeSelected(allBtn);
makeSelected(struggleBtn);

