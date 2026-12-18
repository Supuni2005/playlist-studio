
window.SongManager = {
    getAll() {
        return window.SongData;
    },

    getById(id) {
        return window.SongData.find(song => song.id === Number(id));
    },

    search(query) {
        const searchTerm = query.trim().toLowerCase();

        if (!searchTerm) {
            return this.getAll();
        }

        return this.getAll().filter(song =>
            song.title.toLowerCase().includes(searchTerm) ||
            song.artist.toLowerCase().includes(searchTerm) ||
            song.album.toLowerCase().includes(searchTerm) ||
            song.genre.toLowerCase().includes(searchTerm)
        );
    },

    getByGenre(genre) {
        if (!genre || genre === "All") {
            return this.getAll();
        }

        return this.getAll().filter(song => song.genre === genre);
    }
};
