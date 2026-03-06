# Oritso - Task Management Application

A modern Angular application for managing tasks with full CRUD operations, built with Angular 20 and Server-Side Rendering (SSR) support.

## Features

- **Task Management**: Create, read, update, and delete tasks
- **Task Details**: View comprehensive task information including title, description, due date, status, and remarks
- **Task Status Tracking**: Track task status (Pending, Completed, etc.)
- **Responsive Design**: Modern, responsive UI built with Angular components
- **Server-Side Rendering**: Optimized for performance with Angular SSR
- **Lazy Loading**: Efficient routing with lazy-loaded components

## Tech Stack

- **Framework**: Angular 20
- **Language**: TypeScript
- **Styling**: CSS
- **Build Tool**: Angular CLI
- **Server-Side Rendering**: Angular SSR
- **Testing**: Jasmine + Karma

## Prerequisites

Before running this application, make sure you have the following installed:

- Node.js (version 18 or higher)
- npm (comes with Node.js)
- Angular CLI (install globally with `npm install -g @angular/cli`)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd oritso
```

2. Install dependencies:
```bash
npm install
```

## Development

### Development Server

To start a local development server, run:

```bash
npm start
# or
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

### Building

To build the project for production, run:

```bash
npm run build
# or
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

### Server-Side Rendering

To serve the application with SSR, run:

```bash
npm run serve:ssr:Oritso
```

## Testing

### Unit Tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
npm test
# or
ng test
```

### End-to-End Tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

## Code Scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Project Structure

```
src/
├── app/
│   ├── app.config.ts          # Application configuration
│   ├── app.routes.ts          # Route definitions
│   ├── app.component.ts       # Root component
│   ├── navbar.component.ts    # Navigation component
│   └── tasks/                 # Task management module
│       ├── task-list.component.ts     # Task list view
│       ├── task-detail.component.ts   # Task detail view
│       ├── task-form.component.ts     # Task create/edit form
│       ├── task.model.ts              # Task data model
│       └── tasks.service.ts           # Task data service
├── main.ts                   # Application bootstrap
├── styles.css               # Global styles
└── index.html              # Main HTML template
```

## Available Scripts

- `npm start` - Start development server
- `npm run build` - Build for production
- `npm test` - Run unit tests
- `npm run watch` - Build in watch mode
- `npm run serve:ssr:Oritso` - Serve with SSR

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
