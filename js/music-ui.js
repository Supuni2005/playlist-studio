
document.addEventListener("DOMContentLoaded", function () {

    const songGrid = document.getElementById("songGrid");
    const songCount = document.getElementById("songCount");
    const searchInput = document.getElementById("songSearch");
    const genreFilter = document.getElementById("genreFilter");
    const clearSearchButton = document.getElementById("clearMusicSearch");
    const announcements = document.getElementById("accessibilityAnnouncements");

    if (
        !songGrid ||
        !songCount ||
        !searchInput ||
        !genreFilter
    ) {
        console.error("Music library elements could not be found.");
        return;
    }

    let announcementTimeout;

    // Screen reader announcements
    function announce(message) {

        if (!announcements) return;

        clearTimeout(announcementTimeout);

        announcements.textContent = "";

        announcementTimeout = setTimeout(() => {
            announcements.textContent = message;
        }, 100);

    }

    // Display songs
    function renderSongs(songs) {

        songGrid.innerHTML = "";

        songCount.textContent =
            `${songs.length} ${songs.length === 1 ? "song" : "songs"}`;

        if (songs.length === 0) {

            const emptyState = document.createElement("div");
            emptyState.className = "song-empty-state";

            const heading = document.createElement("h3");
            const description = document.createElement("p");

            if (window.SongManager.getAll().length === 0) {
                heading.textContent = "Music library is empty";
                description.textContent =
                    "There are currently no songs available.";
            } else {
                heading.textContent = "No songs found";
                description.textContent =
                    "Try another search term or select a different genre.";
            }

            emptyState.append(heading, description);
            songGrid.appendChild(emptyState);

            return;
        }

        songs.forEach(song => {

            const card = document.createElement("article");
            card.className = "song-card";

            const cover = document.createElement("div");

            cover.className = `song-cover cover-${song.cover || "one"}`;
            cover.textContent = "♫";
            cover.setAttribute("aria-hidden", "true");

            const info = document.createElement("div");
            info.className = "song-info";

            const title = document.createElement("h3");
            title.textContent = song.title || "Unknown Title";

            const artist = document.createElement("p");
            artist.textContent = song.artist || "Unknown Artist";

            const album = document.createElement("p");
            album.textContent = song.album || "Unknown Album";

            const genre = document.createElement("span");
            genre.className = "song-genre";
            genre.textContent = song.genre || "Unknown Genre";

            const addButton = document.createElement("button");
            addButton.type = "button";
            addButton.className = "add-song-button";
            addButton.textContent = "+ Add to Playlist";
            addButton.dataset.songId = song.id;

            addButton.setAttribute(
                "aria-label",
                `Add ${song.title || "song"} to a playlist`
            );

            info.append(title, artist, album, genre, addButton);
            card.append(cover, info);
            songGrid.appendChild(card);

        });

    }

    // Search and genre filtering
    function updateSongDisplay() {

        const query = searchInput.value;
        const genre = genreFilter.value;

        const songs = window.SongManager.filter(query, genre);

        renderSongs(songs);

        if (query.trim() || genre !== "All") {

            announce(
                `${songs.length} ${songs.length === 1 ? "song" : "songs"} found.`
            );

        }

    }

    // Search events
    searchInput.addEventListener("input", updateSongDisplay);
    genreFilter.addEventListener("change", updateSongDisplay);

    // Clear search and filters
    if (clearSearchButton) {

        clearSearchButton.addEventListener("click", function () {

            searchInput.value = "";
            genreFilter.value = "All";

            updateSongDisplay();

            searchInput.focus();

            announce("Search and genre filters cleared. All songs displayed.");

        });

    }

    // Add song to playlist
    songGrid.addEventListener("click", function (event) {

        const button = event.target.closest(".add-song-button");

        if (!button) return;

        const songId = Number(button.dataset.songId);
        const playlists = window.PlaylistManager.getAll();

        if (playlists.length === 0) {
            alert("Please create a playlist before adding songs.");
            return;
        }

        const playlistOptions = playlists
            .map((playlist, index) =>
                `${index + 1}. ${playlist.name}`
            )
            .join("\n");

        const choice = prompt(
            "Choose a playlist by entering its number:\n\n" +
            playlistOptions
        );

        if (choice === null) return;

        const selectedIndex = Number(choice) - 1;

        if (
            !Number.isInteger(selectedIndex) ||
            selectedIndex < 0 ||
            selectedIndex >= playlists.length
        ) {
            alert("Invalid playlist selection.");
            return;
        }

        const selectedPlaylist = playlists[selectedIndex];

        const result = window.PlaylistManager.addSong(
            selectedPlaylist.id,
            songId
        );

        if (result.success) {
            window.PlaylistUI.renderPlaylists();
        }

        alert(result.message);

    });

    // Initial display
    updateSongDisplay();

});
