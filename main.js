let navbar = document.querySelector('#navbar');
let links = document.querySelectorAll('.nav-link');
let logoNavbar = document.querySelector('#logoNavbar');
let collapse = document.querySelector('#collapse');

window.addEventListener('scroll', () => {
    let scrolled = window.scrollY;

    if (scrolled > 0) {
        navbar.style.height = '90px';
        links.forEach((link) => {
            link.style.color = 'var(--white)';
        });
        logoNavbar.src = './media/logo-g.png';
    } else {
        navbar.style.height = '70px';
        links.forEach((link) => {
            link.style.color = 'var(--white)';
        });
        logoNavbar.src = './media/logo-g.png';
    }
});


//Chiamate Asincrone: setInterval(), clearInterval, setTimeout.

let firstNumber = document.querySelector('#firstNumber');
let secondNumber = document.querySelector('#secondNumber');
let thirdNumber = document.querySelector('#thirdNumber');

let confirm = true;

function createInterval(n, element, time){
    let counter = 0;

    let interval = setInterval(()=>{
    if(counter < n){
        counter++
        element.innerHTML = counter;
    }else{
        console.log('Adesso mi fermo');
        clearInterval(interval);
    }
}, time);

setTimeout( () => {
    confirm = true;
}, 8000);
}


//IntersectionObserver

let observer = new IntersectionObserver( (entries)=>{
    entries.forEach( (entry)=>{
        if(entry.isIntersecting && confirm){
            createInterval(100, firstNumber, 100);
            createInterval(210, secondNumber, 50);
            createInterval(320, thirdNumber, 20);
            confirm = false;
        }
    });
});

observer.observe(firstNumber);


let reviews = [
    {user: 'Mattia', description: 'Prodotti di buona fattura! Consiglio.', rank: 5},
    {user: 'Sofia', description: 'Brutta esperienza con la spedizione.', rank: 1},
    {user: 'Dayane', description: 'Prodotti di design validi.', rank: 3},
    {user: 'Sara', description: 'Consigliatissimo! Buon rapporto qualità-prezzo.', rank: 5},
]

let swiperWrapper = document.querySelector('.swiper-wrapper');

reviews.forEach((recensione) => {
    let div = document.createElement('div');
    div.classList.add('swiper-slide');
    div.innerHTML = `
    <div class="card-review">
        <p class="lead text-center">${recensione.description}</p>
        <p class="h4 text-center">${recensione.user}</p>
        <div class="d-flex justify-content-center star"></div>
    </div>
    `;
    swiperWrapper.appendChild(div);
});

let stars = document.querySelectorAll('.star');

stars.forEach((star, index) => {
    for (let i = 1; i <= reviews[index].rank; i++) {
        let icon = document.createElement('i');
        icon.classList.add('fa-solid', 'fa-star');
        star.appendChild(icon);
    }

    let difference = 5 - reviews[index].rank;

    for (let i = 1; i <= difference; i++) {
        let icon = document.createElement('i');
        icon.classList.add('fa-regular', 'fa-star');
        star.appendChild(icon);
    }
});





// Swiper (sempre dopo)

const swiper = new Swiper('.swiper', {
    effect: 'coverflow',
    grabCursor: true,
    centeredSlides: true,
    slidesPerView: 'auto',
    coverflowEffect: {
        rotate: 50,
        stretch: 0,
        depth: 100,
        modifier: 1,
        slideShadows: false,
    },
    pagination: {
        el: '.swiper-pagination',
    },
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
});