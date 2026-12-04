/***************************
     Paw Haven scripts
***************************/

// wait until the HTML is loaded, then run the code
document.addEventListener("DOMContentLoaded", () => {
  // check if the user turned on "reduce motion" on their computer or phone.
  // if yes, the carousels move with no animation.
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;


  /***************************
      click a side card
  ***************************/
  // When you click a side card (not the middle one), it moves to the middle.
  // We stop the click here, so the "View Details" pop-up does not open by mistake.
  // Only the middle card opens its pop-up.
  function clickSideCardToMove(swiper) {
    swiper.el.addEventListener(
      "click",
      (event) => {
        const slide = event.target.closest(".swiper-slide");

        // not a card, or it is already the middle card: do nothing special
        if (!slide || slide.classList.contains("swiper-slide-active")) {
          return;
        }

        // stop the pop-up from opening
        event.preventDefault();
        event.stopPropagation();

        // move this card to the middle
        // (in loop mode Swiper gives every card a number: data-swiper-slide-index)
        swiper.slideToLoop(Number(slide.dataset.swiperSlideIndex));
      },
      true // "true" = catch the click early, before Bootstrap sees it
    );
  }


  /***************************
        pets carousel
  ***************************/
  // The middle card is the main one, and the side cards are smaller (see styles.css).
  // We only have 3 pets, so the HTML has each pet 2 times (6 cards).
  // Loop needs more cards than we show, so it can go round and round with no empty side.
  if (document.querySelector(".pets-swiper")) {
    const petsSwiper = new Swiper(".pets-swiper", {
      slidesPerView: 1.35, // mobile: 1 card + a little of the side cards
      centeredSlides: true, // the active card is always in the middle
      initialSlide: 1, // start with Milo in the middle (like my Figma)
      spaceBetween: 8,
      loop: true, // never empty on the left or right
      speed: reduceMotion ? 0 : 400,
      keyboard: { enabled: true, onlyInViewport: true }, // left and right arrow keys work
      navigation: { prevEl: ".pets-prev", nextEl: ".pets-next" }, // my arrow buttons
      a11y: {
        enabled: true,
        prevSlideMessage: "Previous pet",
        nextSlideMessage: "Next pet",
        slideLabelMessage: "Pet card",
      },
      breakpoints: {
        768: { slidesPerView: 2, spaceBetween: 12 }, // tablet: 1 card + half cards on the sides
        992: { slidesPerView: 3, spaceBetween: 16 }, // desktop: 3 cards
      },
    });

    clickSideCardToMove(petsSwiper);
  }


  /***************************
        team carousel
  ***************************/
  // Mobile and tablet: a loop carousel, the same as the pets.
  // Desktop: no carousel. We turn Swiper off, and CSS shows the 3 cards in a row.
  const teamEl = document.querySelector(".team-swiper");

  if (teamEl) {
    const desktop = window.matchMedia("(min-width: 992px)");
    let teamSwiper = null;

    // turn the carousel on
    function startTeamCarousel() {
      teamSwiper = new Swiper(teamEl, {
        slidesPerView: 1.35,
        centeredSlides: true,
        initialSlide: 1, // start with Alex in the middle
        spaceBetween: 8,
        loop: true,
        speed: reduceMotion ? 0 : 400,
        keyboard: { enabled: true, onlyInViewport: true },
        navigation: { prevEl: ".team-prev", nextEl: ".team-next" },
        a11y: {
          enabled: true,
          prevSlideMessage: "Previous team member",
          nextSlideMessage: "Next team member",
          slideLabelMessage: "Team member card",
        },
        breakpoints: {
          768: { slidesPerView: 2, spaceBetween: 12 }, // tablet
        },
      });

      clickSideCardToMove(teamSwiper);
    }

    // turn the carousel off and remove its styles
    function stopTeamCarousel() {
      teamSwiper.destroy(true, true);
      teamSwiper = null;
    }

    // check the screen size and turn the carousel on or off
    function checkTeamCarousel() {
      if (desktop.matches && teamSwiper) {
        stopTeamCarousel();
      } else if (!desktop.matches && !teamSwiper) {
        startTeamCarousel();
      }
    }

    checkTeamCarousel(); // check when the page opens
    desktop.addEventListener("change", checkTeamCarousel); // check again when the screen size changes
  }


  /***************************
      coming soon pop-up
  ***************************/
  // Many buttons open the same "coming soon" pop-up.
  // Each button has a data-feature text, and we put that text into the pop-up.
  const comingSoon = document.getElementById("comingSoonModal");

  if (comingSoon) {
    comingSoon.addEventListener("show.bs.modal", (event) => {
      // event.relatedTarget = the button that was clicked
      const feature = event.relatedTarget?.dataset.feature || "This section";
      document.getElementById("comingSoonFeature").textContent = feature;
    });
  }


  /***************************
        contact form
  ***************************/
  // This is a demo form: we check the form, then show a thank-you message.
  // Nothing is really sent.
  const form = document.getElementById("contactForm");

  if (form) {
    const status = document.getElementById("formStatus");

    form.addEventListener("submit", (event) => {
      event.preventDefault(); // stop the page from reloading

      // if a field is empty or the email is wrong:
      // show the red messages (Bootstrap "was-validated") and go to the first wrong field
      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        form.querySelector(":invalid")?.focus();
        status.innerHTML = "";
        return;
      }

      // everything is OK: show the message and clear the form
      form.classList.remove("was-validated");
      status.innerHTML =
        '<div class="alert alert-success mb-0">Thank you! This is a demo form, so your message was not actually sent.</div>';
      form.reset();
    });
  }
});
