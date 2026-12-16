

# Todo List Tracker Application

This app will help create and maintain list of tasks that we normally write down, plan and execute at home or at work.
React and Vite are used. Currently running in local server.
It helps users create, organize, update, and track everyday tasks for home or work.

## Features

- User login and logout
- Add new tasks
- Edit existing tasks
- Mark tasks as completed
- Delete tasks
- View all, active, and completed tasks
- Search and filter tasks
- Sort tasks by title or creation date
- Protected pages for authenticated users
- User profile with task statistics
## Screenshots

### Desktop View
![Desktop view of Todo List App](screenshots/desktop_todo_appview.jpg)

### Mobile View
![Mobile view of Todo List App](screenshots/mobile_todo_appview.jpg)

## Technologies Used

- **React** – Building the user interface with reusable components.
- **React Router** – Managing navigation and protected routes.
- **Vite** – Development server and production build tool.
- **JavaScript** – Application logic and functionality.
- **CSS Modules** – Component-specific styling.
   **React Context API** – Managing authentication state and sharing it across components.
- **React Hooks** – Managing component state, side effects, and reusable application logic.
- **useReducer** – Managing complex Todo application state and handling actions through a reducer.

## Design Decisions
This Todo application uses a very simple and user-friendly design to enter,  track action items that we normally keep track of at work and personal life.
- **Layout:** A structured layout with clearly separated sections for adding, viewing, filtering, and managing tasks.
- **Colors:** A consistent color scheme is used to distinguish actions and provide clear visual feedback. Different colors help users identify primary actions, completed tasks, and delete or edit options.
- **Responsive Design:** The layout adapts to different screen sizes to provide a consistent experience on desktop and mobile devices.
- **Usability:** Clear labels, buttons, and visual indicators make it easier for users to interact with the application.
- **Component-Based Styling:** Reusable React components and organized CSS help maintain consistent styling and make the application easier to maintain.
- **Accessibility:** Form labels, keyboard navigation, visible focus indicators, and appropriately sized interactive elements improve usability.


## Installation and Setup

### Prerequisites

- Node.js and npm installed.
- Git installed (if cloning the repository).

### Steps to Run Locally

1. Clone the repository:

   ```bash
   git clone https://github.com/vidhyasesh02-coder/todo-list.git
   ```

2. Navigate to the project directory:

   ```bash
   cd todo-list
   ```

3. Install the dependencies:

   ```bash
   npm install
   ```

4. Start the Vite development server:

   ```bash
   npm run dev
   ```

5. Open your browser and navigate to the local URL displayed in the terminal. The default Vite URL is:

   http://localhost:3001/

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm run lint` | Checks code for linting issues |
| `npm run preview` | Previews the production build locally |

## Project Status

This project is currently running locally as part of my React course final project.

## Future Improvements

Ability to enter recurring Todo actions.
Filter based on date range that the user enters.
Synch with calendar and synch with events
Categorize Todo as work or personal.

## License
This project is licensed under the MIT License.
See the [LICENSE](LICENSE) file for details.

## Contact Information
https://github.com/vidhyasesh02-coder