
    const slides = document.querySelector('.slides');
    const totalSlides = document.querySelectorAll('.slide').length;
    let index = 0;

    document.querySelector('.next').addEventListener('click', () => {
        index++;
        if(index >= totalSlides) index = 0;
        slides.style.transform = `translateX(-${index * 20}%)`;
    });

    document.querySelector('.prev').addEventListener('click', () => {
        index--;
        if(index < 0) index = totalSlides - 1;
        slides.style.transform = `translateX(-${index * 20}%)`;
    });


function scrollToMarine() {
    document.getElementById("marineSection").scrollIntoView({
        behavior: "smooth"
    });
}

