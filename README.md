# Creative Agency Portfolio

A modern and responsive React application for showcasing creative agency projects. Users can browse projects, search through them dynamically, and add new projects using a form interface.

---

## Features

- Responsive landing page
- Dynamic project listing
- Add new projects using a form
- Real-time search and filtering
- Clean and modern UI
- Component-based architecture
- Unit testing with Vitest and React Testing Library

---

## Technologies Used

- React
- Vite
- Tailwind CSS
- JavaScript
- Vitest
- React Testing Library

---

## Project Structure

```txt
src/
│
├── components/
│   ├── Header.jsx
│   ├── ProjectForm.jsx
│   ├── SearchBar.jsx
│   ├── ProjectList.jsx
│   └── ProjectCard.jsx
│
├── tests/
│   ├── ProjectForm.test.jsx
│   └── SearchBar.test.jsx
│
├── App.jsx
├── main.jsx
└── index.css
```

---

## Installation

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_LINK
```

Move into the project folder:

```bash
cd project-showcase
```

Install dependencies:

```bash
npm install
```

---

## Running the Application

Start the development server:

```bash
npm run dev
```

Open your browser and visit:

```txt
http://localhost:5173
```

---

## Running Tests

Run unit tests using:

```bash
npm run test
```

---

## Application Features

### Add Projects

Users can:

- Enter a project title
- Add a project description
- Provide an image URL
- Submit the form to display the project dynamically

---

### Search Projects

The search feature filters projects instantly based on the project title.

---

### Responsive Design

The application is optimized for:

- Mobile devices
- Tablets
- Desktop screens

---

## Testing

The project includes unit tests for:

- Form submission
- Search bar rendering
- User interactions
- Component rendering

Testing tools used:

- Vitest
- React Testing Library

---

## Known Limitations

- Project data is stored only in component state
- Refreshing the browser resets added projects
- Image URLs must be valid online links

---

## Future Improvements

Possible future enhancements include:

- Firebase integration
- Authentication
- Project categories
- Dark mode
- Project detail modal
- Database persistence
- Image upload support

---

## Author

Created by Nasra Hassan

---

## License

This project is for educational purposes.