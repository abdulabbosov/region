
import countries from "./data.js";

let UiEl = document.querySelector(".countries");

export function UpdateUi(arr) {
  UiEl.innerHTML  = ""
    arr.forEach(item => {
    
      
        

        let  {flag,name,population,region , capital} = item;

        
        UiEl.innerHTML  += `
        
  <li class="country" data-id="$ {item.id}">
  <img src = "${flag || name}" alt=" ${name} />
  <div class="country__intro">
    <h4 class="name"> ${name}</h4>
    <p>Population: <span> ${population}</span></p>
    <p>Region: <span class="region"> ${region}</span></p>
    <p>Capital: <span>  ${capital}</span></p>
  </div>
</li>`;
    });
}
  
UpdateUi(countries);