document.addEventListener("DOMContentLoaded", function () {

    /*
     * ============================================================
     * MOBILE ADMIN NAVIGATION
     * ============================================================
     */

    const menuToggle =
        document.querySelector(".gracious-mobile-menu-toggle");

    const sidebar =
        document.querySelector(".gracious-sidebar");

    const overlay =
        document.querySelector(".gracious-mobile-overlay");


    function openMenu() {

        if (!menuToggle || !overlay) {
            return;
        }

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

        if (!menuToggle || !overlay) {
            return;
        }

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


    if (menuToggle && sidebar && overlay) {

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


        window.addEventListener(
            "resize",
            function () {

                if (window.innerWidth > 700) {
                    closeMenu();
                }

            }
        );

    }


    /*
     * ============================================================
     * ADMIN ASSISTANT
     * ============================================================
     */

    const assistant =
        document.querySelector(
            "#gracious-admin-assistant"
        );

    const assistantToggle =
        document.querySelector(
            "#gracious-admin-assistant-toggle"
        );

    const assistantPanel =
        document.querySelector(
            "#gracious-admin-assistant-panel"
        );

    const assistantClose =
        document.querySelector(
            "#gracious-admin-assistant-close"
        );

    const assistantForm =
        document.querySelector(
            "#gracious-admin-assistant-form"
        );

    const assistantInput =
        document.querySelector(
            "#gracious-admin-assistant-input"
        );

    const assistantMessages =
        document.querySelector(
            "#gracious-admin-assistant-messages"
        );

    const assistantSend =
        document.querySelector(
            "#gracious-admin-assistant-send"
        );


    if (
        !assistant ||
        !assistantToggle ||
        !assistantPanel ||
        !assistantClose ||
        !assistantForm ||
        !assistantInput ||
        !assistantMessages ||
        !assistantSend
    ) {
        return;
    }


    function openAssistant() {

        assistant.classList.add(
            "assistant-open"
        );

        assistantPanel.setAttribute(
            "aria-hidden",
            "false"
        );

        assistantToggle.setAttribute(
            "aria-expanded",
            "true"
        );

        window.setTimeout(
            function () {
                assistantInput.focus();
            },
            100
        );
    }


    function closeAssistant() {

        assistant.classList.remove(
            "assistant-open"
        );

        assistantPanel.setAttribute(
            "aria-hidden",
            "true"
        );

        assistantToggle.setAttribute(
            "aria-expanded",
            "false"
        );
    }


    assistantToggle.addEventListener(
        "click",
        function () {

            const isOpen =
                assistant.classList.contains(
                    "assistant-open"
                );

            if (isOpen) {
                closeAssistant();
            } else {
                openAssistant();
            }

        }
    );


    assistantClose.addEventListener(
        "click",
        function () {
            closeAssistant();
        }
    );


    /*
     * ============================================================
     * CSRF
     * ============================================================
     */

    function getCsrfToken() {

        const csrfInput =
            assistantForm.querySelector(
                'input[name="csrfmiddlewaretoken"]'
            );

        if (csrfInput) {
            return csrfInput.value;
        }

        const cookieMatch =
            document.cookie.match(
                /(?:^|; )csrftoken=([^;]*)/
            );

        if (cookieMatch) {
            return decodeURIComponent(
                cookieMatch[1]
            );
        }

        return "";
    }


    /*
     * ============================================================
     * MESSAGE SCROLLING
     * ============================================================
     */

    function scrollMessagesToBottom() {

        assistantMessages.scrollTop =
            assistantMessages.scrollHeight;
    }


    /*
     * ============================================================
     * SAFE MARKDOWN RENDERING
     *
     * Only a controlled subset is supported:
     * - **bold**
     * - bullet lists
     * - headings
     * - line breaks
     *
     * AI output is never inserted directly as HTML.
     * ============================================================
     */

    function appendFormattedText(
        container,
        text
    ) {

        const parts =
            text.split(
                /(\*\*[^*]+\*\*)/
            );

        parts.forEach(
            function (part) {

                if (
                    part.startsWith("**") &&
                    part.endsWith("**")
                ) {

                    const strong =
                        document.createElement(
                            "strong"
                        );

                    strong.textContent =
                        part.slice(
                            2,
                            -2
                        );

                    container.appendChild(
                        strong
                    );

                } else {

                    container.appendChild(
                        document.createTextNode(
                            part
                        )
                    );

                }

            }
        );
    }


    function renderAssistantMarkdown(
        container,
        message
    ) {

        container.textContent = "";


        const lines =
            String(message || "")
                .replace(/\r\n/g, "\n")
                .split("\n");


        let currentList = null;


        lines.forEach(
            function (line) {

                const trimmed =
                    line.trim();


                if (!trimmed) {

                    currentList = null;

                    const spacer =
                        document.createElement(
                            "div"
                        );

                    spacer.className =
                        "assistant-message-spacer";

                    container.appendChild(
                        spacer
                    );

                    return;
                }


                const bulletMatch =
                    trimmed.match(
                        /^[-*]\s+(.+)$/
                    );


                if (bulletMatch) {

                    if (!currentList) {

                        currentList =
                            document.createElement(
                                "ul"
                            );

                        currentList.className =
                            "assistant-message-list";

                        container.appendChild(
                            currentList
                        );
                    }


                    const item =
                        document.createElement(
                            "li"
                        );

                    appendFormattedText(
                        item,
                        bulletMatch[1]
                    );

                    currentList.appendChild(
                        item
                    );

                    return;
                }


                currentList = null;


                const headingMatch =
                    trimmed.match(
                        /^#{1,3}\s+(.+)$/
                    );


                if (headingMatch) {

                    const heading =
                        document.createElement(
                            "div"
                        );

                    heading.className =
                        "assistant-message-heading";

                    appendFormattedText(
                        heading,
                        headingMatch[1]
                    );

                    container.appendChild(
                        heading
                    );

                    return;
                }


                const paragraph =
                    document.createElement(
                        "p"
                    );

                appendFormattedText(
                    paragraph,
                    trimmed
                );

                container.appendChild(
                    paragraph
                );

            }
        );
    }


    /*
     * ============================================================
     * MESSAGE CREATION
     * ============================================================
     */

    function addUserMessage(message) {

        const wrapper =
            document.createElement("div");

        wrapper.className =
            "gracious-admin-assistant-message user";


        const bubble =
            document.createElement("div");

        bubble.className =
            "gracious-admin-assistant-message-bubble";

        bubble.textContent =
            message;


        wrapper.appendChild(
            bubble
        );

        assistantMessages.appendChild(
            wrapper
        );

        scrollMessagesToBottom();
    }


    function addAssistantMessage(message) {

        const wrapper =
            document.createElement("div");

        wrapper.className =
            "gracious-admin-assistant-message assistant";


        /*
         * AI AVATAR
         *
         * Visual-only enhancement.
         * No API, authentication, or assistant logic
         * is changed here.
         */

        const avatar =
            document.createElement("div");

        avatar.className =
            "gracious-admin-assistant-message-avatar";

        avatar.setAttribute(
            "aria-hidden",
            "true"
        );


        avatar.innerHTML = `
            <svg
                viewBox="0 0 24 24"
                width="17"
                height="17"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path
                    d="M12 3.25L13.55 9.45L19.75 11L13.55 12.55L12 18.75L10.45 12.55L4.25 11L10.45 9.45L12 3.25Z"
                    fill="currentColor"
                />
                <path
                    d="M19.15 16.2L19.75 18.25L21.8 18.85L19.75 19.45L19.15 21.5L18.55 19.45L16.5 18.85L18.55 16.2Z"
                    fill="currentColor"
                    opacity="0.72"
                />
            </svg>
        `;


        const content =
            document.createElement("div");

        content.className =
            "gracious-admin-assistant-message-content";


        const bubble =
            document.createElement("div");

        bubble.className =
            "gracious-admin-assistant-message-bubble assistant-rich-text";


        renderAssistantMarkdown(
            bubble,
            message
        );


        content.appendChild(
            bubble
        );

        wrapper.appendChild(
            avatar
        );

        wrapper.appendChild(
            content
        );

        assistantMessages.appendChild(
            wrapper
        );

        scrollMessagesToBottom();
    }


    /*
     * ============================================================
     * LOADING STATE
     * ============================================================
     */

    function setLoadingState(isLoading) {

        assistantSend.disabled =
            isLoading;

        assistantInput.disabled =
            isLoading;


        if (isLoading) {

            assistantSend.setAttribute(
                "aria-busy",
                "true"
            );

            assistantSend.innerHTML =
                '<span class="gracious-admin-assistant-spinner"></span>';

        } else {

            assistantSend.removeAttribute(
                "aria-busy"
            );

            assistantSend.innerHTML =
                '<i class="bi bi-arrow-up"></i>';

        }

    }


    /*
     * ============================================================
     * API REQUEST
     * ============================================================
     */

    async function sendAssistantMessage(message) {

        const csrfToken =
            getCsrfToken();


        const response =
            await fetch(
                "/api/assistant/admin/",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json",

                        "X-CSRFToken":
                            csrfToken,

                        "X-Requested-With":
                            "XMLHttpRequest"
                    },

                    credentials:
                        "same-origin",

                    body: JSON.stringify({
                        message: message
                    })
                }
            );


        let data = {};


        try {

            data =
                await response.json();

        } catch (error) {

            data = {};

        }


        if (!response.ok) {

            throw new Error(
                data.detail ||
                "The admin assistant is temporarily unavailable."
            );

        }


        return data.response ||
            "I could not generate a response.";
    }


    /*
     * ============================================================
     * QUICK AI SUGGESTIONS
     *
     * These buttons use the exact same assistant form
     * and API flow as a manually typed question.
     *
     * No separate API request or backend logic is introduced.
     * ============================================================
     */

    const assistantSuggestions =
        assistant.querySelectorAll(
            ".assistant-suggestion"
        );


    assistantSuggestions.forEach(
        function (suggestion) {

            suggestion.addEventListener(
                "click",
                function () {

                    if (
                        assistantSend.disabled ||
                        assistantInput.disabled
                    ) {
                        return;
                    }


                    const message =
                        suggestion.getAttribute(
                            "data-message"
                        );


                    if (!message) {
                        return;
                    }


                    assistantInput.value =
                        message;


                    assistantForm.requestSubmit();

                }
            );

        }
    );


    /*
     * ============================================================
     * FORM SUBMISSION
     * ============================================================
     */

    assistantForm.addEventListener(
        "submit",
        async function (event) {

            event.preventDefault();


            if (
                assistantSend.disabled
            ) {
                return;
            }


            const message =
                assistantInput.value.trim();


            if (!message) {

                assistantInput.focus();

                return;
            }


            addUserMessage(
                message
            );


            assistantInput.value = "";

            assistantInput.style.height =
                "auto";


            setLoadingState(
                true
            );


            try {

                const response =
                    await sendAssistantMessage(
                        message
                    );


                addAssistantMessage(
                    response
                );

            } catch (error) {

                addAssistantMessage(
                    error.message ||
                    "The admin assistant is temporarily unavailable. Please try again."
                );

            } finally {

                setLoadingState(
                    false
                );

                assistantInput.focus();

            }

        }
    );


    /*
     * ============================================================
     * AUTO-RESIZE TEXTAREA
     * ============================================================
     */

    assistantInput.addEventListener(
        "input",
        function () {

            this.style.height =
                "auto";

            this.style.height =
                Math.min(
                    this.scrollHeight,
                    120
                ) + "px";

        }
    );


    /*
     * ============================================================
     * ENTER TO SEND
     * ============================================================
 */

    assistantInput.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Enter" &&
                !event.shiftKey
            ) {

                event.preventDefault();

                assistantForm.requestSubmit();

            }

        }
    );


    /*
     * ============================================================
     * ESCAPE TO CLOSE
     * ============================================================
 */

    document.addEventListener(
        "keydown",
        function (event) {

            if (
                event.key === "Escape" &&
                assistant.classList.contains(
                    "assistant-open"
                )
            ) {

                closeAssistant();

            }

        }
    );


});

