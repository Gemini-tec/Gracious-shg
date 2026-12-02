document.addEventListener("DOMContentLoaded", function () {
    /*
     * Gracious SHG Admin Dashboard
     *
     * Charts are rendered with native Canvas APIs.
     * No external chart library is required.
     */


    /* =====================================================
       HELPERS
       ===================================================== */

    function getCanvas(id) {
        return document.getElementById(id);
    }


    function getContext(canvas) {
        return canvas ? canvas.getContext("2d") : null;
    }


    function resizeCanvas(canvas) {
        const rect = canvas.getBoundingClientRect();
        const ratio = window.devicePixelRatio || 1;

        canvas.width = rect.width * ratio;
        canvas.height = rect.height * ratio;

        const ctx = canvas.getContext("2d");

        ctx.setTransform(
            ratio,
            0,
            0,
            ratio,
            0,
            0
        );

        return {
            ctx: ctx,
            width: rect.width,
            height: rect.height,
        };
    }


    function number(value) {
        const parsed = Number(value);
        return Number.isFinite(parsed) ? parsed : 0;
    }


    function formatAmount(value) {
        return "KSh " + number(value).toLocaleString(
            "en-KE",
            {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
            }
        );
    }


    function roundedRect(
        ctx,
        x,
        y,
        width,
        height,
        radius
    ) {
        const r = Math.min(
            radius,
            width / 2,
            height / 2
        );

        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.arcTo(
            x + width,
            y,
            x + width,
            y + height,
            r
        );
        ctx.arcTo(
            x + width,
            y + height,
            x,
            y + height,
            r
        );
        ctx.arcTo(
            x,
            y + height,
            x,
            y,
            r
        );
        ctx.arcTo(
            x,
            y,
            x + width,
            y,
            r
        );
        ctx.closePath();
    }


    /* =====================================================
       FINANCIAL OVERVIEW CHART
       ===================================================== */

    function drawFinancialChart() {
        const canvas = getCanvas(
            "financialOverviewChart"
        );

        if (!canvas) {
            return;
        }

        const labels = JSON.parse(
            canvas.dataset.labels || "[]"
        );

        const savings = JSON.parse(
            canvas.dataset.savings || "[]"
        ).map(number);

        const repayments = JSON.parse(
            canvas.dataset.repayments || "[]"
        ).map(number);

        const chart = resizeCanvas(canvas);

        const ctx = chart.ctx;
        const width = chart.width;
        const height = chart.height;

        ctx.clearRect(
            0,
            0,
            width,
            height
        );


        /* -------------------------------------------------
           CHART DIMENSIONS
           ------------------------------------------------- */

        const padding = {
            top: 24,
            right: 20,
            bottom: 40,
            left: 58,
        };

        const chartWidth =
            width -
            padding.left -
            padding.right;

        const chartHeight =
            height -
            padding.top -
            padding.bottom;


        /* -------------------------------------------------
           DATA RANGE
           ------------------------------------------------- */

        const allValues = [
            ...savings,
            ...repayments,
        ];

        let maxValue = Math.max(
            ...allValues,
            0
        );

        if (maxValue <= 0) {
            maxValue = 100;
        }

        /*
         * Give the chart some breathing room above
         * the highest real value.
         */
        maxValue *= 1.18;


        /* -------------------------------------------------
           GRID
           ------------------------------------------------- */

        const gridSteps = 5;

        ctx.lineWidth = 1;
        ctx.font = "10px DM Sans, Arial, sans-serif";

        for (let i = 0; i <= gridSteps; i++) {

            const ratio =
                i / gridSteps;

            const y =
                padding.top +
                chartHeight * ratio;

            ctx.beginPath();

            ctx.moveTo(
                padding.left,
                y
            );

            ctx.lineTo(
                width - padding.right,
                y
            );

            ctx.strokeStyle = "#eee9e2";
            ctx.stroke();


            const value =
                maxValue -
                maxValue * ratio;

            ctx.fillStyle = "#9a938b";
            ctx.textAlign = "right";
            ctx.textBaseline = "middle";

            ctx.fillText(
                value >= 1000
                    ? "KSh " +
                      Math.round(value / 1000) +
                      "k"
                    : "KSh " +
                      Math.round(value),
                padding.left - 10,
                y
            );
        }


        /* -------------------------------------------------
           X AXIS LABELS
           ------------------------------------------------- */

        const count = Math.max(
            labels.length,
            1
        );

        labels.forEach(
            function (label, index) {

                const x =
                    padding.left +
                    (
                        index /
                        Math.max(count - 1, 1)
                    ) *
                    chartWidth;

                ctx.fillStyle = "#9a938b";
                ctx.font =
                    "10px DM Sans, Arial, sans-serif";

                ctx.textAlign = "center";
                ctx.textBaseline = "top";

                ctx.fillText(
                    label,
                    x,
                    height - 24
                );
            }
        );


        /* -------------------------------------------------
           POINT CALCULATION
           ------------------------------------------------- */

        function getPoint(value, index) {

            const x =
                padding.left +
                (
                    index /
                    Math.max(count - 1, 1)
                ) *
                chartWidth;

            const y =
                padding.top +
                chartHeight -
                (
                    value /
                    maxValue
                ) *
                chartHeight;

            return {
                x: x,
                y: y,
            };
        }


        function createPoints(data) {
            return data.map(
                function (value, index) {
                    return getPoint(
                        value,
                        index
                    );
                }
            );
        }


        const savingsPoints =
            createPoints(savings);

        const repaymentPoints =
            createPoints(repayments);


        /* -------------------------------------------------
           DRAW SMOOTH AREA
           ------------------------------------------------- */

        function drawArea(
            points,
            color,
            opacity
        ) {
            if (!points.length) {
                return;
            }

            const gradient =
                ctx.createLinearGradient(
                    0,
                    padding.top,
                    0,
                    height
                );

            gradient.addColorStop(
                0,
                color.replace(
                    "1)",
                    opacity + ")"
                )
            );

            gradient.addColorStop(
                1,
                color.replace(
                    "1)",
                    "0)"
                )
            );

            ctx.beginPath();

            ctx.moveTo(
                points[0].x,
                height - padding.bottom
            );

            ctx.lineTo(
                points[0].x,
                points[0].y
            );

            for (
                let i = 1;
                i < points.length;
                i++
            ) {
                const previous =
                    points[i - 1];

                const current =
                    points[i];

                const midpoint =
                    (
                        previous.x +
                        current.x
                    ) / 2;

                ctx.quadraticCurveTo(
                    midpoint,
                    previous.y,
                    current.x,
                    current.y
                );
            }

            ctx.lineTo(
                points[points.length - 1].x,
                height - padding.bottom
            );

            ctx.closePath();

            ctx.fillStyle = gradient;
            ctx.fill();
        }


        drawArea(
            savingsPoints,
            "rgba(95, 127, 69, 1)",
            "0.18"
        );


        drawArea(
            repaymentPoints,
            "rgba(184, 134, 11, 1)",
            "0.13"
        );


        /* -------------------------------------------------
           DRAW SMOOTH LINE
           ------------------------------------------------- */

        function drawLine(
            points,
            color
        ) {
            if (!points.length) {
                return;
            }

            ctx.beginPath();

            ctx.moveTo(
                points[0].x,
                points[0].y
            );

            for (
                let i = 1;
                i < points.length;
                i++
            ) {
                const previous =
                    points[i - 1];

                const current =
                    points[i];

                const midpoint =
                    (
                        previous.x +
                        current.x
                    ) / 2;

                ctx.quadraticCurveTo(
                    midpoint,
                    previous.y,
                    current.x,
                    current.y
                );
            }

            ctx.strokeStyle = color;
            ctx.lineWidth = 3;
            ctx.lineCap = "round";
            ctx.lineJoin = "round";
            ctx.stroke();


            /*
             * Draw the data points.
             */
            points.forEach(
                function (point) {

                    ctx.beginPath();

                    ctx.arc(
                        point.x,
                        point.y,
                        4,
                        0,
                        Math.PI * 2
                    );

                    ctx.fillStyle = "#ffffff";
                    ctx.fill();

                    ctx.lineWidth = 2;

                    ctx.strokeStyle =
                        color;

                    ctx.stroke();
                }
            );
        }


        drawLine(
            savingsPoints,
            "#5f7f45"
        );

        drawLine(
            repaymentPoints,
            "#b8860b"
        );


        /* -------------------------------------------------
           HOVER TOOLTIP
           ------------------------------------------------- */

        canvas.onmousemove =
            function (event) {

                const rect =
                    canvas.getBoundingClientRect();

                const mouseX =
                    event.clientX -
                    rect.left;

                let nearestIndex = 0;
                let nearestDistance =
                    Infinity;

                labels.forEach(
                    function (_, index) {

                        const pointX =
                            padding.left +
                            (
                                index /
                                Math.max(
                                    count - 1,
                                    1
                                )
                            ) *
                            chartWidth;

                        const distance =
                            Math.abs(
                                mouseX -
                                pointX
                            );

                        if (
                            distance <
                            nearestDistance
                        ) {
                            nearestDistance =
                                distance;

                            nearestIndex =
                                index;
                        }
                    }
                );


                /*
                 * Redraw chart first.
                 */
                drawFinancialChart();


                const savingsPoint =
                    savingsPoints[
                        nearestIndex
                    ];

                const repaymentPoint =
                    repaymentPoints[
                        nearestIndex
                    ];


                if (
                    !savingsPoint &&
                    !repaymentPoint
                ) {
                    return;
                }


                const tooltipWidth = 170;
                const tooltipHeight = 76;

                let tooltipX =
                    mouseX + 15;

                if (
                    tooltipX +
                    tooltipWidth >
                    width
                ) {
                    tooltipX =
                        mouseX -
                        tooltipWidth -
                        15;
                }

                const tooltipY = 15;


                ctx.save();

                roundedRect(
                    ctx,
                    tooltipX,
                    tooltipY,
                    tooltipWidth,
                    tooltipHeight,
                    10
                );

                ctx.fillStyle =
                    "rgba(59, 42, 31, 0.97)";

                ctx.fill();


                ctx.font =
                    "700 11px DM Sans, Arial, sans-serif";

                ctx.fillStyle = "#ffffff";
                ctx.textAlign = "left";

                ctx.fillText(
                    labels[nearestIndex] || "",
                    tooltipX + 13,
                    tooltipY + 17
                );


                ctx.font =
                    "600 10px DM Sans, Arial, sans-serif";

                ctx.fillStyle =
                    "#d9e5d2";

                ctx.fillText(
                    "Savings: " +
                    formatAmount(
                        savings[
                            nearestIndex
                        ]
                    ),
                    tooltipX + 13,
                    tooltipY + 38
                );


                ctx.fillStyle =
                    "#ead8a4";

                ctx.fillText(
                    "Repayments: " +
                    formatAmount(
                        repayments[
                            nearestIndex
                        ]
                    ),
                    tooltipX + 13,
                    tooltipY + 57
                );

                ctx.restore();
            };


        canvas.onmouseleave =
            function () {
                drawFinancialChart();
            };
    }


    /* =====================================================
       PAYMENT STATUS DONUT
       ===================================================== */

    function drawPaymentStatusChart() {

        const canvas = getCanvas(
            "paymentStatusChart"
        );

        if (!canvas) {
            return;
        }

        const completed =
            number(
                canvas.dataset.completed
            );

        const pending =
            number(
                canvas.dataset.pending
            );

        const failed =
            number(
                canvas.dataset.failed
            );

        const chart =
            resizeCanvas(canvas);

        const ctx = chart.ctx;
        const width = chart.width;
        const height = chart.height;

        ctx.clearRect(
            0,
            0,
            width,
            height
        );


        const total =
            completed +
            pending +
            failed;


        const centerX =
            width / 2;

        const centerY =
            height / 2;

        const radius =
            Math.min(
                width,
                height
            ) * 0.31;

        const lineWidth =
            Math.max(
                22,
                radius * 0.28
            );


        if (total === 0) {

            ctx.beginPath();

            ctx.arc(
                centerX,
                centerY,
                radius,
                0,
                Math.PI * 2
            );

            ctx.strokeStyle =
                "#eee9e2";

            ctx.lineWidth =
                lineWidth;

            ctx.stroke();

        } else {

            const values = [
                {
                    value: completed,
                    color: "#5f7f45",
                },
                {
                    value: pending,
                    color: "#b8860b",
                },
                {
                    value: failed,
                    color: "#5a4030",
                },
            ];


            let startAngle =
                -Math.PI / 2;


            values.forEach(
                function (item) {

                    if (item.value <= 0) {
                        return;
                    }

                    const slice =
                        (
                            item.value /
                            total
                        ) *
                        Math.PI *
                        2;

                    ctx.beginPath();

                    ctx.arc(
                        centerX,
                        centerY,
                        radius,
                        startAngle,
                        startAngle + slice
                    );

                    ctx.strokeStyle =
                        item.color;

                    ctx.lineWidth =
                        lineWidth;

                    ctx.lineCap =
                        "round";

                    ctx.stroke();

                    startAngle += slice;
                }
            );
        }


        /* -------------------------------------------------
           CENTER TEXT
           ------------------------------------------------- */

        ctx.textAlign =
            "center";

        ctx.textBaseline =
            "middle";

        ctx.fillStyle =
            "#3b2a1f";

        ctx.font =
            "800 25px DM Sans, Arial, sans-serif";

        ctx.fillText(
            total.toLocaleString(
                "en-KE"
            ),
            centerX,
            centerY - 6
        );

        ctx.fillStyle =
            "#817a73";

        ctx.font =
            "600 10px DM Sans, Arial, sans-serif";

        ctx.fillText(
            "TOTAL PAYMENTS",
            centerX,
            centerY + 18
        );
    }


    /* =====================================================
       MEMBER BAR
       ===================================================== */

    function updateMemberBar() {

        const bar =
            document.querySelector(
                ".member-bar-active"
            );

        if (!bar) {
            return;
        }

        const active =
            number(
                bar.dataset.active
            );

        const pending =
            number(
                bar.dataset.pending
            );

        const inactive =
            number(
                bar.dataset.inactive
            );

        const total =
            active +
            pending +
            inactive;


        if (total <= 0) {
            bar.style.width = "0%";
            return;
        }


        /*
         * The main segment represents the
         * active membership share.
         */
        bar.style.width =
            (
                active /
                total *
                100
            ) +
            "%";
    }


    /* =====================================================
       INITIAL RENDER
       ===================================================== */

    drawFinancialChart();

    drawPaymentStatusChart();

    updateMemberBar();


    /* =====================================================
       RESPONSIVE REDRAW
       ===================================================== */

    let resizeTimer;

    window.addEventListener(
        "resize",
        function () {

            clearTimeout(
                resizeTimer
            );

            resizeTimer =
                setTimeout(
                    function () {

                        drawFinancialChart();

                        drawPaymentStatusChart();

                        updateMemberBar();

                    },
                    150
                );
        }
    );
});
