// "See how it works" video modal
(function () {
    const modal = document.getElementById("video-modal");
    const frame = modal.querySelector(".video-frame");
    const template = document.getElementById("video-template");

    document.getElementById("video-open").addEventListener("click", function () {
        frame.replaceChildren(template.content.cloneNode(true));
        modal.showModal();
    });

    modal.querySelector(".video-close").addEventListener("click", function () {
        modal.close();
    });

    // The content fills the dialog, so a click on the dialog itself is on the backdrop.
    modal.addEventListener("click", function (event) {
        if (event.target === modal) modal.close();
    });

    // Runs however the modal closes, including Esc. Removing the player stops the video.
    modal.addEventListener("close", function () {
        frame.replaceChildren();
    });
})();
