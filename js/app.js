
// ==============================
// PLAYLIST STUDIO APPLICATION
// ==============================

document.addEventListener("DOMContentLoaded", function () {

    const modal = document.getElementById("playlistModal");
    const form = document.getElementById("playlistForm");

    const nameInput = document.getElementById("playlistName");
    const descriptionInput = document.getElementById("playlistDescription");
    const coverInput = document.getElementById("playlistCover");

    const errorMessage = document.getElementById("formError");

    const closeButton = document.getElementById("closeModalButton");
    const cancelButton = document.getElementById("cancelModalButton");

    let previousFocus = null;

    // Open the modal
    function openModal() {

        previousFocus = document.activeElement;

        modal.hidden = false;
        errorMessage.textContent = "";

        nameInput.focus();
    }

    // Close the modal
    function closeModal() {

        modal.hidden = true;
        form.reset();
        errorMessage.textContent = "";

        if (previousFocus) {
            previousFocus.focus();
        }
    }

    // Connect both Create Playlist buttons
    const createButtons = document.querySelectorAll(
    ".sidebar-section .sidebar-action:first-of-type, .welcome-section .primary-button"
);

    createButtons.forEach(button => {
        button.addEventListener("click", openModal);
    });

    // Close buttons
    closeButton.addEventListener("click", closeModal);
    cancelButton.addEventListener("click", closeModal);

    // Close when clicking outside the modal
    modal.addEventListener("click", function (event) {

        if (event.target === modal) {
            closeModal();
        }

    });

    // Close using Escape
    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" && !modal.hidden) {
            closeModal();
        }

    });

    // Handle playlist creation
    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = nameInput.value.trim();
        const description = descriptionInput.value.trim();
        const cover = coverInput.value;

        errorMessage.textContent = "";

        if (!name) {
            errorMessage.textContent = "Please enter a playlist name.";
            nameInput.focus();
            return;
        }

        const result = window.PlaylistManager.create(
            name,
            description,
            cover
        );

        if (!result.success) {
            errorMessage.textContent = result.message;
            nameInput.focus();
            return;
        }

        // Refresh the playlist display
        window.PlaylistUI.renderPlaylists();

        // Close the form
        closeModal();

    });

    // Display previously saved playlists
    window.PlaylistUI.renderPlaylists();

});
