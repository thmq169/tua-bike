const hero_slide = document.querySelector('.hero-slide');
const slide_items = hero_slide.querySelectorAll('.slide');
let slide_index = 0;
let slide_play = true;
const slide_control_prev = hero_slide.querySelector('.slide-control-prev')
const slide_control_next = hero_slide.querySelector('.slide-control-next')
let slide_control_items = hero_slide.querySelectorAll('.slide-control-items')
const header = document.querySelector('.header')


showSlide = (index) => {
    hero_slide.querySelector('.slide.active').classList.remove('active');
    hero_slide.querySelector('.slide-control-items.active').classList.remove('active');
    slide_items[index].classList.add('active');
    slide_control_items[index].classList.add('active');
}

// next slide
nextSlide = () => {
    if(slide_index + 1 === slide_items.length) {

        slide_index = 0
    }
    else slide_index = slide_index + 1;
    
    showSlide(slide_index);
}

// prev slide
prevSlide = () => {
    if(slide_index - 1 < 0) {slide_index = slide_items.length - 1}
    else slide_index = slide_index - 1;
    
    showSlide(slide_index);
}

// pause slide
hero_slide.addEventListener('mouseover',() => slide_play = false)

// cancle pause slide
hero_slide.addEventListener('mouseleave',() => slide_play = true)

// control next slide
slide_control_next.addEventListener('click',() => nextSlide());

// control prev slide
slide_control_prev.addEventListener('click',() => prevSlide());

// add event slide control
slide_control_items.forEach((item,index) => {
    item.addEventListener('click',() => {
        showSlide(index)
        slide_index = index;
    });
})

setTimeout(() => slide_items[0].classList.add('active'),200)

// auto slide
setInterval(() => {
    if(!slide_play) return
    nextSlide();
}, 5000);

// scroll header
window.addEventListener('scroll', () => {
    if(document.body.scrollTop > 80 || document.documentElement.scrollTop > 80){
        header.classList.add('shrink')
    }
    else header.classList.remove('shrink')
})

// show element when scroll
window.addEventListener('scroll', scrollEvent )

function scrollEvent() {
    var scrollItems = document.querySelectorAll('.show-when-scroll')

    scrollItems.forEach((item,index) => {

        var windowHeight = window.innerHeight;
        var topItem = item.getBoundingClientRect().top;
        var distance = 200;

        if(topItem < windowHeight - distance){
            item.classList.add('show')
        }
    })

}