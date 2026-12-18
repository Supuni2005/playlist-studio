
// ==============================
// PLAYLIST MANAGEMENT
// ==============================

window.PlaylistManager = {

    getAll() {
        return window.PlaylistStorage.getPlaylists();
    },

    create(name, description, cover) {

        const playlists = this.getAll();

        // Prevent duplicate playlist names
        const duplicate = playlists.some(
            playlist =>
                playlist.name.toLowerCase() === name.toLowerCase()
        );

        if (duplicate) {
            return {
                success: false,
                message: "A playlist with this name already exists."
            };
        }

        const newPlaylist = {
            id: Date.now().toString(),
            name: name,
            description: description,
            cover: cover,
            songs: [],
            favorite: false,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        playlists.push(newPlaylist);

        const saved = window.PlaylistStorage.savePlaylists(playlists);

        if (!saved) {
            return {
                success: false,
                message: "Could not save your playlist. Please try again."
            };
        }

        return {
            success: true,
            playlist: newPlaylist
        };
    }

};
