let arrayColors = ['btn-warning', 'btn-success', 'btn-danger']
let currentIndex = 0
let intervalID
let isrunning = false
 
function changeColor(){
    const btn = document.getElementById('trafficlight')
   
    btn.classList.remove(arrayColors[currentIndex])
    if(currentIndex < arrayColors.length - 1){
        currentIndex++
    } else {
        currentIndex = 0
    }    
    btn.classList.add(arrayColors[currentIndex])
}
function autoChangeColor(){
    if (!isrunning){
    intervalID = setInterval(changeColor, 10000)
    isrunning = true
    } else {
        clearInterval(intervalID)
        isrunning = false
        intervalID = null
    }
}