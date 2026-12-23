
// ==============================
// SONG MANAGEMENT
// ==============================

window.SongManager = {

    getAll() {
        return Array.isArray(window.SongData)
            ? window.SongData
            : [];
    },

    getById(id) {
        const songId = Number(id);

        return this.getAll().find(
            song => song.id === songId
        );
    },

    search(query) {
        const searchTerm = String(query ?? "")
            .trim()
            .toLowerCase()
            .replace(/\s+/g, " ");

        if (!searchTerm) {
            return this.getAll();
        }

        return this.getAll().filter(song => {

            const searchableFields = [
                song.title,
                song.artist,
                song.album,
                song.genre
            ];

            return searchableFields.some(field =>
                String(field ?? "")
                    .toLowerCase()
                    .includes(searchTerm)
            );

        });
    },

    getByGenre(genre) {
        const selectedGenre = String(genre ?? "All")
            .trim()
            .toLowerCase();

        if (!selectedGenre || selectedGenre === "all") {
            return this.getAll();
        }

        return this.getAll().filter(song =>
            String(song.genre ?? "").toLowerCase() === selectedGenre
        );
    },

    filter(query, genre) {

        const matchingSongs = this.search(query);

        const selectedGenre = String(genre ?? "All")
            .trim()
            .toLowerCase();

        if (!selectedGenre || selectedGenre === "all") {
            return matchingSongs;
        }

        return matchingSongs.filter(song =>
            String(song.genre ?? "").toLowerCase() === selectedGenre
        );
    }

};
