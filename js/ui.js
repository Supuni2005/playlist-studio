
// ==============================
// PLAYLIST USER INTERFACE
// ==============================

window.PlaylistUI = {

    searchTerm: "",
    sortOption: "newest",
    favoriteFilter: "all",

    renderPlaylists() {

        const playlistGrid = document.getElementById("playlistGrid");
        const playlistCount = document.getElementById("playlistCount");

        if (!playlistGrid || !playlistCount) return;

        const allPlaylists = window.PlaylistManager.getAll();

        // Search playlists
        let playlists = allPlaylists.filter(playlist =>
            playlist.name.toLowerCase().includes(this.searchTerm) ||
            (playlist.description || "").toLowerCase().includes(this.searchTerm)
        );

        // Filter favorites
        if (this.favoriteFilter === "favorites") {
            playlists = playlists.filter(playlist => playlist.favorite === true);
        }

        // Sort playlists
        playlists.sort((a, b) => {

            if (this.sortOption === "newest") {
                return new Date(b.createdAt) - new Date(a.createdAt);
            }

            if (this.sortOption === "oldest") {
                return new Date(a.createdAt) - new Date(b.createdAt);
            }

            if (this.sortOption === "name") {
                return a.name.localeCompare(b.name);
            }

            if (this.sortOption === "songs") {
                return (b.songs || []).length - (a.songs || []).length;
            }

            return 0;
        });

        playlistGrid.innerHTML = "";

        playlistCount.textContent =
            `${allPlaylists.length} ${allPlaylists.length === 1 ? "playlist" : "playlists"}`;

        // No playlists exist
        if (allPlaylists.length === 0) {

            playlistGrid.innerHTML = `
                <div class="empty-state">
                    <div class="empty-icon">♫</div>
                    <h3>No playlists created yet</h3>
                    <p>Create your first playlist to start organizing your music.</p>
                </div>
            `;

            return;
        }

        // No matching playlists
        if (playlists.length === 0) {

            playlistGrid.innerHTML = `
                <div class="empty-state">
                    <h3>No matching playlists found</h3>
                    <p>Try changing your search or favorite filter.</p>
                </div>
            `;

            return;
        }

        // Display playlist cards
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
            date.textContent =
                "Created " + new Date(playlist.createdAt).toLocaleDateString();

            const songCount = document.createElement("p");
            songCount.className = "playlist-song-count";

            const numberOfSongs = (playlist.songs || []).length;

            songCount.textContent =
                `${numberOfSongs} ${numberOfSongs === 1 ? "song" : "songs"}`;

            info.append(title, description, date, songCount);

            const actions = document.createElement("div");
            actions.className = "playlist-actions";

            // Favorite button
            const favoriteButton = document.createElement("button");
            favoriteButton.type = "button";
            favoriteButton.className = "favorite-playlist-button";

            favoriteButton.textContent = playlist.favorite
                ? "★ Favorited"
                : "☆ Favorite";

            favoriteButton.dataset.action = "favorite";
            favoriteButton.dataset.id = playlist.id;

            favoriteButton.setAttribute(
                "aria-pressed",
                playlist.favorite ? "true" : "false"
            );

            favoriteButton.setAttribute(
                "aria-label",
                playlist.favorite
                    ? `Remove ${playlist.name} from favorites`
                    : `Add ${playlist.name} to favorites`
            );

            if (playlist.favorite) {
                favoriteButton.classList.add("is-favorite");
            }

            // View button
            const viewButton = document.createElement("button");
            viewButton.type = "button";
            viewButton.className = "view-playlist-button";
            viewButton.textContent = "View Playlist";
            viewButton.dataset.action = "view";
            viewButton.dataset.id = playlist.id;

            // Edit button
            const editButton = document.createElement("button");
            editButton.type = "button";
            editButton.className = "edit-playlist-button";
            editButton.textContent = "Edit";
            editButton.dataset.action = "edit";
            editButton.dataset.id = playlist.id;

            // Delete button
            const deleteButton = document.createElement("button");
            deleteButton.type = "button";
            deleteButton.className = "delete-playlist-button";
            deleteButton.textContent = "Delete";
            deleteButton.dataset.action = "delete";
            deleteButton.dataset.id = playlist.id;

            actions.append(
                favoriteButton,
                viewButton,
                editButton,
                deleteButton
            );

            card.append(cover, info, actions);

            playlistGrid.appendChild(card);
        });
    },

    initializeFilters() {

        const searchInput = document.getElementById("playlistSearch");
        const sortSelect = document.getElementById("playlistSort");
        const favoriteSelect = document.getElementById("playlistFavoriteFilter");

        if (searchInput) {
            searchInput.addEventListener("input", event => {
                this.searchTerm = event.target.value.trim().toLowerCase();
                this.renderPlaylists();
            });
        }

        if (sortSelect) {
            sortSelect.addEventListener("change", event => {
                this.sortOption = event.target.value;
                this.renderPlaylists();
            });
        }

        if (favoriteSelect) {
            favoriteSelect.addEventListener("change", event => {
                this.favoriteFilter = event.target.value;
                this.renderPlaylists();
            });
        }
    },

    initializeFavoriteButtons() {

        const playlistGrid = document.getElementById("playlistGrid");

        if (!playlistGrid) return;

        playlistGrid.addEventListener("click", event => {

            const button = event.target.closest(
                ".favorite-playlist-button"
            );

            if (!button) return;

            const playlistId = button.dataset.id;

            const result = window.PlaylistManager.toggleFavorite(
                playlistId
            );

            if (result.success) {
                this.renderPlaylists();
            } else {
                alert(result.message);
            }
        });
    }
};

// Initialize playlist interface
document.addEventListener("DOMContentLoaded", function () {
    window.PlaylistUI.initializeFilters();
    window.PlaylistUI.initializeFavoriteButtons();
    window.PlaylistUI.renderPlaylists();
});
