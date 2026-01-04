let nextBut = document.getElementById('next');
let prevBut =document.getElementById('prev');
let carouselBut = document.querySelector('.carousel');
let listItemBut = document.querySelector('.carousel .list');
let thumbnailBut =  document.querySelector('.carousel .thumbnails');

nextBut.onclick = function () {
    showSlider('next');
}
prevBut.onclick = function (){
    showSlider('prev');
}


let timeRunning = 3000;
let autoTimeNext = 7000;
let runAutoRun;
let runTimeOut;

clearTimeout(runAutoRun);
    
    runAutoRun= setTimeout( ()=>{
        nextBut.click()
    }, autoTimeNext)

    
function showSlider(type) {
    let itemSlider = document.querySelectorAll('.carousel .list .item');
    let itemThumbnail = document.querySelectorAll('.carousel .thumbnails .item');

    if (type === 'next') {
        listItemBut.appendChild(itemSlider[0]);
        thumbnailBut.appendChild(itemThumbnail[0]);
        carouselBut.classList.add('next');
    }else{
        let positionLastItem = itemSlider.length - 1;
        listItemBut.prepend(itemSlider[positionLastItem]);
        thumbnailBut.prepend(itemThumbnail[positionLastItem]);
        carouselBut.classList.add('prev');
    }

    clearTimeout(runTimeOut);

    runTimeOut= setTimeout(
        ()=>{
            carouselBut.classList.remove('next');
            carouselBut.classList.remove('prev');
        },
        timeRunning
    )
 }

