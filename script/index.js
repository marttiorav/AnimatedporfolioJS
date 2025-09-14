const btnBurger = document.querySelector('.burger');
const menuHam = document.querySelector('.ham');
const menuLinks = document.querySelectorAll('.ham a')
const frameGallery = document.querySelector('#frameGallery');
const galleryText = document.querySelector('.wrapper span');
const images = ['esipilt.png',
                'Nimetu kujundus (4).png',
                'Nimetu kujundus (5).png', 
                'Nimetu kujundus (8).png', 
                'Nimetu kujundus (10).png', 
                'koodiorav.weebly.com_ (2).png'
            ];

let currentGalleryIndex = 0;

frameGallery.addEventListener('click', () => {
    currentGalleryIndex++;
    if (currentGalleryIndex >= images.length) currentGalleryIndex = 0;
    
    frameGallery.src ='logo/' + images[currentGalleryIndex];

    if (currentGalleryIndex === 0) {
        galleryText.style.display = 'inline';
        }else{
            galleryText.style.display = 'none';
        }
    

});

btnBurger.addEventListener('click', ()=> {
    menuHam.classList.toggle('active');
});


document.addEventListener('click', (event)=>{
    if(!menuHam.contains(event.target) &&!btnBurger.contains(event.target)) {
        menuHam.classList.remove('active');
    }
});

menuLinks.forEach((link)=>{
    
    link.addEventListener('click', ()=> {
        menuHam.classList.remove('active');
    })

});