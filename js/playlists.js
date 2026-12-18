
// ==============================
// PLAYLIST MANAGEMENT
// ==============================

window.PlaylistManager = {

    getAll() {
        return window.PlaylistStorage.getPlaylists();
    },

    create(name, description, cover) {

        const playlists = this.getAll();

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
            name,
            description,
            cover,
            songs: [],
            favorite: false,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        playlists.push(newPlaylist);

        if (!window.PlaylistStorage.savePlaylists(playlists)) {
            return {
                success: false,
                message: "Could not save your playlist. Please try again."
            };
        }

        return {
            success: true,
            playlist: newPlaylist
        };
    },

    update(id, name, description, cover) {

        const playlists = this.getAll();

        const playlist = playlists.find(
            item => item.id === id
        );

        if (!playlist) {
            return {
                success: false,
                message: "Playlist not found."
            };
        }

        const duplicate = playlists.some(
            item =>
                item.id !== id &&
                item.name.toLowerCase() === name.toLowerCase()
        );

        if (duplicate) {
            return {
                success: false,
                message: "Another playlist already uses this name."
            };
        }

        playlist.name = name;
        playlist.description = description;
        playlist.cover = cover;
        playlist.updatedAt = new Date().toISOString();

        if (!window.PlaylistStorage.savePlaylists(playlists)) {
            return {
                success: false,
                message: "Could not update your playlist. Please try again."
            };
        }

        return {
            success: true,
            playlist
        };
    },

    delete(id) {

        const playlists = this.getAll();

        const updatedPlaylists = playlists.filter(
            playlist => playlist.id !== id
        );

        if (updatedPlaylists.length === playlists.length) {
            return {
                success: false,
                message: "Playlist not found."
            };
        }

        if (!window.PlaylistStorage.savePlaylists(updatedPlaylists)) {
            return {
                success: false,
                message: "Could not delete your playlist. Please try again."
            };
        }

        return {
            success: true
        };
    }

};
