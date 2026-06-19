const numEl = document.getElementById("num")
const btnEl = document.getElementById("btn")
const converT1 = document.getElementById("convert1")
const converT2 = document.getElementById("convert2")
const converT3 = document.getElementById("convert3")


btnEl.addEventListener("click", function(){
    const metre = `${numEl.value} metre = `
    const feet = `${numEl.value} feet =`
    converT1.textContent =`${metre}  ${  parseFloat(3.281).toFixed(2) * numEl.value} | ${feet} ${numEl.value * parseFloat(0.3048).toFixed(2)}`

    const litre = `${numEl.value} litre = `
    const gallons = `${numEl.value} gallons = `
    converT2.textContent =`${litre}  ${  parseFloat(0.264).toFixed(2) * numEl.value} | ${gallons} ${numEl.value * parseFloat(3.785).toFixed(2)}`

    const killo =  `${numEl.value} killo = `
    const pounds = `${numEl.value} pounds = `
    converT3.textContent =`${killo}  ${  parseFloat(2.204).toFixed(2) * numEl.value} | ${pounds} ${numEl.value * parseFloat(2.205).toFixed(2)}`


    

})