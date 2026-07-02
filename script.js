const backgrounds = [
    "linear-gradient(135deg, #f6c38b 0%, #f5b97b 30%, #efb277 60%, #e7a76d 100%)",
    "linear-gradient(135deg, #d9d9d9 0%, #bdbdbd 30%, #9e9e9e 60%, #757575 100%)",
    "linear-gradient(135deg, #7dd87d 0%, #4caf50 30%, #2e7d32 60%, #1b5e20 100%)",
    "linear-gradient(135deg, #ff6b6b 0%, #ff4d4d 30%, #e53935 60%, #b71c1c 100%)"

];

const swiper = new Swiper(".mySwiper", {
    loop: true,
    speed: 700,

    navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
    },

    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },

    on: {
        init: function () {
            document.body.style.background = backgrounds[this.realIndex];
        },

        slideChange: function () {
            document.body.style.background = backgrounds[this.realIndex];
        }
    }
});