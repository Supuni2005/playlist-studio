
document.addEventListener("DOMContentLoaded", function () {
    const songGrid = document.getElementById("songGrid");
    const songCount = document.getElementById("songCount");
    const searchInput = document.getElementById("songSearch");
    const genreFilter = document.getElementById("genreFilter");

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

            info.append(title, artist, album, genre);
            card.append(cover, info);
            songGrid.appendChild(card);
        });
    }

    function updateSongDisplay() {
        const query = searchInput.value;
        const genre = genreFilter.value;

        let songs = window.SongManager.search(query);

        if (genre !== "All") {
            songs = songs.filter(song => song.genre === genre);
        }

        renderSongs(songs);
    }

    searchInput.addEventListener("input", updateSongDisplay);
    genreFilter.addEventListener("change", updateSongDisplay);

    renderSongs(window.SongManager.getAll());
});
