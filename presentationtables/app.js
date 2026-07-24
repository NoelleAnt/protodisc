/* =========================================================
   PROJECT KAF8 PRESENTATION
========================================================= */


/* =========================================================
   ELEMENTS
========================================================= */

const slides =
    document.querySelectorAll(".slide");

const thumbnailsContainer =
    document.getElementById("thumbnails");

const previousButton =
    document.getElementById("previousButton");

const nextButton =
    document.getElementById("nextButton");

const fullscreenButton =
    document.getElementById("fullscreenButton");

const fullscreenButtonBottom =
    document.getElementById(
        "fullscreenButtonBottom"
    );

const downloadButton =
    document.getElementById(
        "downloadButton"
    );

const progressBar =
    document.getElementById(
        "progressBar"
    );

const slideCounter =
    document.getElementById(
        "slideCounter"
    );

const menuButton =
    document.getElementById(
        "menuButton"
    );

const sidebar =
    document.getElementById(
        "sidebar"
    );


/* =========================================================
   STATE
========================================================= */

let currentSlide = 0;


/* =========================================================
   CREATE SLIDE THUMBNAILS
========================================================= */

slides.forEach(
    (slide, index) => {

        const thumbnail =
            document.createElement(
                "div"
            );

        thumbnail.className =
            "thumbnail";


        if (index === 0) {

            thumbnail.classList.add(
                "active"
            );

        }


        const number =
            document.createElement(
                "div"
            );

        number.className =
            "thumbnail-number";

        number.textContent =
            `Slide ${index + 1}`;


        const preview =
            document.createElement(
                "div"
            );

        preview.className =
            "thumbnail-preview";


        const title =
            slide.dataset.title ||
            `Slide ${index + 1}`;


        const titleElement =
            document.createElement(
                "h3"
            );

        titleElement.textContent =
            title;


        preview.appendChild(
            titleElement
        );


        const description =
            slide.querySelector(
                "p"
            );


        if (description) {

            const descriptionElement =
                document.createElement(
                    "p"
                );

            descriptionElement.textContent =
                description.textContent;

            preview.appendChild(
                descriptionElement
            );

        }


        thumbnail.appendChild(
            number
        );

        thumbnail.appendChild(
            preview
        );


        thumbnail.addEventListener(
            "click",
            () => {

                showSlide(index);

                closeMobileMenu();

            }
        );


        thumbnailsContainer.appendChild(
            thumbnail
        );

    }
);


const thumbnails =
    document.querySelectorAll(
        ".thumbnail"
    );


/* =========================================================
   SHOW SLIDE
========================================================= */

function showSlide(index) {


    if (index < 0) {

        index =
            slides.length - 1;

    }


    if (index >= slides.length) {

        index = 0;

    }


    slides.forEach(
        slide => {

            slide.classList.remove(
                "active"
            );

        }
    );


    thumbnails.forEach(
        thumbnail => {

            thumbnail.classList.remove(
                "active"
            );

        }
    );


    slides[index].classList.add(
        "active"
    );


    thumbnails[index].classList.add(
        "active"
    );


    currentSlide = index;


    updateProgress();


}


/* =========================================================
   UPDATE PROGRESS
========================================================= */

function updateProgress() {


    const percentage =
        ((currentSlide + 1) /
        slides.length) * 100;


    progressBar.style.width =
        `${percentage}%`;


    slideCounter.textContent =
        `${currentSlide + 1} / ${slides.length}`;


    thumbnails[
        currentSlide
    ].scrollIntoView({

        behavior: "smooth",

        block: "nearest"

    });

}


/* =========================================================
   NEXT SLIDE
========================================================= */

function nextSlide() {

    showSlide(
        currentSlide + 1
    );

}


/* =========================================================
   PREVIOUS SLIDE
========================================================= */

function previousSlide() {

    showSlide(
        currentSlide - 1
    );

}


/* =========================================================
   BUTTON EVENTS
========================================================= */

nextButton.addEventListener(
    "click",
    nextSlide
);


previousButton.addEventListener(
    "click",
    previousSlide
);


/* =========================================================
   FULLSCREEN
========================================================= */

function toggleFullscreen() {


    document.body.classList.toggle(
        "fullscreen"
    );


    if (
        document.body.classList.contains(
            "fullscreen"
        )
    ) {

        if (
            document.documentElement
                .requestFullscreen
        ) {

            document.documentElement
                .requestFullscreen();

        }

    } else {

        if (
            document.exitFullscreen
        ) {

            document.exitFullscreen();

        }

    }

}


fullscreenButton.addEventListener(
    "click",
    toggleFullscreen
);


fullscreenButtonBottom.addEventListener(
    "click",
    toggleFullscreen
);


/* =========================================================
   BROWSER FULLSCREEN CHANGE
========================================================= */

document.addEventListener(
    "fullscreenchange",
    () => {

        if (!document.fullscreenElement) {

            document.body.classList.remove(
                "fullscreen"
            );

        }

    }
);


/* =========================================================
   KEYBOARD NAVIGATION
========================================================= */

document.addEventListener(
    "keydown",
    event => {


        if (
            event.key ===
            "ArrowRight" ||

            event.key ===
            "ArrowDown" ||

            event.key ===
            " "
        ) {

            event.preventDefault();

            nextSlide();

        }


        if (
            event.key ===
            "ArrowLeft" ||

            event.key ===
            "ArrowUp"
        ) {

            event.preventDefault();

            previousSlide();

        }


        if (
            event.key ===
            "Home"
        ) {

            showSlide(0);

        }


        if (
            event.key ===
            "End"
        ) {

            showSlide(
                slides.length - 1
            );

        }


        if (
            event.key.toLowerCase() ===
            "f"
        ) {

            toggleFullscreen();

        }

    }
);


/* =========================================================
   MOBILE MENU
========================================================= */

menuButton.addEventListener(
    "click",
    () => {

        sidebar.classList.toggle(
            "open"
        );

    }
);


function closeMobileMenu() {

    sidebar.classList.remove(
        "open"
    );

}


/* =========================================================
   DOWNLOAD PRESENTATION
========================================================= */

/*
    This function downloads the current
    presentation as a standalone HTML file.

    The downloaded file contains:

    - HTML
    - CSS
    - JavaScript

    in a single file.

    It can be opened on another computer
    without requiring a web server.
*/

function downloadPresentation() {


    const html =
        document.documentElement
            .cloneNode(true);


    /*
        Remove the current script
        that loads script.js.
    */

    const externalScript =
        html.querySelector(
            'script[src="script.js"]'
        );


    if (externalScript) {

        externalScript.remove();

    }


    /*
        Remove external stylesheet.
    */

    const externalStyle =
        html.querySelector(
            'link[href="style.css"]'
        );


    if (externalStyle) {

        externalStyle.remove();

    }


    /*
        Create inline CSS.
    */

    const style =
        document.createElement(
            "style"
        );


    style.textContent =
        getCSSContent();


    html.querySelector(
        "head"
    ).appendChild(
        style
    );


    /*
        Create inline JavaScript.
    */

    const script =
        document.createElement(
            "script"
        );


    script.textContent =
        getJSContent();


    html.querySelector(
        "body"
    ).appendChild(
        script
    );


    /*
        Convert document
        to downloadable file.
    */

    const fullHTML =
        "<!DOCTYPE html>\n" +
        html.outerHTML;


    const blob =
        new Blob(
            [fullHTML],
            {
                type:
                    "text/html"
            }
        );


    const url =
        URL.createObjectURL(
            blob
        );


    const link =
        document.createElement(
            "a"
        );


    link.href = url;


    link.download =
        "Project-KAF8-Chapter-3-Presentation.html";


    document.body.appendChild(
        link
    );


    link.click();


    document.body.removeChild(
        link
    );


    URL.revokeObjectURL(
        url
    );

}


/* =========================================================
   GET CSS
========================================================= */

function getCSSContent() {


    const styleSheets =
        Array.from(
            document.styleSheets
        );


    let css = "";


    styleSheets.forEach(
        sheet => {

            try {

                if (
                    sheet.href &&
                    sheet.href.includes(
                        "style.css"
                    )
                ) {

                    Array.from(
                        sheet.cssRules
                    ).forEach(
                        rule => {

                            css +=
                                rule.cssText +
                                "\n";

                        }
                    );

                }

            } catch (error) {

                console.warn(
                    "Could not read stylesheet.",
                    error
                );

            }

        }
    );


    return css;

}


/* =========================================================
   GET JAVASCRIPT
========================================================= */

function getJSContent() {


    return `

        const slides =
            document.querySelectorAll(".slide");

        const thumbnails =
            document.querySelectorAll(".thumbnail");

        const progressBar =
            document.getElementById("progressBar");

        const slideCounter =
            document.getElementById("slideCounter");

        let currentSlide = 0;


        function showSlide(index) {

            if (index < 0) {

                index =
                    slides.length - 1;

            }


            if (index >= slides.length) {

                index = 0;

            }


            slides.forEach(
                slide => {

                    slide.classList.remove(
                        "active"
                    );

                }
            );


            thumbnails.forEach(
                thumbnail => {

                    thumbnail.classList.remove(
                        "active"
                    );

                }
            );


            slides[index].classList.add(
                "active"
            );


            thumbnails[index].classList.add(
                "active"
            );


            currentSlide = index;


            const progress =
                ((index + 1) /
                slides.length) * 100;


            progressBar.style.width =
                progress + "%";


            slideCounter.textContent =
                (index + 1) +
                " / " +
                slides.length;

        }


        function nextSlide() {

            showSlide(
                currentSlide + 1
            );

        }


        function previousSlide() {

            showSlide(
                currentSlide - 1
            );

        }


        document
            .getElementById(
                "nextButton"
            )
            .addEventListener(
                "click",
                nextSlide
            );


        document
            .getElementById(
                "previousButton"
            )
            .addEventListener(
                "click",
                previousSlide
            );


        document
            .getElementById(
                "fullscreenButton"
            )
            .addEventListener(
                "click",
                () => {

                    document.body.classList.toggle(
                        "fullscreen"
                    );

                }
            );


        document
            .getElementById(
                "fullscreenButtonBottom"
            )
            .addEventListener(
                "click",
                () => {

                    document.body.classList.toggle(
                        "fullscreen"
                    );

                }
            );


        document.addEventListener(
            "keydown",
            event => {

                if (
                    event.key ===
                    "ArrowRight" ||
                    event.key ===
                    "ArrowDown" ||
                    event.key ===
                    " "
                ) {

                    event.preventDefault();

                    nextSlide();

                }


                if (
                    event.key ===
                    "ArrowLeft" ||
                    event.key ===
                    "ArrowUp"
                ) {

                    event.preventDefault();

                    previousSlide();

                }


                if (
                    event.key ===
                    "Home"
                ) {

                    showSlide(0);

                }


                if (
                    event.key ===
                    "End"
                ) {

                    showSlide(
                        slides.length - 1
                    );

                }

            }
        );


        showSlide(0);

    `;

}


/* =========================================================
   DOWNLOAD BUTTON
========================================================= */

downloadButton.addEventListener(
    "click",
    downloadPresentation
);


/* =========================================================
   INITIALIZE
========================================================= */

showSlide(0);