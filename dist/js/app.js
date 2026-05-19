/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ([
/* 0 */,
/* 1 */
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "burgerMenu": () => (/* binding */ burgerMenu),
/* harmony export */   "isWebp": () => (/* binding */ isWebp),
/* harmony export */   "phoneMask": () => (/* binding */ phoneMask),
/* harmony export */   "popups": () => (/* binding */ popups)
/* harmony export */ });
/*---------------------------------------------------------------------------
Проверка WebP
---------------------------------------------------------------------------*/
function isWebp() {
   function testWebP(callback) {
      const webP = new Image();
      webP.onload = webP.onerror = function () {
         callback(webP.height === 2);
      };
      webP.src =
         "data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAACyAgCdASoCAAIALmk0mk0iIiIiIgBoSygABc6WWgAA/veff/0PP8bA//LwYAAA";
   }

   testWebP(function (support) {
      document.body.classList.add(support ? "webp" : "no-webp");
   });
}


/*---------------------------------------------------------------------------
Маска телефона
---------------------------------------------------------------------------*/
function phoneMask() {
   document.addEventListener("DOMContentLoaded", () => {
      document.querySelectorAll("input.tel-mask").forEach((input) => {
         let keyCode;
         function mask(event) {
            event.keyCode && (keyCode = event.keyCode);
            let pos = this.selectionStart;
            if (pos < 3) event.preventDefault();
            let matrix = "+7 (___) ___ __ __",
               i = 0,
               val = this.value.replace(/\D/g, ""),
               new_value = matrix.replace(/[_\d]/g, (a) =>
                  i < val.length ? val.charAt(i++) : a
               );
            i = new_value.indexOf("_");
            if (i !== -1) {
               i < 5 && (i = 3);
               new_value = new_value.slice(0, i);
            }
            let reg = matrix
               .substr(0, this.value.length)
               .replace(/_+/g, (a) => `\\d{1,${a.length}}`)
               .replace(/[+()]/g, "\\$&");
            reg = new RegExp("^" + reg + "$");
            if (!reg.test(this.value) || this.value.length < 5 || (keyCode > 47 && keyCode < 58)) {
               this.value = new_value;
            }
            if (event.type === "blur" && this.value.length < 5) this.value = "";
         }

         input.addEventListener("input", mask);
         input.addEventListener("focus", mask);
         input.addEventListener("blur", mask);
         input.addEventListener("keydown", mask);
      });
   });
}


/*---------------------------------------------------------------------------
Бургер меню
---------------------------------------------------------------------------*/
function burgerMenu() {
   document.addEventListener("DOMContentLoaded", () => {
      const menuIcon = document.querySelector(".menu__icon");
      const menuBody = document.querySelector(".menu__body");
      const body = document.body;
      const menuBodyClose = document.querySelector(".menu__body-close");
      const toggles = document.querySelectorAll(".menu__toggle");

      const isTouch = window.matchMedia("(hover: none)").matches;
      const animationDuration = 500;

      if (!menuIcon || !menuBody) return;

      const closeMenu = () => {
         menuIcon.classList.remove("active");
         menuBody.classList.remove("active");
         body.classList.remove("no-scroll");

         // закрываем все сабменю
         toggles.forEach((toggle) => {
            const submenu = toggle.nextElementSibling;
            if (submenu && submenu.classList.contains("menu__submenu")) {
               toggle.classList.remove("active");
               submenu.classList.remove("show");
            }
         });
      };

      const openSubmenu = (toggle) => {
         const submenu = toggle.nextElementSibling;
         if (!submenu || !submenu.classList.contains("menu__submenu")) return;

         toggle.classList.add("active");
         submenu.classList.add("show");
      };

      const closeSubmenu = (toggle) => {
         const submenu = toggle.nextElementSibling;
         if (!submenu || !submenu.classList.contains("menu__submenu")) return;

         toggle.classList.remove("active");
         submenu.classList.remove("show");
      };

      const toggleSubmenu = (toggle) => {
         const submenu = toggle.nextElementSibling;
         if (!submenu || !submenu.classList.contains("menu__submenu")) return;

         const isActive = toggle.classList.contains("active");

         if (isActive) {
            closeSubmenu(toggle);
         } else {
            openSubmenu(toggle);
         }
      };

      // Бургер
      menuIcon.addEventListener("click", () => {
         menuIcon.classList.toggle("active");
         menuBody.classList.toggle("active");
         body.classList.toggle("no-scroll");
      });

      // Сабменю
      toggles.forEach((toggle) => {
         const parent = toggle.closest(".has-submenu");

         // desktop hover
         if (!isTouch && parent) {
            parent.addEventListener("mouseenter", () => {
               openSubmenu(toggle);
            });

            parent.addEventListener("mouseleave", () => {
               closeSubmenu(toggle);
            });
         }

         // click (mobile + fallback)
         toggle.addEventListener("click", (e) => {
            e.preventDefault();

            if (isTouch) {
               toggleSubmenu(toggle);
            }
         });
      });

      // закрытие по ссылке
      menuBody.addEventListener("click", (e) => {
         const link = e.target.closest("a");

         if (link) {
            e.preventDefault();

            closeMenu();

            setTimeout(() => {
               window.location.href = link.href;
            }, animationDuration);
         }
      });

      if (menuBodyClose) {
         menuBodyClose.addEventListener("click", closeMenu);
      }

      // клик вне меню
      document.addEventListener("click", (e) => {
         if (!menuBody.contains(e.target) && !menuIcon.contains(e.target)) {
            closeMenu();
         }
      });
   });
}



/*---------------------------------------------------------------------------
Попапы
---------------------------------------------------------------------------*/
/*---------------------------------------------------------------------------
Попапы + субпопапы
---------------------------------------------------------------------------*/

function popups() {
   if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", initPopups);
   } else {
      initPopups();
   }
}

function initPopups() {
   const POPUP_SELECTOR = ".popup";
   const SUBPOPUP_SELECTOR = ".subpopup";

   const OPEN_POPUP_BTN = ".open-popup";
   const OPEN_SUBPOPUP_BTN = ".open-subpopup";

   const ACTIVE_CLASS = "show";
   const BODY_POPUP_CLASS = "popup-opened";
   const BODY_SUB_CLASS = "subpopup-opened";

   let activePopupButton = null;

   // =========================
   // OPEN POPUP / SUBPOPUP
   // =========================
   document.addEventListener("click", (e) => {
      // -------- SUBPOPUP --------
      const subBtn = e.target.closest(OPEN_SUBPOPUP_BTN);
      if (subBtn) {
         e.preventDefault();
         e.stopPropagation();
         e.stopImmediatePropagation();

         const subId = subBtn.dataset.subpopup;
         const subpopup = document.getElementById(subId);

         if (!subpopup) return;

         openSubpopup(subpopup);
         return;
      }

      // -------- POPUP --------
      const button = e.target.closest(OPEN_POPUP_BTN);
      if (!button) return;

      e.preventDefault();
      e.stopPropagation();

      const popupId = button.dataset.popup;
      if (!popupId) return;

      const popup = document.getElementById(popupId);
      if (!popup) return;

      const currentPopup = document.querySelector(
         `${POPUP_SELECTOR}.${ACTIVE_CLASS}`
      );

      if (activePopupButton === button && currentPopup) {
         closePopup(currentPopup);
         return;
      }

      if (currentPopup) {
         closePopup(currentPopup);
      }

      openPopup(popup, button);
   });

   // =========================
   // CLOSE POPUP / SUBPOPUP
   // =========================
   document.addEventListener("click", (e) => {
      // SUBPOPUP close
      const openSub = document.querySelector(
         `${SUBPOPUP_SELECTOR}.${ACTIVE_CLASS}`
      );

      if (openSub) {
         const isCloseBtn = e.target.closest(".subpopup__close");
         const isInside = e.target.closest(".subpopup__body");

         if (isCloseBtn || !isInside) {
            closeSubpopup(openSub);
            return;
         }
      }

      // POPUP close
      const openPopup = document.querySelector(
         `${POPUP_SELECTOR}.${ACTIVE_CLASS}`
      );

      if (!openPopup) return;

      if (e.target.closest(OPEN_POPUP_BTN)) return;

      const isCloseBtn = e.target.closest(".popup__close");
      const isInside = e.target.closest(".popup__body");

      if (isCloseBtn || !isInside) {
         closePopup(openPopup);
      }
   });

   // =========================
   // ESC KEY
   // =========================
   document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;

      const openSub = document.querySelector(
         `${SUBPOPUP_SELECTOR}.${ACTIVE_CLASS}`
      );

      if (openSub) {
         closeSubpopup(openSub);
         return;
      }

      const openPopup = document.querySelector(
         `${POPUP_SELECTOR}.${ACTIVE_CLASS}`
      );

      if (openPopup) {
         closePopup(openPopup);
      }
   });

   // =========================
   // HELPERS POPUP
   // =========================
   function openPopup(popup, button) {
      popup.classList.add(ACTIVE_CLASS);
      document.body.classList.add(BODY_POPUP_CLASS);

      if (button) {
         button.classList.add("active");
         activePopupButton = button;
      }
   }

   function closePopup(popup) {
      popup.classList.remove(ACTIVE_CLASS);
      document.body.classList.remove(BODY_POPUP_CLASS);

      if (activePopupButton) {
         activePopupButton.classList.remove("active");
         activePopupButton = null;
      }
   }

   // =========================
   // HELPERS SUBPOPUP
   // =========================
   function openSubpopup(subpopup) {
      subpopup.classList.add(ACTIVE_CLASS);
      document.body.classList.add(BODY_SUB_CLASS);
   }

   function closeSubpopup(subpopup) {
      subpopup.classList.remove(ACTIVE_CLASS);
      document.body.classList.remove(BODY_SUB_CLASS);
   }
}

/***/ })
/******/ 	]);
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
var __webpack_exports__ = {};
// This entry need to be wrapped in an IIFE because it need to be isolated against other modules in the chunk.
(() => {
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _modules_functions_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(1);


_modules_functions_js__WEBPACK_IMPORTED_MODULE_0__.burgerMenu();
_modules_functions_js__WEBPACK_IMPORTED_MODULE_0__.popups();
_modules_functions_js__WEBPACK_IMPORTED_MODULE_0__.phoneMask();


/*========================================================================== 
Reviews slider
============================================================================*/
let reviewsSlider = null;

function initReviewsSlider() {
   if (reviewsSlider) reviewsSlider.destroy(true);

   reviewsSlider = new Splide('.reviews__slider', {
      perPage: 1,
      gap: 20,
      pagination: true,
      arrows: true,
   });

   reviewsSlider.mount();
}

/*==========================================================================
Certificates slider
============================================================================*/
let certificatesSlider = null;

function initCertificatesSlider() {
   if (certificatesSlider) certificatesSlider.destroy(true);

   certificatesSlider = new Splide('.certificates__slider', {
      perPage: 3,
      perMove: 3,
      gap: 20,
      pagination: true,
      arrows: true,
      breakpoints: {
         767: {
            perPage: 2,
            gap: 10,
         },
         480: {
            perPage: 2,
            gap: 15,
         },
      },
   });

   certificatesSlider.mount();
}

/*==========================================================================
GLightbox
============================================================================*/
let lightbox = null;

function initGalleries() {
   if (typeof GLightbox !== 'undefined') {
      if (lightbox) {
         lightbox.destroy();
      }

      lightbox = GLightbox({
         selector: '.glightbox'
      });
   } else {
      console.warn('GLightbox не загружен');
   }
}

/*==========================================================================
Anchor links 
============================================================================*/
function initAnchorActive() {
   const links = document.querySelectorAll('a[href^="#"]:not([href="#"])');
   const subLinks = document.querySelectorAll('.menu__sublink');
   const toggles = document.querySelectorAll('.menu__toggle');

   const courseIds = [
      '#obshchiy-kurs-a2',
      '#obshchiy-kurs-b1',
      '#obshchiy-kurs-b2',
      '#listening-course',
      '#speaking-course',
      '#grammar-course',
      '#podgotovka-k-ege',
      '#podgotovka-k-oge',
      '#neftyanoy-angliyskiy',
      '#dlya-psihologov',
      '#intensiv',
      '#kurs-pod-vashi-celi',
   ];

   function clearActive() {
      links.forEach(el => el.classList.remove('decore'));
      toggles.forEach(el => el.classList.remove('decore'));
   }

   function setActive(href) {
      links.forEach(el => {
         if (el.getAttribute('href') === href) {
            el.classList.add('decore');
         }
      });
   }

   function setParentActive(subLink) {
      const submenu = subLink.closest('.menu__submenu');
      if (!submenu) return;

      const parentItem = submenu.closest('.menu__item.has-submenu');
      if (!parentItem) return;

      const toggle = parentItem.querySelector('.menu__toggle');
      if (toggle) {
         toggle.classList.add('decore');
      }
   }

   function setCoursesActiveIfNeeded(href) {
      if (courseIds.includes(href)) {
         const coursesLink = document.querySelector('a[href="#courses"]');
         if (coursesLink) {
            coursesLink.classList.add('decore');
         }
      }
   }

   links.forEach(link => {
      link.addEventListener('click', () => {
         const href = link.getAttribute('href');

         clearActive();
         setActive(href);

         if (link.classList.contains('menu__sublink')) {
            setParentActive(link);
         }

         setCoursesActiveIfNeeded(href);
      });
   });
}


/*==========================================================================
Go Top
============================================================================*/
function initGoTop() {
   const goTop = document.querySelector(".go-top");

   if (!goTop) return;

   function toggleGoTop() {
      if (window.scrollY >= window.innerHeight) {
         goTop.classList.add("show");
      } else {
         goTop.classList.remove("show");
      }
   }

   toggleGoTop();
   window.addEventListener("scroll", toggleGoTop);
}

/*==========================================================================
Loader
============================================================================*/
function loaderInit() {
   initReviewsSlider();
   initCertificatesSlider();
   initGalleries();
   initGoTop();
   initAnchorActive();
}

document.addEventListener('DOMContentLoaded', loaderInit);
})();

/******/ })()
;