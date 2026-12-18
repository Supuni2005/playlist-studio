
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

        // Empty state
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

        // Display playlist cards
        playlists.forEach(playlist => {

            const card = document.createElement("article");
            card.className = "playlist-card user-playlist-card";

            // Cover
            const cover = document.createElement("div");
            cover.className = `playlist-cover cover-${playlist.cover}`;
            cover.textContent = "♫";

            // Playlist information
            const info = document.createElement("div");
            info.className = "playlist-info";

            const title = document.createElement("h3");
            title.textContent = playlist.name;

            const description = document.createElement("p");
            description.textContent =
                playlist.description || "Your personal music collection";

            const date = document.createElement("p");
            date.className = "playlist-date";
            date.textContent =
                "Created " + new Date(playlist.createdAt).toLocaleDateString();

            const songCount = document.createElement("p");
            songCount.className = "playlist-song-count";

            const numberOfSongs = (playlist.songs || []).length;

            songCount.textContent =
                `${numberOfSongs} ${numberOfSongs === 1 ? "song" : "songs"}`;

            info.append(title, description, date, songCount);

            // Action buttons
            const actions = document.createElement("div");
            actions.className = "playlist-actions";

            const viewButton = document.createElement("button");
            viewButton.type = "button";
            viewButton.className = "view-playlist-button";
            viewButton.textContent = "View Playlist";
            viewButton.dataset.action = "view";
            viewButton.dataset.id = playlist.id;
            viewButton.setAttribute(
                "aria-label",
                `View ${playlist.name}`
            );

            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.className = "edit-playlist-button";
            editButton.textContent = "Edit";
            editButton.dataset.action = "edit";
            editButton.dataset.id = playlist.id;
            editButton.setAttribute(
                "aria-label",
                `Edit ${playlist.name}`
            );

            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.className = "delete-playlist-button";
            deleteButton.textContent = "Delete";
            deleteButton.dataset.action = "delete";
            deleteButton.dataset.id = playlist.id;
            deleteButton.setAttribute(
                "aria-label",
                `Delete ${playlist.name}`
            );

            actions.append(viewButton, editButton, deleteButton);

            card.append(cover, info, actions);

            playlistGrid.appendChild(card);

        });

    }

};
