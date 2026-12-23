export const projects = [
  {
    title: "Organisation DB Fullstack",
    category: "Fullstack development",
    year: "",
    kind: "organisation-app",
    sourceUrl: "",
    tags: [
      "JavaScript",
      "HTML",
      "CSS",
      "Node.js",
      "Express",
      "MySQL",
      "Postman",
      "Git",
      "Docker",
      "DataGrip",
    ],
    description:
      "A fullstack organisation database application connecting a JavaScript, HTML, and CSS interface with Node.js, Express, and MySQL.",
    objective:
      "Give an organisation one place to view and manage its data through a web interface, instead of working directly in the database.",
    solution: [
      "Built the interface with JavaScript, HTML, and CSS.",
      "Developed a Node.js and Express backend that connects the interface to a MySQL database.",
      "Tested the API with Postman and used Docker to containerise the application.",
    ],
    learnings: [
      "How a request travels from the interface through the API to the database and back.",
      "Why testing the API on its own makes problems easier to locate.",
    ],
  },
  {
    title: "User Management System",
    category: "Fullstack & test automation",
    year: "2025",
    kind: "users",
    sourceUrl: "https://github.com/sanjanamathi18/user_management",
    tags: [
      "JavaScript",
      "Node.js",
      "Express",
      "MySQL",
      "Jest",
      "Playwright (JS)",
      "Postman",
      "GitHub Actions",
      "Docker",
      "Jenkins",
    ],
    description:
      "A fullstack application for managing user data, with unit, route, and end-to-end tests and a CI pipeline.",
    objective:
      "Create a web application for adding, viewing, editing, and deleting users, designed from the start to be easy to test.",
    solution: [
      "Built the server with Node.js and Express, server-rendered pages, and a MySQL database.",
      "Separated routes, database operations, and connection handling, so each part can be tested in isolation.",
      "Used parameterised SQL queries to protect against SQL injection.",
      "Covered database operations and routes with Jest and Supertest, and the create, edit, and delete journey with Playwright.",
      "Set up a Jenkins pipeline that runs the Jest tests in Docker Compose.",
    ],
    learnings: [
      "How dependency injection makes backend code easier to test.",
      "When to use mocked unit tests and when a full end-to-end test is worth it.",
    ],
  },
  {
    title: "Product Management API",
    category: "Backend development & API testing",
    year: "2025",
    kind: "products",
    sourceUrl: "https://github.com/sanjanamathi18/product_management",
    tags: [
      "JavaScript",
      "REST APIs",
      "Node.js",
      "Express",
      "MySQL",
      "Jest",
      "Supertest",
      "Postman",
    ],
    description:
      "A REST API for managing products, built with Node.js, Express, and MySQL, with automated API tests.",
    objective:
      "Build a REST API for creating, finding, updating, and deleting products, with automated tests to check that every endpoint responds correctly.",
    solution: [
      "Designed REST endpoints with Express, including a search by product name.",
      "Stored the products in MySQL, using parameterised queries to protect against SQL injection.",
      "Separated routes, database operations, and connection handling, so the API can be tested without a real database.",
      "Tested every endpoint with Jest and Supertest, including requests for products that don’t exist.",
      "Created a Postman collection with automated checks that can also run from the command line with Newman.",
    ],
    learnings: [
      "How to design clear endpoints and return the right HTTP status codes.",
      "How mocked tests and Postman requests to a running API complement each other.",
    ],
  },
  {
    title: "Organisation DB",
    category: "Database design",
    year: "2026",
    kind: "database",
    sourceUrl: "",
    tags: ["MySQL", "DataGrip"],
    description:
      "Relational data modelling with a focus on integrity, clear relationships, and efficient queries.",
    objective:
      "Model an organisation’s data in a relational database that stays accurate, avoids duplication, and is easy to query.",
    solution: [
      "Identified the main entities and defined the relationships between them.",
      "Structured the tables to maintain data integrity and reduce redundancy.",
      "Wrote structured SQL queries in DataGrip to retrieve data efficiently.",
    ],
    learnings: [
      "How early design decisions affect every query written later.",
      "How keys and relationships keep data consistent.",
    ],
  },
  {
    title: "Weather Now",
    category: "Frontend development",
    year: "2026",
    kind: "weather",
    sourceUrl: "https://github.com/sanjanamathi18/weather-now",
    tags: ["JavaScript", "HTML", "CSS", "Chart.js", "Web Storage", "REST APIs", "Insomnia"],
    description:
      "A dynamic weather application with current conditions, 7-day forecasts, city management, and interactive charts.",
    objective:
      "Turn live weather data into a clear interface where users can check current conditions and plan the week ahead.",
    solution: [
      "Combined two Open-Meteo APIs: one turns a city name into coordinates, the other returns its weather.",
      "Displayed current conditions, a 7-day forecast, and interactive hourly charts with Chart.js.",
      "Built a page to view, search, add, edit, and delete cities through a REST API.",
      "Handled failed requests and unknown cities with clear messages, and used Web Storage to remember the last city and the light or dark theme.",
      "Explored and tested API requests with Insomnia.",
    ],
    learnings: [
      "How to chain asynchronous API requests and handle errors.",
      "How to present a lot of data without overwhelming the user.",
    ],
  },
  {
    title: "Browser Games",
    category: "Interactive development",
    year: "2026",
    kind: "games",
    sourceUrl: "https://github.com/sanjanamathi18/browser-games",
    tags: ["JavaScript", "HTML", "CSS", "SCSS", "DOM", "Canvas"],
    description:
      "Tic-tac-toe and rock-paper-scissors against the computer, with a simple interface and light and dark themes.",
    objective:
      "Build two classic games to play against the computer, running entirely in the browser.",
    solution: [
      "Implemented the rules of both games and random computer moves in vanilla JavaScript.",
      "Added win and draw detection to tic-tac-toe, and a final scoreboard to rock-paper-scissors.",
      "Updated the page through the DOM after every move, with a Canvas animation when the player wins.",
      "Saved the player’s name and light or dark theme in the browser.",
    ],
    learnings: [
      "How to keep game logic and the interface in sync.",
      "Why edge cases, such as a draw, need to be planned for early.",
    ],
  },
  {
    title: "Node Calculator",
    category: "Test automation & CI/CD",
    year: "2025",
    kind: "calculator",
    sourceUrl: "https://github.com/sanjanamathi18/node_calculator",
    tags: ["JavaScript", "Node.js", "Jest", "Supertest", "GitHub Actions", "Jenkins"],
    description:
      "Automated tests and CI pipelines that I added to a Node.js and Express calculator built by my teacher.",
    objective:
      "Add automated tests and continuous integration to an existing calculator, so that changes can be checked automatically.",
    solution: [
      "Built on my teacher’s calculator app, which provided the interface, server, and calculations.",
      "Wrote unit tests with Jest for the percentage, exponent, and greatest common divisor functions, including zero and negative values.",
      "Added integration tests for the calculation module and, with Supertest, the calculator API.",
      "Set up GitHub Actions and Jenkins pipelines to run the tests, and documented the project in a README.",
    ],
    learnings: [
      "How to read and test code written by someone else.",
      "How a CI pipeline gives fast feedback on every change.",
    ],
  },
  {
    title: "Student Management App",
    category: "Fullstack & unit testing",
    year: "2024–25 · 3 months",
    kind: "students",
    sourceUrl: "https://github.com/sanjanamathi18/student_management_web",
    tags: ["Python", "HTML", "Flask", "SQLite", "unittest", "GitHub Actions"],
    description:
      "A fullstack web application for managing student data, built with Flask and SQLite, with automated tests.",
    objective:
      "Make it simple to add, view, update, and delete student records through a web interface.",
    solution: [
      "Started with a Python console version, then built a web version with Flask and HTML templates.",
      "Stored the student records in an SQLite database.",
      "Tested the database operations, web pages, and forms with unittest.",
      "Set up GitHub Actions to run the tests on every push and pull request to the main branch.",
    ],
    learnings: [
      "How to turn a console program into a web application.",
      "How unit tests make it safer to change existing code.",
    ],
  },
  {
    title: "Bakery Digitalisation",
    category: "Requirements, prototyping & testing",
    year: "2025 · 4 months",
    kind: "bakery",
    sourceUrl: "",
    tags: [
      "Requirements",
      "User stories",
      "Use case diagrams",
      "Requirements prioritisation",
      "Prototyping",
      "Exploratory testing",
      "Test ideas",
      "Test plan",
      "Test report",
      "Bug report",
    ],
    description:
      "Business needs translated into structured requirements, acceptance criteria, and a prototype to explore usability.",
    objective:
      "Understand what a bakery needs from a digital solution, and test the idea with a prototype before development.",
    solution: [
      "Translated business needs into user stories, use case diagrams, and structured requirements with acceptance criteria.",
      "Prioritised the requirements and designed a prototype to validate the solution.",
      "Uncovered usability risks through exploratory testing.",
      "Documented the work in a test plan, a test report, and a bug report.",
    ],
    learnings: [
      "How clear acceptance criteria give everyone the same definition of done.",
      "How testing a prototype reveals problems before any code is written.",
    ],
  },
  {
    title: "Zalando Website Testing",
    category: "Functional & exploratory testing",
    year: "2024 · 3 months",
    kind: "testing",
    sourceUrl: "",
    tags: ["Functional testing", "Exploratory testing", "Test plan", "Test report", "Bug report"],
    description:
      "Testing core e-commerce journeys, with clear bug reports and prioritised user-experience improvements.",
    objective:
      "Assess the quality of core shopping journeys on a large e-commerce site from a customer’s point of view.",
    solution: [
      "Created a test plan covering the core user journeys.",
      "Combined functional testing with exploratory testing.",
      "Delivered clear bug reports and a test report.",
      "Prioritised improvements to the user experience.",
    ],
    learnings: [
      "How structured and exploratory testing find different kinds of problems.",
      "How to write bug reports that others can understand and act on.",
    ],
  },
  {
    title: "Robust Dynamic Imaging",
    category: "Bachelor’s thesis · HDR imaging",
    year: "2016 · 3 months",
    kind: "imaging",
    sourceUrl: "",
    tags: ["HDR imaging", "Low-rank minimisation", "SLIC segmentation"],
    description:
      "An HDR image-enhancement method designed to merge exposures and remove motion artefacts.",
    objective:
      "Combine several exposures of the same scene into one high dynamic range (HDR) image without artefacts from moving objects.",
    solution: [
      "Developed a robust HDR method for the bachelor’s thesis.",
      "Used SLIC segmentation to divide the images into meaningful regions.",
      "Applied low-rank minimisation to merge the exposures and remove motion.",
    ],
    learnings: [
      "How to turn a mathematical method into a working solution.",
      "How to plan, carry out, and document a longer research project.",
    ],
  },
] as const;

export const skillGroups = [
  {
    title: "Frontend",
    skills: ["JavaScript", "HTML", "CSS", "React", "Responsive UI", "REST APIs"],
  },
  {
    title: "Backend & data",
    skills: ["Python", "Node.js", "Express", "FastAPI", "Flask", "MySQL", "SQLite"],
  },
  {
    title: "Quality & testing",
    skills: ["Playwright (JS & TS)", "Pytest", "unittest", "Postman", "API testing", "UI testing"],
  },
  {
    title: "Tools & workflow",
    skills: ["Git", "GitHub Actions", "Docker", "Jenkins", "CI/CD", "DataGrip", "AI coding tools"],
  },
] as const;
