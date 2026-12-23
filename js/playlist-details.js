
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
    let draggedIndex = null;

    // ==============================
    // ACCESSIBILITY ANNOUNCEMENTS
    // ==============================

    function announceAccessibility(message) {

        const announcement = document.getElementById(
            "accessibilityAnnouncements"
        );

        if (announcement) {
            announcement.textContent = "";

            setTimeout(function () {
                announcement.textContent = message;
            }, 50);
        }
    }

    // ==============================
    // RENDER PLAYLIST SONGS
    // ==============================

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
            songRow.draggable = true;
            songRow.dataset.index = index;

            songRow.innerHTML = `
                <span class="song-number">${index + 1}</span>

                <div class="playlist-song-info">
                    <h4></h4>
                    <p></p>
                </div>

                <span class="playlist-song-album"></span>
                <span class="playlist-song-duration"></span>

                <div class="song-order-actions">

                    <button
                        type="button"
                        class="move-song-button"
                        data-direction="up"
                        aria-label="Move ${song.title} up"
                        ${index === 0 ? "disabled" : ""}
                    >
                        ↑
                    </button>

                    <button
                        type="button"
                        class="move-song-button"
                        data-direction="down"
                        aria-label="Move ${song.title} down"
                        ${index === songIds.length - 1 ? "disabled" : ""}
                    >
                        ↓
                    </button>

                </div>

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

    // ==============================
    // REFRESH PLAYLIST
    // ==============================

    function refreshCurrentPlaylist(message) {

        const playlist = window.PlaylistManager.getAll().find(
            item => item.id === currentPlaylistId
        );

        if (!playlist) return;

        renderPlaylistSongs(playlist);

        window.PlaylistUI.renderPlaylists();

        if (message) {
            announceAccessibility(message);
        }
    }

    // ==============================
    // MOVE SONG
    // ==============================

    function moveSong(fromIndex, toIndex) {

        if (!currentPlaylistId) return;

        const songIds = window.PlaylistManager.getSongs(
            currentPlaylistId
        );

        const movedSong = window.SongManager.getById(
            songIds[fromIndex]
        );

        if (!movedSong) return;

        const result = window.PlaylistManager.reorderSongs(
            currentPlaylistId,
            fromIndex,
            toIndex
        );

        if (!result.success) {
            alert(result.message);
            return;
        }

        refreshCurrentPlaylist(
            `${movedSong.title} moved to position ${toIndex + 1}.`
        );

    }

    // ==============================
    // OPEN PLAYLIST DETAILS
    // ==============================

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

    // ==============================
    // VIEW PLAYLIST BUTTON
    // ==============================

    if (playlistGrid) {

        playlistGrid.addEventListener("click", function (event) {

            const viewButton = event.target.closest(
                '[data-action="view"]'
            );

            if (!viewButton) return;

            openPlaylistDetails(viewButton.dataset.id);

        });

    }

    // ==============================
    // REMOVE AND MOVE SONG BUTTONS
    // ==============================

    songList.addEventListener("click", function (event) {

        const removeButton = event.target.closest(
            ".remove-song-button"
        );

        if (removeButton && currentPlaylistId) {

            const songId = Number(removeButton.dataset.songId);

            const song = window.SongManager.getById(songId);

            const result = window.PlaylistManager.removeSong(
                currentPlaylistId,
                songId
            );

            if (!result.success) {
                alert(result.message);
                return;
            }

            refreshCurrentPlaylist(
                song
                    ? `${song.title} removed from playlist.`
                    : "Song removed from playlist."
            );

            return;
        }

        const moveButton = event.target.closest(
            ".move-song-button"
        );

        if (moveButton && currentPlaylistId) {

            const row = moveButton.closest(".playlist-song-row");

            const fromIndex = Number(row.dataset.index);

            const direction = moveButton.dataset.direction;

            const toIndex = direction === "up"
                ? fromIndex - 1
                : fromIndex + 1;

            moveSong(fromIndex, toIndex);

        }

    });

    // ==============================
    // DRAG AND DROP SUPPORT
    // ==============================

    songList.addEventListener("dragstart", function (event) {

        const row = event.target.closest(".playlist-song-row");

        if (!row) return;

        draggedIndex = Number(row.dataset.index);

        row.classList.add("dragging");

        if (event.dataTransfer) {
            event.dataTransfer.effectAllowed = "move";

            event.dataTransfer.setData(
                "text/plain",
                String(draggedIndex)
            );
        }

    });

    songList.addEventListener("dragover", function (event) {

        const row = event.target.closest(".playlist-song-row");

        if (!row) return;

        event.preventDefault();

        if (event.dataTransfer) {
            event.dataTransfer.dropEffect = "move";
        }

    });

    songList.addEventListener("drop", function (event) {

        const row = event.target.closest(".playlist-song-row");

        if (!row || draggedIndex === null) return;

        event.preventDefault();

        const targetIndex = Number(row.dataset.index);

        moveSong(draggedIndex, targetIndex);

        draggedIndex = null;

    });

    songList.addEventListener("dragend", function () {

        draggedIndex = null;

        songList.querySelectorAll(".playlist-song-row").forEach(
            row => row.classList.remove("dragging")
        );

    });

    // ==============================
    // BACK TO PLAYLISTS
    // ==============================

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
