
document.addEventListener("DOMContentLoaded", function () {

    const songGrid = document.getElementById("songGrid");
    const songCount = document.getElementById("songCount");
    const searchInput = document.getElementById("songSearch");
    const genreFilter = document.getElementById("genreFilter");
    const clearSearchButton = document.getElementById("clearMusicSearch");

    // Display songs
    function renderSongs(songs) {

        songGrid.innerHTML = "";

        songCount.textContent =
            `${songs.length} ${songs.length === 1 ? "song" : "songs"}`;

        if (songs.length === 0) {
            songGrid.innerHTML = `
                <div class="song-empty-state">
                    <h3>No songs found</h3>
                    <p>Try another search or genre.</p>
                </div>
            `;
            return;
        }

        songs.forEach(song => {

            const card = document.createElement("article");
            card.className = "song-card";

            const cover = document.createElement("div");
            cover.className = `song-cover cover-${song.cover}`;
            cover.textContent = "♫";
            cover.setAttribute("aria-hidden", "true");

            const info = document.createElement("div");
            info.className = "song-info";

            const title = document.createElement("h3");
            title.textContent = song.title;

            const artist = document.createElement("p");
            artist.textContent = song.artist;

            const album = document.createElement("p");
            album.textContent = song.album;

            const genre = document.createElement("span");
            genre.className = "song-genre";
            genre.textContent = song.genre;

            const addButton = document.createElement("button");
            addButton.type = "button";
            addButton.className = "add-song-button";
            addButton.textContent = "+ Add to Playlist";
            addButton.dataset.songId = song.id;

            addButton.setAttribute(
                "aria-label",
                `Add ${song.title} to a playlist`
            );

            info.append(title, artist, album, genre, addButton);
            card.append(cover, info);
            songGrid.appendChild(card);

        });
    }

    // Search and genre filtering
    function updateSongDisplay() {

        const query = searchInput.value.trim();
        const genre = genreFilter.value;

        let songs = window.SongManager.search(query);

        if (genre !== "All") {
            songs = songs.filter(
                song => song.genre === genre
            );
        }

        renderSongs(songs);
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
    renderSongs(window.SongManager.getAll());

});
