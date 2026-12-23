
// ==============================
// PLAYLIST MANAGEMENT
// ==============================

window.PlaylistManager = {

    // ==============================
    // GET ALL PLAYLISTS
    // ==============================

    getAll() {
        return window.PlaylistStorage.getPlaylists();
    },

    // ==============================
    // VALIDATE PLAYLIST NAME
    // ==============================

    validateName(name, playlists, currentId = null) {

        if (typeof name !== "string" || !name.trim()) {
            return {
                success: false,
                message: "Please enter a playlist name."
            };
        }

        const trimmedName = name.trim();

        if (trimmedName.length > 50) {
            return {
                success: false,
                message: "Playlist names cannot exceed 50 characters."
            };
        }

        const duplicate = playlists.some(
            playlist =>
                playlist.id !== currentId &&
                typeof playlist.name === "string" &&
                playlist.name.trim().toLowerCase() ===
                    trimmedName.toLowerCase()
        );

        if (duplicate) {
            return {
                success: false,
                message: currentId
                    ? "Another playlist already uses this name."
                    : "A playlist with this name already exists."
            };
        }

        return {
            success: true,
            name: trimmedName
        };
    },

    // ==============================
    // CREATE PLAYLIST
    // ==============================

    create(name, description, cover) {

        const playlists = this.getAll();

        const validation = this.validateName(name, playlists);

        if (!validation.success) {
            return validation;
        }

        const newPlaylist = {
            id: Date.now().toString(),
            name: validation.name,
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

    // ==============================
    // UPDATE PLAYLIST
    // ==============================

    update(id, name, description, cover) {

        const playlists = this.getAll();

        const playlist = playlists.find(item => item.id === id);

        if (!playlist) {
            return {
                success: false,
                message: "Playlist not found."
            };
        }

        const validation = this.validateName(name, playlists, id);

        if (!validation.success) {
            return validation;
        }

        playlist.name = validation.name;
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

    // ==============================
    // DELETE PLAYLIST
    // ==============================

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

        return { success: true };
    },

    // ==============================
    // TOGGLE FAVORITE
    // ==============================

    toggleFavorite(id) {

        const playlists = this.getAll();

        const playlist = playlists.find(item => item.id === id);

        if (!playlist) {
            return {
                success: false,
                message: "Playlist not found."
            };
        }

        playlist.favorite = !playlist.favorite;

        if (!window.PlaylistStorage.savePlaylists(playlists)) {
            return {
                success: false,
                message: "Could not update favorite status. Please try again."
            };
        }

        return {
            success: true,
            favorite: playlist.favorite,
            message: playlist.favorite
                ? "Added to favorites."
                : "Removed from favorites."
        };
    },

    // ==============================
    // GET PLAYLIST SONGS
    // ==============================

    getSongs(playlistId) {

        const playlists = this.getAll();

        const playlist = playlists.find(
            item => item.id === playlistId
        );

        if (!playlist) {
            return [];
        }

        return playlist.songs || [];
    },

    // ==============================
    // ADD SONG
    // ==============================

    addSong(playlistId, songId) {

        const playlists = this.getAll();

        const playlist = playlists.find(
            item => item.id === playlistId
        );

        if (!playlist) {
            return {
                success: false,
                message: "Playlist not found."
            };
        }

        const song = window.SongManager.getById(songId);

        if (!song) {
            return {
                success: false,
                message: "Song not found."
            };
        }

        if (!playlist.songs) {
            playlist.songs = [];
        }

        const alreadyExists = playlist.songs.some(
            id => Number(id) === Number(songId)
        );

        if (alreadyExists) {
            return {
                success: false,
                message: "This song is already in the playlist."
            };
        }

        playlist.songs.push(song.id);
        playlist.updatedAt = new Date().toISOString();

        if (!window.PlaylistStorage.savePlaylists(playlists)) {
            return {
                success: false,
                message: "Could not add the song. Please try again."
            };
        }

        return {
            success: true,
            message: "Song added successfully."
        };
    },

    // ==============================
    // REMOVE SONG
    // ==============================

    removeSong(playlistId, songId) {

        const playlists = this.getAll();

        const playlist = playlists.find(
            item => item.id === playlistId
        );

        if (!playlist) {
            return {
                success: false,
                message: "Playlist not found."
            };
        }

        const originalLength = (playlist.songs || []).length;

        playlist.songs = (playlist.songs || []).filter(
            id => Number(id) !== Number(songId)
        );

        if (playlist.songs.length === originalLength) {
            return {
                success: false,
                message: "Song not found in this playlist."
            };
        }

        playlist.updatedAt = new Date().toISOString();

        if (!window.PlaylistStorage.savePlaylists(playlists)) {
            return {
                success: false,
                message: "Could not remove the song. Please try again."
            };
        }

        return {
            success: true,
            message: "Song removed successfully."
        };
    },

    // ==============================
    // REORDER SONGS
    // ==============================

    reorderSongs(playlistId, fromIndex, toIndex) {

        const playlists = this.getAll();

        const playlist = playlists.find(
            item => item.id === playlistId
        );

        if (!playlist) {
            return {
                success: false,
                message: "Playlist not found."
            };
        }

        const songs = [...(playlist.songs || [])];

        if (
            !Number.isInteger(fromIndex) ||
            !Number.isInteger(toIndex) ||
            fromIndex < 0 ||
            toIndex < 0 ||
            fromIndex >= songs.length ||
            toIndex >= songs.length
        ) {
            return {
                success: false,
                message: "Invalid song position."
            };
        }

        if (fromIndex === toIndex) {
            return {
                success: true,
                message: "Song order unchanged."
            };
        }

        const movedSong = songs.splice(fromIndex, 1)[0];

        songs.splice(toIndex, 0, movedSong);

        playlist.songs = songs;
        playlist.updatedAt = new Date().toISOString();

        if (!window.PlaylistStorage.savePlaylists(playlists)) {
            return {
                success: false,
                message: "Could not save the new song order. Please try again."
            };
        }

        return {
            success: true,
            message: "Song order updated successfully."
        };
    }

};
