document.addEventListener("DOMContentLoaded", function () {

    const menuToggle =
        document.querySelector(".gracious-mobile-menu-toggle");

    const sidebar =
        document.querySelector(".gracious-sidebar");

    const overlay =
        document.querySelector(".gracious-mobile-overlay");


    if (!menuToggle || !sidebar || !overlay) {
        return;
    }


    function openMenu() {

        document.body.classList.add(
            "admin-mobile-menu-open"
        );

        menuToggle.setAttribute(
            "aria-expanded",
            "true"
        );

        overlay.setAttribute(
            "aria-hidden",
            "false"
        );

        document.body.style.overflow = "hidden";
    }


    function closeMenu() {

        document.body.classList.remove(
            "admin-mobile-menu-open"
        );

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

        overlay.setAttribute(
            "aria-hidden",
            "true"
        );

        document.body.style.overflow = "";
    }


    menuToggle.addEventListener(
        "click",
        function () {

            const isOpen =
                document.body.classList.contains(
                    "admin-mobile-menu-open"
                );

            if (isOpen) {
                closeMenu();
            } else {
                openMenu();
            }
        }
    );


    overlay.addEventListener(
        "click",
        function () {
            closeMenu();
        }
    );


    sidebar
        .querySelectorAll(".sidebar-link")
        .forEach(
            function (link) {

                link.addEventListener(
                    "click",
                    function () {

                        if (
                            window.innerWidth <= 700
                        ) {
                            closeMenu();
                        }

                    }
                );

            }
        );


    document.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Escape") {
                closeMenu();
            }

        }
    );


    window.addEventListener(
        "resize",
        function () {

            if (window.innerWidth > 700) {
                closeMenu();
            }

        }
    );

});
