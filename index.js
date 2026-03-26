

const swiper = new Swiper('.swiper', {
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
  loop: true,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },
  
});

// var navLinks = document.querySelector(".navLinks ul");
var navLinks = document.querySelector(".nav-bar ul");

function showMenu() {
  // document.querySelector(".nav-bar .logo").style.right = "9px";
  navLinks.style.top ="133px";
  document.querySelector(".search-bar").style.display = "none";
  document.querySelector(".close-bar").style.display = "block";
  // navLinks.style.display = "none";
}


function hideMenu() {
  // document.querySelector(".nav-bar .logo").style.right = "-200px";
  navLinks.style.top = "-690px";
  document.querySelector(".search-bar").style.display = "block";
  document.querySelector(".close-bar").style.display = "none";

}




