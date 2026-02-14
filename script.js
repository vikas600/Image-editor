let filters={
    brightness:{
        value:100,
        min:0,
        max:200,
        unit:"%",
    },
    contrast:{
        value:100,
        min:0,
        max:200,
        unit:"%",
        
    },
    saturation:{
        value:100,
        min:0,
        max:200,
        unit:"%",
        
    },
    opacity:{
        value:100,
        min:0,
        max:100,
        unit:"%",
    },
    hueRotation:{
        value:0,
        min:0,
        max:360,
        unit:"deg",

    },
    grayscale:{
        value:0,
        min:0,
        max:100,
        unit:"%",
        
    },
    sepia:{
        value:0,
        min:0,
        max:100,
        unit:"%",},
    invert:{
        value:0,
        min:0,
        max:100,
        unit:"%",
    },
    blur:{
        value:0,
        min:0,
        max:20,
        unit:"px",
    },
}

const imageCanvas=document.querySelector("#image-canvas");
const imgInput=document.querySelector("#image-input");
const ctx=imageCanvas.getContext("2d");
const resetBtn=document.querySelector("#reset-btn");
const downloadBtn=document.querySelector("#download-btn");
const presetContainer=document.querySelector(".presets");
let file=null;
let image=null;

const filtersContainer=document.querySelector(".filters");


function createFilterElement(name,unit="%",value,min,max){

    const div=document.createElement("div");
    div.classList.add("filter");
    const input=document.createElement("input");
    input.type="range";
    input.name=name;
    input.id=name;
    input.min=min;
    input.max=max;
    input.value=value;

    const p=document.createElement("p");
    p.textContent=name[0].toUpperCase()+name.slice(1);
    div.appendChild(p);
    div.appendChild(input);

    input.addEventListener("input",(e)=>{
        filters[name].value=e.target.value;
        applyFilters();
        
        
    })
    return div;

}
function createFilters(){

    Object.keys(filters).forEach(key=>{
        
        const filterElement=createFilterElement(key,filters[key].unit,filters[key].value,filters[key].min,filters[key].max);
        filtersContainer.appendChild(filterElement);
    
    })
}

createFilters();

imgInput.addEventListener("change",(e)=>{

    file=e.target.files[0];
    const imagePlaceholder=document.querySelector(".placeholder");
    imageCanvas.style.display="block";
    imagePlaceholder.style.display="none";
    
    const img=new Image();
    img.src=URL.createObjectURL(file);
    img.onload=()=>{
        image=img;
        imageCanvas.width=img.width;
        imageCanvas.height=img.height;
       
        ctx.drawImage(img,0,0);
    }
    
})


function applyFilters(){
   ctx.clearRect(0,0,imageCanvas.width,imageCanvas.height);
  ctx.filter=`brightness(${filters.brightness.value}${filters.brightness.unit})
contrast(${filters.contrast.value}${filters.contrast.unit})
saturate(${filters.saturation.value}${filters.saturation.unit}) 
opacity(${filters.opacity.value}${filters.opacity.unit})
hue-rotate(${filters.hueRotation.value}${filters.hueRotation.unit})
grayscale(${filters.grayscale.value}${filters.grayscale.unit})
sepia(${filters.sepia.value}${filters.sepia.unit})
invert(${filters.invert.value}${filters.invert.unit})
blur(${filters.blur.value}${filters.blur.unit})
`;
   ctx.drawImage(image,0,0); 
}


resetBtn.addEventListener("click",()=>{
    filters={
    brightness:{
        value:100,
        min:0,
        max:200,
        unit:"%",
    },
    contrast:{
        value:100,
        min:0,
        max:200,
        unit:"%",
        
    },
    saturation:{
        value:100,
        min:0,
        max:200,
        unit:"%",
        
    },
    opacity:{
        value:100,
        min:0,
        max:100,
        unit:"%",
    },
    hueRotation:{
        value:0,
        min:0,
        max:360,
        unit:"deg",

    },
    grayscale:{
        value:0,
        min:0,
        max:100,
        unit:"%",
        
    },
    sepia:{
        value:0,
        min:0,
        max:100,
        unit:"%",},
    invert:{
        value:0,
        min:0,
        max:100,
        unit:"%",
    },
    blur:{
        value:0,
        min:0,
        max:20,
        unit:"px",
    },
    }
    applyFilters();
    filtersContainer.innerHTML="";
    createFilters();
})

downloadBtn.addEventListener("click",()=>{
    const link=document.createElement("a");
    link.download="edited-image.png";
    link.href=imageCanvas.toDataURL();
    link.click();
})


// PRESETS OBJECT
const presets = {
    drama: {
        brightness: 90,
        contrast: 140,
        saturation: 120,
        opacity: 100,
        hueRotation: 0,
        grayscale: 0,
        sepia: 10,
        invert: 0,
        blur: 0
    },

    vintage: {
        brightness: 105,
        contrast: 85,
        saturation: 90,
        opacity: 100,
        hueRotation: 10,
        grayscale: 10,
        sepia: 40,
        invert: 0,
        blur: 0
    },

    oldschool: {
        brightness: 95,
        contrast: 75,
        saturation: 70,
        opacity: 100,
        hueRotation: 0,
        grayscale: 30,
        sepia: 60,
        invert: 0,
        blur: 1
    },

    sunset: {
        brightness: 110,
        contrast: 110,
        saturation: 130,
        opacity: 100,
        hueRotation: 15,
        grayscale: 0,
        sepia: 25,
        invert: 0,
        blur: 0
    },

    cool: {
        brightness: 100,
        contrast: 120,
        saturation: 90,
        opacity: 100,
        hueRotation: 200,
        grayscale: 0,
        sepia: 0,
        invert: 0,
        blur: 0
    },

    bw: {
        brightness: 100,
        contrast: 140,
        saturation: 0,
        opacity: 100,
        hueRotation: 0,
        grayscale: 100,
        sepia: 0,
        invert: 0,
        blur: 0
    },

    pop: {
        brightness: 110,
        contrast: 130,
        saturation: 160,
        opacity: 100,
        hueRotation: 0,
        grayscale: 0,
        sepia: 0,
        invert: 0,
        blur: 0
    }
};


Object.keys(presets).forEach(presetName=>{
    const presetBtn=document.createElement("button");
    presetBtn.classList.add("btn");
    presetBtn.textContent=presetName[0].toUpperCase()+presetName.slice(1);
    presetContainer.appendChild(presetBtn);

    presetBtn.addEventListener("click",()=>{
        const preset=presets[presetName];
        
        Object.keys(preset).forEach(filterName=>{
            filters[filterName].value=preset[filterName];
            
        })
        applyFilters();
        filtersContainer.innerHTML="";
        createFilters();
    
    })
})

