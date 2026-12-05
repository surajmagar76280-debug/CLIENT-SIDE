$(document).ready(function() {
    $(".gallery-image").each(function() {
        const image = $(this);
        image.wrap(
            '<button type="button" class="gallery-open"></button>'
        );
        image.parent().attr(
            "aria-label",
            "Enlarge " + image.attr("alt")
        );
    });
    let lastButton = null;
    $(".gallery-open").click(function() {
        lastButton = this;
        const image = $(this).find("img");
        const imageSource = image.attr("src");
        const imageDescription = image.attr("alt");
        const caption = $(this)
            .closest(".gallery-item")
            .find("figcaption")
            .text();
        $("#gallery-modal-image").attr("src", imageSource);
        $("#gallery-modal-image").attr("alt", imageDescription);
        $("#gallery-modal-caption").text(caption);
        $("#gallery-modal").fadeIn(300, function() {
            $("#close-gallery").trigger("focus");
        });
    });
    function closeGallery() {
        $("#gallery-modal").fadeOut(300, function() {
            if (lastButton) {
                lastButton.focus();
            }
        });
    }
    $("#close-gallery").click(function() {
        closeGallery();
    });
    $(document).keydown(function(event) {
        if (event.key === "Escape" &&
            $("#gallery-modal").is(":visible")) {
            closeGallery();
        }
    });
    $("#gallery-modal").click(function(event) {
        if (event.target === this) {
            closeGallery();
        }
    });
});