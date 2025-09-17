const swiper = new Swiper('.mySwiper', {
  autoplay: {
    delay: 7000,
    disableOnInteraction: false,
  },
  speed: 900,
  loop: true,
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  pagination: {
    el: '.swiper-pagination', 
    clickable: true,          
  },
});