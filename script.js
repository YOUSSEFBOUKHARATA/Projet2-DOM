const btn=document.getElementById("change-color-btn");
const box=document.getElementById("color-box");
function getRandomColor(){
    const randomColor = Math.floor(Math.random() * 16777215);

        return "#" + randomColor.toString(16).padStart(6, "0");
    
};
btn.addEventListener("click",()=>{
const c=getRandomColor()
box.style.backgroundColor=c
})