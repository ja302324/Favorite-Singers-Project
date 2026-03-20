// JSON object with favorite singers data
const singers = [
    {
        name: "Theophilus Sunday",
        dob: "August 24, 1995",
        favoriteSong: "See Me, Odudu",
        genre: "Gospel"
    },
    {
        name: "David Dam",
        dob: "June 15, 1992",
        favoriteSong: "Rest on Me, Jesus Revealed",
        genre: "Gospel"
    },
    {
        name: "Sunmisola Agbegi",
        dob: "March 10, 1998",
        favoriteSong: "The Feast",
        genre: "Gospel"
    },
    {
        name: "Kaestrings",
        dob: "January 5, 1996",
        favoriteSong: "Do a Work in Me, Desire",
        genre: "Gospel"
    },
    {
        name: "Anendlessocean",
        dob: "September 20, 1997",
        favoriteSong: "Juba, Blind",
        genre: "Gospel"
    }
];

// Function to populate the table
function populateTable() {
    const tableBody = document.getElementById('singerTableBody');

    singers.forEach(singer => {
        const row = document.createElement('tr');

        const nameCell = document.createElement('td');
        nameCell.textContent = singer.name;
        row.appendChild(nameCell);

        const dobCell = document.createElement('td');
        dobCell.textContent = singer.dob;
        row.appendChild(dobCell);

        const songCell = document.createElement('td');
        songCell.textContent = singer.favoriteSong;
        row.appendChild(songCell);

        const genreCell = document.createElement('td');
        const badge = document.createElement('span');
        badge.className = 'genre-badge';
        badge.textContent = singer.genre;
        genreCell.appendChild(badge);
        row.appendChild(genreCell);

        tableBody.appendChild(row);
    });
}

window.addEventListener('load', populateTable);
