
// ==============================
// PLAYLIST STORAGE
// ==============================

window.PlaylistStorage = {

    getPlaylists() {
        try {
            const savedPlaylists = localStorage.getItem("playlistStudio");

            return savedPlaylists ? JSON.parse(savedPlaylists) : [];

        } catch (error) {
            console.error("Could not load playlists:", error);
            return [];
        }
    },

    savePlaylists(playlists) {
        try {
            localStorage.setItem(
                "playlistStudio",
                JSON.stringify(playlists)
            );

            return true;

        } catch (error) {
            console.error("Could not save playlists:", error);
            return false;
        }
    }

};
