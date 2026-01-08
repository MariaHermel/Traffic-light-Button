let arrayColors = ['btn-warning', 'btn-success', 'btn-danger']
let currentIndex = 0
 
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
