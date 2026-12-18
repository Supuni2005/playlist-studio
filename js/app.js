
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

    const modalTitle = document.getElementById("modalTitle");
    const saveButton = document.getElementById("savePlaylistButton");

    let previousFocus = null;
    let editingPlaylistId = null;

    // ==============================
    // OPEN CREATE MODAL
    // ==============================

    function openCreateModal() {

        previousFocus = document.activeElement;

        editingPlaylistId = null;

        form.reset();

        modalTitle.textContent = "Create a Playlist";
        saveButton.textContent = "Create Playlist";

        errorMessage.textContent = "";

        modal.hidden = false;

        nameInput.focus();
    }

    // ==============================
    // OPEN EDIT MODAL
    // ==============================

    function openEditModal(id) {

        const playlists = window.PlaylistManager.getAll();

        const playlist = playlists.find(
            item => item.id === id
        );

        if (!playlist) {
            alert("Playlist not found.");
            return;
        }

        previousFocus = document.activeElement;

        editingPlaylistId = id;

        nameInput.value = playlist.name;
        descriptionInput.value = playlist.description;
        coverInput.value = playlist.cover;

        modalTitle.textContent = "Edit Playlist";
        saveButton.textContent = "Save Changes";

        errorMessage.textContent = "";

        modal.hidden = false;

        nameInput.focus();
    }

    // ==============================
    // CLOSE MODAL
    // ==============================

    function closeModal() {

        modal.hidden = true;

        form.reset();

        editingPlaylistId = null;

        errorMessage.textContent = "";

        if (previousFocus) {
            previousFocus.focus();
        }

    }

    // ==============================
    // CREATE BUTTONS
    // ==============================

    const createButtons = document.querySelectorAll(
        ".sidebar-section .sidebar-action:first-of-type, .welcome-section .primary-button"
    );

    createButtons.forEach(button => {
        button.addEventListener("click", openCreateModal);
    });

    // ==============================
    // MODAL CLOSE EVENTS
    // ==============================

    closeButton.addEventListener("click", closeModal);

    cancelButton.addEventListener("click", closeModal);

    modal.addEventListener("click", function (event) {

        if (event.target === modal) {
            closeModal();
        }

    });

    document.addEventListener("keydown", function (event) {

        if (event.key === "Escape" && !modal.hidden) {
            closeModal();
        }

    });

    // ==============================
    // SAVE PLAYLIST
    // ==============================

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = nameInput.value.trim();

        const description = descriptionInput.value.trim();

        const cover = coverInput.value;

        errorMessage.textContent = "";

        if (!name) {

            errorMessage.textContent =
                "Please enter a playlist name.";

            nameInput.focus();

            return;
        }

        let result;

        if (editingPlaylistId) {

            result = window.PlaylistManager.update(
                editingPlaylistId,
                name,
                description,
                cover
            );

        } else {

            result = window.PlaylistManager.create(
                name,
                description,
                cover
            );

        }

        if (!result.success) {

            errorMessage.textContent = result.message;

            nameInput.focus();

            return;
        }

        window.PlaylistUI.renderPlaylists();

        closeModal();

    });

    // ==============================
    // EDIT AND DELETE BUTTON EVENTS
    // ==============================

    document.getElementById("playlistGrid").addEventListener(
        "click",
        function (event) {

            const button = event.target.closest("button[data-action]");

            if (!button) {
                return;
            }

            const action = button.dataset.action;
            const id = button.dataset.id;

            if (action === "edit") {

                openEditModal(id);

            }

            if (action === "delete") {

                const confirmed = confirm(
                    "Are you sure you want to delete this playlist? This action cannot be undone."
                );

                if (!confirmed) {
                    return;
                }

                const result = window.PlaylistManager.delete(id);

                if (!result.success) {
                    alert(result.message);
                    return;
                }

                window.PlaylistUI.renderPlaylists();

            }

        }
    );

    // ==============================
    // INITIALIZE APPLICATION
    // ==============================

    window.PlaylistUI.renderPlaylists();

});
