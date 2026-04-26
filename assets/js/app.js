const bgColor = document.getElementById('selectedColor')
function onColorChange(eve){
    let selectedColor = eve.target.value
    const allDivs = [...document.querySelectorAll('.all')]
    allDivs.forEach(div => {
        div.classList.add('d-none')
    })

const selectedDivs = [...document.querySelectorAll('.' +selectedColor)]
selectedDivs.forEach(d => {
    return d.classList.remove('d-none')
})
}
bgColor.addEventListener('change', onColorChange)