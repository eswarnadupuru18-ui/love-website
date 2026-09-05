/* =========================================================
   LOVE PAGE
   COMPLETE JAVASCRIPT
========================================================= */


/* =========================================================
   CUSTOM SETTINGS
========================================================= */

const PASSKEY = "2306";

const INSTAGRAM_USERNAME = "@FOR U DARLING ❤️";

const FLOWER_DURATION = 5600;

const LOADING_DURATION = 3000;


/* =========================================================
   GET ELEMENTS
========================================================= */

const pages = {
    opening: document.getElementById("opening"),
    flowerTransition: document.getElementById("flowerTransition"),
    intro: document.getElementById("intro"),
    passkey: document.getElementById("passkey"),
    loading: document.getElementById("loading"),
    memories: document.getElementById("memories")
};

const flowerWash =
    document.querySelector(".flower-wash");

const flowerMessage =
    document.querySelector(".flower-message span");

const giftButton =
    document.getElementById("giftBtn");

const bgMusic =
    document.getElementById("bgMusic");

const openLock =
    document.getElementById("openLock");

const clearPin =
    document.getElementById("clearPin");

const closeButton =
    document.querySelector(".close-btn");

const backToPin =
    document.getElementById("backToPin");

const instagramButton =
    document.getElementById("instagramBtn");

const instagramOverlay =
    document.getElementById("instagramOverlay");

const closeInstagram =
    document.getElementById("closeInstagram");


/* =========================================================
   PIN
========================================================= */

const pinDots = [
    ...document.querySelectorAll("#pinDots span")
];

const pinMessage =
    document.getElementById("pinMessage");

const numberButtons =
    document.querySelectorAll("[data-number]");

let enteredPin = "";


/* =========================================================
   CURRENT PAGE
========================================================= */

let currentPage = "opening";


/* =========================================================
   SHOW PAGE
========================================================= */

function showPage(pageName) {

    if (!pages[pageName]) {
        console.error("Page not found:", pageName);
        return;
    }

    Object.values(pages).forEach(page => {

        if (!page) return;

        page.classList.remove("active");

        page.setAttribute(
            "aria-hidden",
            "true"
        );

    });

    pages[pageName].classList.add("active");

    pages[pageName].setAttribute(
        "aria-hidden",
        "false"
    );

    currentPage = pageName;

    if (
        pageName === "intro" ||
        pageName === "memories"
    ) {
        pages[pageName].scrollTop = 0;
    }

    if (pageName === "flowerTransition") {
        startFlowerAnimation();
    }
}


/* =========================================================
   FLOWER ANIMATION
========================================================= */

function startFlowerAnimation() {

    if (!flowerWash) {
        console.error("Flower element not found.");
        return;
    }

    flowerWash.classList.remove("play");

    void flowerWash.offsetWidth;

    flowerWash.classList.add("play");

    setTimeout(() => {
        flowerWash.classList.remove("play");
    }, FLOWER_DURATION + 100);
}


/* =========================================================
   1. GIFT BUTTON
========================================================= */

if (giftButton) {

    giftButton.addEventListener("click", () => {

        if (bgMusic) {

            bgMusic.volume = 0.5;

            bgMusic.play().catch(error => {

                console.log(
                    "Audio could not start:",
                    error
                );

            });

        }

        showPage("flowerTransition");

        setTimeout(() => {
            showPage("intro");
        }, FLOWER_DURATION);

    });

}


/* =========================================================
   2. OPEN PASSKEY
========================================================= */

if (openLock) {

    openLock.addEventListener("click", () => {

        resetPin();

        showPage("passkey");

    });

}


/* =========================================================
   3. PIN DOTS
========================================================= */

function updatePinDots() {

    pinDots.forEach((dot, index) => {

        if (index < enteredPin.length) {

            dot.classList.add("filled");

        } else {

            dot.classList.remove("filled");

        }

    });

}


/* =========================================================
   RESET PIN
========================================================= */

function resetPin() {

    enteredPin = "";

    if (pinMessage) {
        pinMessage.textContent = "";
    }

    updatePinDots();

}


/* =========================================================
   ADD DIGIT
========================================================= */

function addDigit(number) {

    if (enteredPin.length >= 4) {
        return;
    }

    enteredPin += String(number);

    updatePinDots();

    if (enteredPin.length === 4) {

        setTimeout(() => {
            checkPassword();
        }, 180);

    }

}


/* =========================================================
   NUMBER BUTTONS
========================================================= */

numberButtons.forEach(button => {

    button.addEventListener("click", () => {

        addDigit(
            button.dataset.number
        );

    });

});


/* =========================================================
   CHECK PASSWORD
========================================================= */

function checkPassword() {

    if (enteredPin === PASSKEY) {

        if (pinMessage) {
            pinMessage.textContent = "♡ Correct ♡";
        }

        showPage("loading");

        setTimeout(() => {

            showPage("memories");

            revealPhotos();

        }, LOADING_DURATION);

    } else {

        if (pinMessage) {
            pinMessage.textContent =
                "Wrong passkey. Try again ♡";
        }

        const passkeyBox =
            document.querySelector(".passkey-box");

        if (passkeyBox) {

            passkeyBox.animate(
                [
                    {
                        transform: "translateX(0)"
                    },
                    {
                        transform: "translateX(-10px)"
                    },
                    {
                        transform: "translateX(10px)"
                    },
                    {
                        transform: "translateX(-7px)"
                    },
                    {
                        transform: "translateX(7px)"
                    },
                    {
                        transform: "translateX(0)"
                    }
                ],
                {
                    duration: 400
                }
            );

        }

        enteredPin = "";

        updatePinDots();

    }

}


/* =========================================================
   4. CLEAR PIN
========================================================= */

if (clearPin) {

    clearPin.addEventListener(
        "click",
        resetPin
    );

}


/* =========================================================
   5. BACK FROM PASSKEY
========================================================= */

if (closeButton) {

    closeButton.addEventListener("click", () => {

        resetPin();

        showPage("intro");

        setTimeout(() => {

            if (pages.intro) {

                pages.intro.scrollTo({
                    top: pages.intro.scrollHeight,
                    behavior: "smooth"
                });

            }

        }, 100);

    });

}


/* =========================================================
   6. BACK FROM MEMORIES
========================================================= */

if (backToPin) {

    backToPin.addEventListener("click", () => {

        showPage("intro");

        setTimeout(() => {

            if (pages.intro) {

                pages.intro.scrollTo({
                    top: pages.intro.scrollHeight,
                    behavior: "smooth"
                });

            }

        }, 100);

    });

}


/* =========================================================
   7. INSTAGRAM TEXT
========================================================= */

const instagramText =
    document.querySelector(
        ".instagram-corner span:last-child"
    );

const overlayUsername =
    document.querySelector(
        ".overlay-inner strong"
    );


if (instagramText) {

    instagramText.textContent =
        INSTAGRAM_USERNAME;

}


if (overlayUsername) {

    overlayUsername.textContent =
        INSTAGRAM_USERNAME;

}


/* =========================================================
   8. INSTAGRAM OVERLAY
========================================================= */

if (instagramButton && instagramOverlay) {

    instagramButton.addEventListener(
        "click",
        () => {

            instagramOverlay.classList.add("show");

            instagramOverlay.setAttribute(
                "aria-hidden",
                "false"
            );

        }
    );

}


function closeInstagramOverlay() {

    if (!instagramOverlay) return;

    instagramOverlay.classList.remove("show");

    instagramOverlay.setAttribute(
        "aria-hidden",
        "true"
    );

}


if (closeInstagram) {

    closeInstagram.addEventListener(
        "click",
        event => {

            event.stopPropagation();

            closeInstagramOverlay();

        }
    );

}


if (instagramOverlay) {

    instagramOverlay.addEventListener(
        "click",
        event => {

            if (
                event.target ===
                instagramOverlay
            ) {

                closeInstagramOverlay();

            }

        }
    );

}


/* =========================================================
   9. PHOTO REVEAL
========================================================= */

const photoCards =
    document.querySelectorAll(".polaroid");

let photoObserver = null;


function revealPhotos() {

    if (!photoCards.length) {
        return;
    }

    if ("IntersectionObserver" in window) {

        if (photoObserver) {
            photoObserver.disconnect();
        }

        photoObserver =
            new IntersectionObserver(
                entries => {

                    entries.forEach(entry => {

                        if (entry.isIntersecting) {

                            entry.target.classList.add(
                                "seen"
                            );

                        }

                    });

                },
                {
                    root: pages.memories,
                    threshold: 0.08
                }
            );


        photoCards.forEach(card => {

            card.observe;

            photoObserver.observe(card);

        });

    } else {

        photoCards.forEach(card => {

            card.classList.add("seen");

        });

    }

}


/* =========================================================
   10. KEYBOARD SUPPORT
========================================================= */

document.addEventListener(
    "keydown",
    event => {

        if (currentPage !== "passkey") {
            return;
        }

        if (/^[0-9]$/.test(event.key)) {

            addDigit(event.key);

        }

        if (event.key === "Backspace") {

            enteredPin =
                enteredPin.slice(0, -1);

            updatePinDots();

        }

        if (event.key === "Escape") {

            resetPin();

            showPage("intro");

        }

    }
);


/* =========================================================
   11. INITIAL STATE
========================================================= */

showPage("opening");

updatePinDots();


console.log(
    "♡ Love page loaded successfully ♡"
);