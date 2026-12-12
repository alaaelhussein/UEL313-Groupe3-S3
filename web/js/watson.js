$(function () {
    // Filter links as the user types.
    $("#linkFilter").on("input", function () {
        var search = $(this).val().toLowerCase();

        $(".link-card").each(function () {
            var content = $(this).text().toLowerCase();
            $(this).closest(".link-column").toggle(content.indexOf(search) !== -1);
        });
    });

    // Enable Bootstrap tooltips.
    $('[data-toggle="tooltip"]').tooltip();

    // Show the Back to top button after scrolling.
    var backToTop = $("#backToTop");

    $(window).on("scroll", function () {
        backToTop.toggle($(this).scrollTop() > 200);
    });

    backToTop.on("click", function () {
        $("html, body").animate({ scrollTop: 0 }, 500);
    });
});
