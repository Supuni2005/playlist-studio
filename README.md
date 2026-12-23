# Playlist Studio

Playlist Studio is a Spotify-inspired playlist management web application developed as an individual software engineering project.

It recreates one focused feature of Spotify: **creating, organizing and managing music playlists**. The application uses a dark interface, a sample music catalogue and browser Local Storage to provide a simple playlist management experience.

## Live Demo

The application is deployed using GitHub Pages.

**Live Website:** https://supuni2005.github.io/playlist-studio/

## Features

### Playlist Management
- Create playlists with a name, description and customizable cover colour.
- Edit existing playlists.
- Delete playlists.
- View individual playlist details.
- Display the number of songs in each playlist.
- Save playlists automatically using browser Local Storage.

### Music Library
- Browse a sample catalogue of 12 songs.
- Search songs by title, artist, album or genre.
- Filter songs by genre.
- Clear search and filter selections.
- Add songs to playlists.
- Prevent duplicate songs from being added to the same playlist.

### Advanced Playlist Features
- Search playlists by name or description.
- Sort playlists by creation date, name or number of songs.
- Mark playlists as favourites.
- Filter to display favourite playlists only.
- Remove songs from playlists.
- Reorder songs using drag-and-drop or Move Up and Move Down controls.

### Accessibility
- Keyboard-accessible navigation and controls.
- Skip-to-main-content link.
- Visible keyboard focus indicators.
- Accessible playlist creation and editing modal.
- Modal focus trapping and focus restoration.
- Escape key support for closing the modal.
- Screen-reader announcements for playlist song changes.
- Accessible form validation and error messages.
- Keyboard-based song reordering as an alternative to drag-and-drop.

### Responsive Design
The interface is designed to work on:
- Desktop screens
- Tablets
- Mobile devices
- Small mobile screens

## Technology Stack

- **HTML5** – Application structure.
- **CSS3** – Styling, layouts and responsive design.
- **Vanilla JavaScript** – Application functionality and interactions.
- **Browser Local Storage** – Persistent playlist data.

No backend or external database is required.

## Running the Project Locally

### Requirements
- A modern web browser.
- Visual Studio Code (recommended).
- VS Code Live Server extension (recommended).

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Supuni2005/playlist-studio.git
   ```

2. Open the project folder:

   ```bash
   cd playlist-studio
   ```

3. Open the folder in Visual Studio Code.

4. Install the Live Server extension if it is not already installed.

5. Right-click `index.html` and select **Open with Live Server**.

6. The application will open in your browser.

You can also open `index.html` directly in a modern browser.

## Data Storage

Playlist Studio uses the browser's Local Storage to save playlist information.

- Playlists remain available after refreshing the page.
- Playlist changes are saved in the browser.
- Data is stored locally in the browser rather than on a remote server.

Clearing the browser's site data may remove saved playlists.

## Project Scope and Limitations

This project focuses specifically on playlist creation and management rather than recreating the entire Spotify platform.

The following Spotify features were intentionally excluded:

- **Spotify