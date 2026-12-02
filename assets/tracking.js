
(() => {
    "use strict";

    // =========================================================
    // PORTFOLIO VISITOR TRACKER
    // =========================================================

    const TRACK_URL = "/api/track";

    // ---------------------------------------------------------
    // SESSION
    // ---------------------------------------------------------

    const startTime = Date.now();

    let maxScroll = 0;

    let initialSent = false;
    let summarySent = false;

    const sectionsViewed = new Set();

    const sectionStartTimes = {};

    const sectionTimes = {};

    const actions = [];

    const certificateActivity = {};

    const entryPage =
        window.location.pathname;


    // =========================================================
    // VISIT COUNT
    // =========================================================

    let visitCount = 1;

    try {

        const previousVisits =
            parseInt(
                localStorage.getItem(
                    "portfolioVisitCount"
                ) || "0",
                10
            );

        visitCount =
            previousVisits + 1;

        localStorage.setItem(
            "portfolioVisitCount",
            visitCount.toString()
        );

    } catch (error) {

        visitCount = 1;

    }


    // =========================================================
    // DEVICE TYPE
    // =========================================================

    function getDeviceType() {

        const width =
            window.innerWidth;

        if (width <= 768) {
            return "Mobile";
        }

        if (width <= 1024) {
            return "Tablet";
        }

        return "Desktop";
    }


    // =========================================================
    // BROWSER
    // =========================================================

    function getBrowser() {

        const ua =
            navigator.userAgent;

        if (ua.includes("Edg/")) {
            return "Microsoft Edge";
        }

        if (ua.includes("OPR/")) {
            return "Opera";
        }

        if (ua.includes("Chrome/")) {
            return "Chrome";
        }

        if (ua.includes("Firefox/")) {
            return "Firefox";
        }

        if (
            ua.includes("Safari/") &&
            !ua.includes("Chrome/")
        ) {
            return "Safari";
        }

        return "Unknown";
    }


    // =========================================================
    // OPERATING SYSTEM
    // =========================================================

    function getOS() {

        const ua =
            navigator.userAgent;

        if (/Windows NT 10/.test(ua)) {
            return "Windows";
        }

        if (/Windows NT 6.3/.test(ua)) {
            return "Windows 8.1";
        }

        if (/Windows NT 6.1/.test(ua)) {
            return "Windows 7";
        }

        if (/Android/.test(ua)) {
            return "Android";
        }

        if (
            /iPhone|iPad|iPod/.test(ua)
        ) {
            return "iOS";
        }

        if (/Mac OS X/.test(ua)) {
            return "macOS";
        }

        if (/Linux/.test(ua)) {
            return "Linux";
        }

        return "Unknown";
    }


    // =========================================================
    // BOT DETECTION
    // =========================================================

    function detectBot() {

        const ua =
            navigator.userAgent.toLowerCase();

        const botWords = [
            "bot",
            "crawler",
            "spider",
            "slurp",
            "headless",
            "facebookexternalhit",
            "linkedinbot",
            "twitterbot",
            "googlebot",
            "bingbot"
        ];

        return botWords.some(
            word => ua.includes(word)
        );
    }


    // =========================================================
    // SCROLL DEPTH
    // =========================================================

    function updateScrollDepth() {

        const documentHeight =
            document.documentElement.scrollHeight;

        const viewportHeight =
            window.innerHeight;

        const scrollTop =
            window.scrollY;

        const scrollable =
            documentHeight -
            viewportHeight;

        if (scrollable <= 0) {

            maxScroll = 100;

            return;
        }

        const percentage =
            Math.round(
                (scrollTop /
                    scrollable) *
                100
            );

        maxScroll =
            Math.max(
                maxScroll,
                Math.min(
                    100,
                    percentage
                )
            );
    }


    window.addEventListener(
        "scroll",
        updateScrollDepth,
        {
            passive: true
        }
    );


    // =========================================================
    // SECTION TRACKING
    // =========================================================

    const sections =
        document.querySelectorAll(
            "section[id]"
        );


    const sectionObserver =
        new IntersectionObserver(

            entries => {

                entries.forEach(
                    entry => {

                        const id =
                            entry.target.id;


                        if (
                            entry.isIntersecting
                        ) {

                            if (
                                !sectionsViewed.has(id)
                            ) {

                                sectionsViewed.add(
                                    id
                                );

                                sectionStartTimes[id] =
                                    Date.now();
                            }

                        } else {

                            if (
                                sectionStartTimes[id] &&
                                sectionsViewed.has(id)
                            ) {

                                const elapsed =
                                    (
                                        Date.now() -
                                        sectionStartTimes[id]
                                    ) / 1000;

                                sectionTimes[id] =
                                    Math.round(
                                        (
                                            sectionTimes[id] ||
                                            0
                                        ) + elapsed
                                    );

                                delete sectionStartTimes[id];
                            }
                        }

                    }
                );

            },

            {
                threshold: 0.5
            }

        );


    sections.forEach(
        section => {

            sectionObserver.observe(
                section
            );

        }
    );


    // =========================================================
    // ACTION TRACKING
    // =========================================================

    function addAction(action) {

        if (
            !actions.includes(action)
        ) {

            actions.push(action);

        }
    }


    // ---------------------------------------------------------
    // RESUME
    // ---------------------------------------------------------

    document.querySelectorAll(
        'a[href*="resume"], a[download], #downloadResume'
    ).forEach(
        element => {

            element.addEventListener(
                "click",
                () => {

                    addAction(
                        "Resume opened"
                    );

                }
            );

        }
    );


    // ---------------------------------------------------------
    // LINKEDIN
    // ---------------------------------------------------------

    document.querySelectorAll(
        'a[href*="linkedin.com"]'
    ).forEach(
        element => {

            element.addEventListener(
                "click",
                () => {

                    addAction(
                        "LinkedIn opened"
                    );

                }
            );

        }
    );


    // ---------------------------------------------------------
    // GITHUB
    // ---------------------------------------------------------

    document.querySelectorAll(
        'a[href*="github.com"]'
    ).forEach(
        element => {

            element.addEventListener(
                "click",
                () => {

                    addAction(
                        "GitHub opened"
                    );

                }
            );

        }
    );


    // ---------------------------------------------------------
    // EMAIL
    // ---------------------------------------------------------

    document.querySelectorAll(
        'a[href^="mailto:"]'
    ).forEach(
        element => {

            element.addEventListener(
                "click",
                () => {

                    addAction(
                        "Email clicked"
                    );

                }
            );

        }
    );


    // ---------------------------------------------------------
    // PHONE
    // ---------------------------------------------------------

    document.querySelectorAll(
        'a[href^="tel:"]'
    ).forEach(
        element => {

            element.addEventListener(
                "click",
                () => {

                    addAction(
                        "Phone clicked"
                    );

                }
            );

        }
    );


    // ---------------------------------------------------------
    // TELEGRAM
    // ---------------------------------------------------------

    document.querySelectorAll(
        'a[href*="t.me"], a[href*="telegram.me"]'
    ).forEach(
        element => {

            element.addEventListener(
                "click",
                () => {

                    addAction(
                        "Telegram opened"
                    );

                }
            );

        }
    );


    // =========================================================
    // CERTIFICATE TRACKING
    // =========================================================

    /*
     * Your certificate cards should contain:
     *
     * class="certificate-link"
     *
     * and preferably:
     *
     * data-certificate="Certificate Name"
     *
     * Example:
     *
     * <a
     *   href="assets/certificates/cisco.pdf"
     *   class="cert-card certificate-link"
     *   data-certificate="Cisco Networking Basics"
     *   target="_blank"
     *   rel="noopener noreferrer"
     * >
     */


    document.querySelectorAll(
        ".certificate-link"
    ).forEach(
        element => {

            element.addEventListener(
                "click",
                () => {

                    const name =
                        element.dataset.certificate ||
                        element.querySelector(
                            "h4"
                        )?.textContent?.trim() ||
                        "Unknown Certificate";


                    certificateActivity[name] = {

                        name: name,

                        viewed: true,

                        clickedAt:
                            Date.now()

                    };


                    addAction(
                        `Certificate viewed: ${name}`
                    );

                }
            );

        }
    );


    // =========================================================
    // NAVIGATION TRACKING
    // =========================================================

    document.querySelectorAll(
        'nav a[href^="#"], #mobileMenu a[href^="#"]'
    ).forEach(
        element => {

            element.addEventListener(
                "click",
                () => {

                    const target =
                        element.getAttribute(
                            "href"
                        );

                    if (
                        target &&
                        target.length > 1
                    ) {

                        const sectionName =
                            target
                                .substring(1)
                                .replace(
                                    /-/g,
                                    " "
                                );


                        addAction(
                            `Navigation: ${sectionName}`
                        );

                    }

                }
            );

        }
    );


    // =========================================================
    // BUILD TRACKING DATA
    // =========================================================

    function buildTrackingData() {

        updateScrollDepth();


        // -----------------------------------------------------
        // FINISH CURRENTLY ACTIVE SECTIONS
        // -----------------------------------------------------

        Object.keys(
            sectionStartTimes
        ).forEach(
            id => {

                const elapsed =
                    (
                        Date.now() -
                        sectionStartTimes[id]
                    ) / 1000;


                sectionTimes[id] =
                    Math.round(
                        (
                            sectionTimes[id] ||
                            0
                        ) + elapsed
                    );

            }
        );


        const durationSeconds =
            Math.round(
                (
                    Date.now() -
                    startTime
                ) / 1000
            );


        // -----------------------------------------------------
        // CREATE DATA
        // -----------------------------------------------------

        return {

            // Event
            eventType:
                "summary",


            // Visit
            page:
                window.location.pathname,

            entryPage:
                entryPage,

            exitPage:
                window.location.pathname,

            referrer:
                document.referrer ||
                "Direct",

            duration:
                formatDuration(
                    durationSeconds
                ),

            visitCount:
                visitCount,


            // Device
            device:
                getDeviceType(),

            browser:
                getBrowser(),

            os:
                getOS(),

            screen:
                `${window.screen.width}x${window.screen.height}`,

            language:
                navigator.language,


            // Engagement
            maxScroll:
                maxScroll,

            sections:
                Array.from(
                    sectionsViewed
                ),

            sectionTimes:
                sectionTimes,

            actions:
                actions,


            // Certificates
            certificates:
                Object.values(
                    certificateActivity
                ),


            // Security
            bot:
                detectBot()

        };
    }


    // =========================================================
    // DURATION FORMAT
    // =========================================================

    function formatDuration(
        seconds
    ) {

        const total =
            Math.max(
                0,
                Math.round(
                    Number(seconds) ||
                    0
                )
            );


        const minutes =
            Math.floor(
                total / 60
            );


        const remaining =
            total % 60;


        if (
            minutes === 0
        ) {

            return `${remaining}s`;

        }


        return `${minutes}m ${remaining}s`;
    }


    // =========================================================
    // SEND INITIAL VISITOR
    // =========================================================

    function sendInitialVisit() {

        if (initialSent) {
            return;
        }


        initialSent = true;


        const data =
            buildTrackingData();


        data.eventType =
            "visit";


        fetch(
            TRACK_URL,
            {

                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body:
                    JSON.stringify(data),

                keepalive: true

            }
        ).catch(
            () => {}
        );
    }


    // =========================================================
    // SEND FINAL SESSION SUMMARY
    // =========================================================

    function sendSessionSummary() {

        if (summarySent) {
            return;
        }


        summarySent = true;


        const data =
            buildTrackingData();


        data.eventType =
            "summary";


        const payload =
            JSON.stringify(
                data
            );


        // -----------------------------------------------------
        // sendBeacon
        // -----------------------------------------------------

        if (
            navigator.sendBeacon
        ) {

            try {

                const blob =
                    new Blob(
                        [payload],
                        {
                            type:
                                "application/json"
                        }
                    );


                const sent =
                    navigator.sendBeacon(
                        TRACK_URL,
                        blob
                    );


                if (sent) {
                    return;
                }

            } catch (error) {

                // Continue to fetch fallback

            }
        }


        // -----------------------------------------------------
        // FETCH FALLBACK
        // -----------------------------------------------------

        fetch(
            TRACK_URL,
            {

                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body:
                    payload,

                keepalive: true

            }
        ).catch(
            () => {}
        );
    }


    // =========================================================
    // INITIAL VISITOR ALERT
    // =========================================================

    /*
     * Small delay allows the page to finish loading
     * before the first tracking request.
     */

    setTimeout(
        () => {

            sendInitialVisit();

        },
        500
    );


    // =========================================================
    // SESSION END
    // =========================================================

    window.addEventListener(
        "pagehide",
        () => {

            sendSessionSummary();

        }
    );


    document.addEventListener(
        "visibilitychange",
        () => {

            if (
                document.visibilityState ===
                "hidden"
            ) {

                sendSessionSummary();

            }

        }
    );


})();
