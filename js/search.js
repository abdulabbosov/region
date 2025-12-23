import countries from "./data.js";
import { UpdateUi } from "./updateUi.js";
let InputEl = document.querySelector(".input");
let SelectEl = document.querySelector("#region");


InputEl.addEventListener("input", (e)=> {
    console.log(e.target.value);
    let inputValue = e.target.value.trim()
    let filterArr = countries.filter(item=>{
        
        
        return item.name.toLocaleLowerCase().includes(inputValue.toLocaleLowerCase());
    });
    UpdateUi(filterArr);
});

SelectEl.addEventListener("change",(e)=> {
let res=e.target.value;
let filterArr = countries.filter(item=>item.region.toLocaleLowerCase()==res.toLocaleLowerCase());
UpdateUi(filterArr);

});