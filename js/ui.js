
// ==============================
// PLAYLIST USER INTERFACE
// ==============================

window.PlaylistUI = {

    renderPlaylists() {

        const playlistGrid = document.getElementById("playlistGrid");
        const playlistCount = document.getElementById("playlistCount");

        if (!playlistGrid || !playlistCount) {
            return;
        }

        const playlists = window.PlaylistManager.getAll();

        playlistGrid.innerHTML = "";

        playlistCount.textContent =
            `${playlists.length} ${playlists.length === 1 ? "playlist" : "playlists"}`;

        if (playlists.length === 0) {

            const emptyState = document.createElement("div");
            emptyState.className = "empty-state";

            const icon = document.createElement("div");
            icon.className = "empty-icon";
            icon.textContent = "♫";

            const heading = document.createElement("h3");
            heading.textContent = "No playlists created yet";

            const message = document.createElement("p");
            message.textContent =
                "Create your first playlist to start organizing your music.";

            emptyState.append(icon, heading, message);
            playlistGrid.appendChild(emptyState);

            return;
        }

        playlists.forEach(playlist => {

            const card = document.createElement("article");
            card.className = "playlist-card user-playlist-card";

            const cover = document.createElement("div");
            cover.className = `playlist-cover cover-${playlist.cover}`;
            cover.textContent = "♫";

            const info = document.createElement("div");
            info.className = "playlist-info";

            const title = document.createElement("h3");
            title.textContent = playlist.name;

            const description = document.createElement("p");
            description.textContent =
                playlist.description || "Your personal music collection";

            const date = document.createElement("p");
            date.className = "playlist-date";
            date.textContent = "Created " +
                new Date(playlist.createdAt).toLocaleDateString();

            info.append(title, description, date);
            card.append(cover, info);

            playlistGrid.appendChild(card);
        });

    }

};
