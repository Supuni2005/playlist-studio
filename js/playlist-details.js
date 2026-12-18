
document.addEventListener("DOMContentLoaded", function () {
    const playlistGrid = document.getElementById("playlistGrid");
    const playlistDetails = document.getElementById("playlistDetails");
    const backButton = document.getElementById("backToPlaylistsButton");
    const songList = document.getElementById("playlistSongList");

    const playlistsSection = playlistGrid
        ? playlistGrid.closest(".created-playlists-section")
        : null;

    const musicLibrary = document.getElementById("musicLibrary");

    let currentPlaylistId = null;

    function renderPlaylistSongs(playlist) {
        songList.innerHTML = "";

        const songIds = window.PlaylistManager.getSongs(playlist.id);

        if (songIds.length === 0) {
            songList.innerHTML = `
                <div class="empty-state">
                    <h3>No songs in this playlist yet</h3>
                    <p>Explore Music and add your favourite songs.</p>
                </div>
            `;
            return;
        }

        songIds.forEach(function (songId, index) {
            const song = window.SongManager.getById(songId);

            if (!song) return;

            const songRow = document.createElement("div");
            songRow.className = "playlist-song-row";

            songRow.innerHTML = `
                <span class="song-number">${index + 1}</span>

                <div class="playlist-song-info">
                    <h4></h4>
                    <p></p>
                </div>

                <span class="playlist-song-album"></span>
                <span class="playlist-song-duration"></span>

                <button
                    type="button"
                    class="remove-song-button"
                    data-song-id="${song.id}"
                    aria-label="Remove ${song.title} from playlist"
                >
                    Remove
                </button>
            `;

            songRow.querySelector("h4").textContent = song.title;
            songRow.querySelector(".playlist-song-info p").textContent =
                song.artist;
            songRow.querySelector(".playlist-song-album").textContent =
                song.album;
            songRow.querySelector(".playlist-song-duration").textContent =
                song.duration;

            songList.appendChild(songRow);
        });
    }

    function openPlaylistDetails(playlistId) {
        const playlists = window.PlaylistManager.getAll();

        const playlist = playlists.find(
            item => item.id === playlistId
        );

        if (!playlist) {
            alert("Playlist not found.");
            return;
        }

        currentPlaylistId = playlistId;

        document.getElementById("detailsPlaylistName").textContent =
            playlist.name;

        document.getElementById("detailsPlaylistDescription").textContent =
            playlist.description || "No description available.";

        renderPlaylistSongs(playlist);

        if (playlistsSection) {
            playlistsSection.hidden = true;
        }

        playlistDetails.hidden = false;

        if (musicLibrary) {
            musicLibrary.hidden = false;
        }

        playlistDetails.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });
    }

    if (playlistGrid) {
        playlistGrid.addEventListener("click", function (event) {
            const viewButton = event.target.closest(
                '[data-action="view"]'
            );

            if (!viewButton) return;

            openPlaylistDetails(viewButton.dataset.id);
        });
    }

    songList.addEventListener("click", function (event) {
        const removeButton = event.target.closest(".remove-song-button");

        if (!removeButton || !currentPlaylistId) return;

        const songId = Number(removeButton.dataset.songId);

        const result = window.PlaylistManager.removeSong(
            currentPlaylistId,
            songId
        );

        if (!result.success) {
            alert(result.message);
            return;
        }

        const playlist = window.PlaylistManager.getAll().find(
            item => item.id === currentPlaylistId
        );

        if (playlist) {
    renderPlaylistSongs(playlist);

    // Update playlist cards immediately
    window.PlaylistUI.renderPlaylists();
}

alert(result.message);
    });

    if (backButton) {
        backButton.addEventListener("click", function () {
            playlistDetails.hidden = true;

            if (playlistsSection) {
                playlistsSection.hidden = false;

                playlistsSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }

            currentPlaylistId = null;
        });
    }
});
