
// ==============================
// PLAYLIST STORAGE
// ==============================

window.PlaylistStorage = {

    // ==============================
    // LOAD PLAYLISTS
    // ==============================

    getPlaylists() {

        try {

            const savedPlaylists = localStorage.getItem("playlistStudio");

            if (!savedPlaylists) {
                return [];
            }

            const playlists = JSON.parse(savedPlaylists);

            if (!Array.isArray(playlists)) {

                throw new Error("Saved playlist data is invalid.");

            }

            return playlists;

        } catch (error) {

            console.error("Could not load playlists:", error);

            this.showStorageError(
                "Your playlists could not be loaded. Your browser storage may be unavailable or the saved data may be corrupted."
            );

            return [];

        }

    },

    // ==============================
    // SAVE PLAYLISTS
    // ==============================

    savePlaylists(playlists) {

        try {

            if (!Array.isArray(playlists)) {

                throw new Error("Invalid playlist data.");

            }

            localStorage.setItem(
                "playlistStudio",
                JSON.stringify(playlists)
            );

            return true;

        } catch (error) {

            console.error("Could not save playlists:", error);

            this.showStorageError(
                "Your changes could not be saved. Please check your browser storage settings or available storage space."
            );

            return false;

        }

    },

    // ==============================
    // DISPLAY STORAGE ERROR
    // ==============================

    showStorageError(message) {

        const announcement = document.getElementById(
            "accessibilityAnnouncements"
        );

        if (announcement) {

            announcement.textContent = "";

            setTimeout(() => {
                announcement.textContent = message;
            }, 50);

        }

        console.error(message);

    }

};