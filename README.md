# Playlist Studio

Playlist Studio is an individual software engineering project inspired by Spotify's playlist management functionality. It is a responsive web application that allows users to create, organize and manage music playlists.

The project focuses on rebuilding one specific feature of Spotify rather than recreating the entire music streaming platform.

**Live Demo:** https://supuni2005.github.io/playlist-studio/

**GitHub Repository:** https://github.com/Supuni2005/playlist-studio

---

## 1. Features

### Playlist Management
- Create playlists with a name, description and customizable cover colour.
- Edit and delete playlists.
- View individual playlist details.
- Display the number of songs in each playlist.
- Automatically save playlist data using browser Local Storage.

### Music Library
- Browse a sample catalogue of 12 songs.
- Search songs by title, artist, album or genre.
- Filter songs by genre.
- Clear search and filter selections.
- Add songs to playlists.
- Prevent duplicate songs within the same playlist.

### Advanced Playlist Features
- Search playlists by name or description.
- Sort playlists by creation date, name or number of songs.
- Mark playlists as favourites.
- Filter favourite playlists.
- Remove songs from playlists.
- Reorder songs using drag-and-drop and Move Up/Move Down controls.

### Accessibility
- Keyboard-accessible navigation and controls.
- Skip-to-main-content link.
- Visible keyboard focus indicators.
- Accessible playlist creation and editing modal.
- Modal focus trapping and focus restoration.
- Escape key support for closing the modal.
- Screen-reader announcements for playlist changes.
- Accessible form validation and error messages.
- Keyboard-based song reordering.

### Responsive Design
The interface supports desktop, tablet and mobile screen sizes.

---

## 2. Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Page structure and application content |
| CSS3 | Styling, layouts and responsive design |
| Vanilla JavaScript (ES6+) | Application logic and interactions |
| Browser Local Storage | Persistent playlist data |

No external JavaScript framework, backend, database or build tool is required.

---

## 3. Architecture

Playlist Studio uses a simple client-side architecture. The application separates its responsibilities into HTML, CSS and JavaScript files.

### Project Structure

```text
playlist-studio/
│
├── index.html
├── README.md
├── .gitignore
│
├── css/
│   ├── style.css
│   ├── components.css
│   └── responsive.css
│
├── js/
│   ├── app.js
│   ├── data.js
│   ├── storage.js
│   ├── playlists.js
│   ├── songs.js
│   ├── search.js
│   ├── ui.js
│   ├── music-ui.js
│   └── playlist-details.js
│
└── assets/
    ├── images/
    └── icons/
```

### Main Components

**HTML – `index.html`**

Provides the main application structure, including the sidebar, dashboard, playlist sections, music library and playlist creation modal.

**CSS – `css/`**

- `style.css`: Main application styling.
- `components.css`: Reusable component styling, including cards, buttons, forms and modals.
- `responsive.css`: Responsive layouts for different screen sizes.

**JavaScript – `js/`**

- `app.js`: Application initialization, modal interactions and navigation.
- `data.js`: Sample music catalogue.
- `storage.js`: Loading and saving playlist information using Local Storage.
- `playlists.js`: Playlist operations, including creation, editing, deletion, favourites and song management.
- `songs.js`: Music catalogue retrieval, searching and genre filtering.
- `search.js`: Search-related functionality.
- `ui.js`: Playlist rendering, filtering, sorting and interface updates.
- `music-ui.js`: Music library rendering and song interactions.
- `playlist-details.js`: Playlist detail display, song removal and song reordering.

### Application Data Flow

1. The user interacts with the application through the browser interface.
2. JavaScript handles the user's actions.
3. Playlist operations are processed by the playlist management logic.
4. Playlist data is saved through the storage component.
5. The interface is updated to display the latest information.
6. When the application is reopened or refreshed, saved playlists are loaded from Local Storage.

---

## 4. Architectural Decisions

### Why Vanilla JavaScript?

Vanilla JavaScript was selected instead of a framework such as React because the project focuses on rebuilding a single application feature. It avoids unnecessary dependencies and build configuration while demonstrating core JavaScript, DOM manipulation and application logic.

### Why Local Storage?

Browser Local Storage was selected because the application does not require a remote database or user accounts. It provides a simple way to preserve playlists between page refreshes without implementing a backend.

### Why Separate JavaScript Files?

JavaScript functionality is separated into different files to make the application easier to understand, maintain and extend. Playlist management, storage, music catalogue operations and interface rendering have separate responsibilities.

### Why Keyboard-Based Song Reordering?

Drag-and-drop is useful for mouse users but may be difficult for people who navigate using a keyboard. Move Up and Move Down controls provide an alternative way to change song order using keyboard navigation.

### Why Responsive CSS?

Responsive layouts allow the application to remain usable on different screen sizes without requiring separate desktop and mobile applications.

---

## 5. Prerequisites

The following software is required or recommended to run the project.

| Requirement | Version | Required? |
|---|---|---|
| Google Chrome | 120 or later | Yes, or another supported modern browser |
| Git | 2.40 or later | Required for cloning |
| Visual Studio Code | 1.85 or later | Recommended |
| Live Server extension | Any compatible version | Optional |

**JavaScript runtime:** The browser provides the JavaScript runtime. A separate Node.js installation is not required.

**Package manager:** None required. The project does not use npm, Yarn or pnpm.

**Build tools:** None required.

**Backend:** None required.

**Database:** None required.

**Environment variables:** None. The application does not require `.env` files, API keys, passwords or external service credentials.

---

## 6. Running the Project Locally

Follow these instructions to run the application from a fresh clone.

### Step 1: Install Git

Install Git 2.40 or later if it is not already installed.

Download: https://git-scm.com/downloads

Verify the installation:

```bash
git --version
```

### Step 2: Clone the Repository

Open PowerShell or a terminal and run:

```bash
git clone https://github.com/Supuni2005/playlist-studio.git
```

### Step 3: Open the Project Folder

```bash
cd playlist-studio
```

### Step 4: Open in Visual Studio Code

If Visual Studio Code is installed, run:

```bash
code .
```

Alternatively, open Visual Studio Code manually and select the cloned `playlist-studio` folder.

### Step 5: Start the Application

**Option A – Using Live Server (recommended)**

1. Open Visual Studio Code.
2. Install the Live Server extension if necessary.
3. Open `index.html`.
4. Right-click inside the file.
5. Select **Open with Live Server**.

The application will open in your default browser.

**Option B – Open directly in a browser**

Open the project's `index.html` file using Google Chrome or another supported browser.

No dependency installation, compilation or build command is necessary.

---

## 7. Data Storage

Playlist Studio uses browser Local Storage to preserve playlist information.

The application stores playlist data under the following key:

```text
playlistStudio
```

The data is stored locally in the browser rather than on a remote server.

Important considerations:

- Playlists remain available after refreshing the page.
- Changes are saved in the browser's Local Storage.
- Data belongs to the browser and origin being used.
- Data is not automatically synchronized between devices or browsers.
- Clearing browser site data may permanently remove saved playlists.
- Private browsing settings or browser storage restrictions may prevent data from being preserved.

---

## 8. Project Scope and Limitations

Playlist Studio intentionally focuses on playlist creation and management.

The following features are not implemented:

- Spotify account authentication.
- Actual music streaming or playback.
- Spotify API integration.
- Spotify's complete music catalogue.
- User registration and login.
- Cloud synchronization between devices.
- Remote database storage.
- Sharing playlists between users.

These features were excluded to keep the project focused on one specific Spotify feature and to avoid unnecessary backend and third-party service integration.

### Known Limitations

- The music library contains only 12 sample songs.
- Playlist data is stored locally in the browser.
- Users cannot access their playlists automatically from another device or browser.
- Playlist data may be lost if the browser's site data is cleared.
- The project does not currently include an automated testing suite.

No other known reproducible defects have been documented at the time of writing.

---

## 9. Future Improvements

Possible improvements include:

- Importing and exporting playlists.
- Expanding the sample music catalogue.
- Additional playlist cover customization.
- Cloud-based data synchronization.
- Automated testing.

---

## 10. Original Product and Acknowledgement

Playlist Studio was inspired by Spotify's playlist creation and management functionality.

The project is an independent educational software engineering project and is not affiliated with, endorsed by or officially connected to Spotify.

**Original product:** https://www.spotify.com/

---

