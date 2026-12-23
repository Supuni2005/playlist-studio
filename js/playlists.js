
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

        const playlist = playlists.find(item => item.id === id);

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

        return { success: true };
    },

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
    // REORDER SONGS IN A PLAYLIST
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
