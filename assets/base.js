document.addEventListener("DOMContentLoaded", () => {
    $(".sources__button").each(function () {
        const btn = $(".sources__button");
        const content = $(".sources__content");

        btn.on("click", function () {
            if ($(this).hasClass("is-on")) {
                $(this).removeClass("is-on");
                $(this).text("Развернуть");
                content.slideUp(500);
            } else {
                $(this).addClass("is-on");
                $(this).text("Свернуть");
                content.slideDown(500);
            }
        });
    });

    ScrollOut({
        threshold: 0.3,
        once: true,
    });

    $(document).on("scroll", function () {
        $(".header__up").toggleClass(
            "is-shown",
            document.documentElement.scrollTop > 200
        );
    });

    $(".open-pop").on("click", function () {
        var popupId = $(this).data("popup-link");
        var $popup = $("body").find(`[data-popup='${popupId}']`);
        $popup.addClass("active");
        $("body").css("overflow", "hidden");
    });

    $(".close-pop").on("click", function () {
        var $popup = $(this).closest(".popup-overlay");
        $popup.removeClass("active");
        $("body").css("overflow", "auto");
    });

    $(".stop-video").on("click", function () {
        $(".video-js")[0].player.pause();
    });
});
