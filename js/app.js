
// ==============================
// PLAYLIST STUDIO APPLICATION
// ==============================

document.addEventListener("DOMContentLoaded", function () {

    const modal = document.getElementById("playlistModal");
    const form = document.getElementById("playlistForm");

    const nameInput = document.getElementById("playlistName");
    const descriptionInput = document.getElementById("playlistDescription");
    const coverInput = document.getElementById("playlistCover");

    const nameError = document.getElementById("playlistNameError");
    const descriptionError = document.getElementById("playlistDescriptionError");
    const errorMessage = document.getElementById("formError");

    const closeButton = document.getElementById("closeModalButton");
    const cancelButton = document.getElementById("cancelModalButton");

    const modalTitle = document.getElementById("modalTitle");
    const saveButton = document.getElementById("savePlaylistButton");

    const playlistGrid = document.getElementById("playlistGrid");

    const appContainer = document.querySelector(".app-container");

    let previousFocus = null;
    let editingPlaylistId = null;
    let previousInertState = false;

    // ==============================
    // ACCESSIBLE FOCUS MANAGEMENT
    // ==============================

    function getFocusableElements() {

        const elements = modal.querySelectorAll(
            'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );

        return Array.from(elements).filter(element => {

            return (
                element.getClientRects().length > 0 &&
                !element.closest("[hidden]") &&
                element.getAttribute("aria-hidden") !== "true"
            );

        });

    }

    // ==============================
    // CLEAR VALIDATION ERRORS
    // ==============================

    function clearValidationErrors() {

        nameError.textContent = "";
        descriptionError.textContent = "";
        errorMessage.textContent = "";

        nameInput.setAttribute("aria-invalid", "false");
        descriptionInput.setAttribute("aria-invalid", "false");

    }

    // ==============================
    // SHOW FIELD ERROR
    // ==============================

    function showFieldError(input, errorElement, message) {

        errorElement.textContent = message;

        input.setAttribute("aria-invalid", "true");

        input.focus();

    }

    // ==============================
    // OPEN CREATE MODAL
    // ==============================

    function openCreateModal() {

        previousFocus = document.activeElement;

        if (appContainer) {
            previousInertState = appContainer.inert;
            appContainer.inert = true;
        }

        editingPlaylistId = null;

        form.reset();

        modalTitle.textContent = "Create a Playlist";
        saveButton.textContent = "Create Playlist";

        clearValidationErrors();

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

        if (appContainer) {
            previousInertState = appContainer.inert;
            appContainer.inert = true;
        }

        editingPlaylistId = id;

        nameInput.value = playlist.name;
        descriptionInput.value = playlist.description;
        coverInput.value = playlist.cover;

        modalTitle.textContent = "Edit Playlist";
        saveButton.textContent = "Save Changes";

        clearValidationErrors();

        modal.hidden = false;

        nameInput.focus();

    }

    // ==============================
    // CLOSE MODAL
    // ==============================

    function closeModal() {

        modal.hidden = true;

        if (appContainer) {
            appContainer.inert = previousInertState;
        }

        form.reset();

        editingPlaylistId = null;

        clearValidationErrors();

        if (previousFocus && document.contains(previousFocus)) {
            previousFocus.focus();
        }

        previousFocus = null;

    }

    // ==============================
    // KEYBOARD FOCUS MANAGEMENT
    // ==============================

    modal.addEventListener("keydown", function (event) {

        if (event.key !== "Tab") return;

        const visibleElements = getFocusableElements();

        if (visibleElements.length === 0) {
            event.preventDefault();
            return;
        }

        const firstElement = visibleElements[0];
        const lastElement = visibleElements[visibleElements.length - 1];

        if (
            event.shiftKey &&
            document.activeElement === firstElement
        ) {

            event.preventDefault();
            lastElement.focus();

        } else if (
            !event.shiftKey &&
            document.activeElement === lastElement
        ) {

            event.preventDefault();
            firstElement.focus();

        }

    });

    // ==============================
    // PREVENT FOCUS LEAVING MODAL
    // ==============================

    modal.addEventListener("focusout", function () {

        if (modal.hidden) return;

        setTimeout(function () {

            if (
                !modal.hidden &&
                !modal.contains(document.activeElement)
            ) {

                const focusableElements = getFocusableElements();

                if (focusableElements.length > 0) {
                    focusableElements[0].focus();
                }

            }

        }, 0);

    });

    // ==============================
    // CREATE BUTTONS
    // ==============================

    const createButtons = document.querySelectorAll(
        ".sidebar-section [data-nav='create'], .welcome-section .primary-button"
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
    // CLEAR ERRORS WHEN USER TYPES
    // ==============================

    nameInput.addEventListener("input", function () {

        nameError.textContent = "";

        nameInput.setAttribute("aria-invalid", "false");

        errorMessage.textContent = "";

    });

    descriptionInput.addEventListener("input", function () {

        descriptionError.textContent = "";

        descriptionInput.setAttribute("aria-invalid", "false");

        errorMessage.textContent = "";

    });

    // ==============================
    // SAVE PLAYLIST
    // ==============================

    form.addEventListener("submit", function (event) {

        event.preventDefault();

        clearValidationErrors();

        const name = nameInput.value.trim();
        const description = descriptionInput.value.trim();
        const cover = coverInput.value;

        if (!name) {

            showFieldError(
                nameInput,
                nameError,
                "Please enter a playlist name."
            );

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

            nameInput.setAttribute("aria-invalid", "true");

            nameInput.focus();

            return;

        }

        window.PlaylistUI.renderPlaylists();

        closeModal();

    });

    // ==============================
    // EDIT AND DELETE BUTTON EVENTS
    // ==============================

    if (playlistGrid) {

        playlistGrid.addEventListener("click", function (event) {

            const button = event.target.closest("button[data-action]");

            if (!button) return;

            const action = button.dataset.action;
            const id = button.dataset.id;

            if (action === "edit") {
                openEditModal(id);
            }

            if (action === "delete") {

                const confirmed = confirm(
                    "Are you sure you want to delete this playlist? This action cannot be undone."
                );

                if (!confirmed) return;

                const result = window.PlaylistManager.delete(id);

                if (!result.success) {
                    alert(result.message);
                    return;
                }

                window.PlaylistUI.renderPlaylists();

            }

        });

    }

    // ==============================
    // SIDEBAR NAVIGATION
    // ==============================

    const navigationLinks = document.querySelectorAll(".nav-link");
    const navigationButtons = document.querySelectorAll("[data-nav]");

    function showSection(sectionId, activeLink) {

        const section = document.getElementById(sectionId);

        if (!section) return;

        const playlistDetails = document.getElementById("playlistDetails");

        if (playlistDetails) {
            playlistDetails.hidden = true;
        }

        section.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

        navigationLinks.forEach(link => {
            link.classList.remove("active");
        });

        if (activeLink && activeLink.classList.contains("nav-link")) {
            activeLink.classList.add("active");
        }

    }

    navigationButtons.forEach(button => {

        button.addEventListener("click", function () {

            const action = button.dataset.nav;

            if (action === "create") {
                openCreateModal();
                return;
            }

            if (action === "home") {

                showSection("dashboard", button);

            }

            if (action === "search") {

                showSection("musicLibrary", button);

                document.getElementById("songSearch").focus();

            }

            if (action === "library") {

                showSection("createdPlaylists", button);

                window.PlaylistUI.favoriteFilter = "all";

                const favoriteFilter = document.getElementById(
                    "playlistFavoriteFilter"
                );

                if (favoriteFilter) {
                    favoriteFilter.value = "all";
                }

                window.PlaylistUI.renderPlaylists();

            }

            if (action === "favorites") {

                showSection("createdPlaylists", null);

                window.PlaylistUI.favoriteFilter = "favorites";

                const favoriteFilter = document.getElementById(
                    "playlistFavoriteFilter"
                );

                if (favoriteFilter) {
                    favoriteFilter.value = "favorites";
                }

                window.PlaylistUI.renderPlaylists();

                navigationLinks.forEach(link => {
                    link.classList.remove("active");
                });

            }

        });

    });

    // ==============================
    // INITIALIZE APPLICATION
    // ==============================

    window.PlaylistUI.renderPlaylists();

});
