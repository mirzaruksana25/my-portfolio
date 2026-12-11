export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  category: string;
  technologies: string[];
  features: string[];
  challenges: {
    challenge: string;
    solution: string;
  }[];
  learnings: string[];
  liveUrl?: string;
  githubUrl: string;
  backendGithubUrl?: string;
  image?: string;
  status: string;
}

export const projects: Project[] = [
  {
    slug: "dev-stack",
    title: "Dev Stack",
    subtitle: "Personalized Technology Stack Builder",
    description:
      "Dev Stack is an interactive web application that allows users to explore development technologies and create a personalized technology stack. It provides a simple way to select, organize, and manage technologies through a clean and responsive interface.",

    category: "Frontend Web Application",

    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "React Toastify",
      "Vite",
    ],

    features: [
      "Explore a collection of development technologies.",
      "Add selected technologies to a personal stack.",
      "Remove individual technologies from the stack.",
      "Clear all selected technologies at once.",
      "Receive instant feedback through toast notifications.",
      "Navigate a responsive interface across different devices.",
    ],

    challenges: [
      {
        challenge: "Managing technology selections dynamically.",
        solution:
          "Used React state to handle technology selection, addition, and removal.",
      },
      {
        challenge: "Keeping the interface updated with user interactions.",
        solution:
          "Connected application state with UI components to reflect changes immediately.",
      },
      {
        challenge: "Providing clear feedback for user actions.",
        solution:
          "Integrated React Toastify to display notifications after relevant interactions.",
      },
    ],

    learnings: [
      "Managing application state with React.",
      "Building reusable and maintainable components.",
      "Applying TypeScript in frontend development.",
      "Creating responsive layouts with Tailwind CSS.",
      "Handling user interactions and notifications.",
    ],

    liveUrl: "https://mirza-dev-stack.netlify.app",
    githubUrl: "https://github.com/mirzaruksana25/B14-A05-DevStack.git",
    image: "/assets/projects/Dev-Stack%20(2).png",

    status: "Completed",
  },

  {
    slug: "fitlog",
    title: "FitLog",
    subtitle: "Workout Library & Daily Planner",
    description:
      "FitLog is a workout planning application that combines exercise discovery with daily workout management. Users can explore exercises, build personalized workout plans, save favorites, and keep track of their daily activities through an interactive interface.",

    category: "Frontend Web Application",

    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "React Toastify",
      "REST API",
      "Local Storage",
    ],

    features: [
      "Browse exercises based on different muscle groups.",
      "View exercise details and their requirements.",
      "Add up to five exercises to a daily workout plan.",
      "Save favorite exercises for later.",
      "Mark planned exercises as completed or remove them.",
      "View workout duration and estimated calorie information.",
    ],

    challenges: [
      {
        challenge: "Managing daily workout plans and saved exercises.",
        solution:
          "Used React state to organize workout selections and favorite exercises.",
      },
      {
        challenge: "Preserving user selections between visits.",
        solution:
          "Implemented Local Storage to retain selected workout information on the client side.",
      },
      {
        challenge: "Organizing individual exercise information.",
        solution:
          "Used dynamic Next.js routes to display dedicated exercise detail pages.",
      },
    ],

    learnings: [
      "Building applications with Next.js and React.",
      "Fetching and working with REST API data.",
      "Managing interactive application state.",
      "Using Local Storage for client-side data persistence.",
      "Creating responsive and reusable UI components.",
    ],

    liveUrl: "https://fit-log-un14.vercel.app/",
    githubUrl: "https://github.com/mirzaruksana25/Fit-Log.git",
    image: "/assets/projects/Fit-Log.jpeg",

    status: "Completed",
  },

  {
    slug: "bazardor",
    title: "BazarDor (বাজার দর)",
    subtitle: "Everyday Market Price Information Platform",
    description:
      "BazarDor is a full-stack web application designed to make everyday market price information easier to access. Users can browse essential products by category, explore available prices, and compare product information through an organized and responsive platform.",

    category: "Full Stack Web Application",

    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Better Auth",
      "MongoDB",
      "REST API",
    ],

    features: [
      "Browse essential products across different categories.",
      "Explore available market prices for everyday products.",
      "Compare price information to understand market changes.",
      "Create an account and sign in using supported authentication options.",
      "Use the application on mobile, tablet, and desktop screens.",
    ],

    challenges: [
      {
        challenge: "Displaying product and price information dynamically.",
        solution:
          "Connected frontend components with REST API data to display product information.",
      },
      {
        challenge: "Handling user authentication.",
        solution:
          "Integrated Better Auth to support account creation and sign-in functionality.",
      },
      {
        challenge: "Maintaining a consistent experience across screen sizes.",
        solution:
          "Used responsive Tailwind CSS layouts to support different devices.",
      },
    ],

    learnings: [
      "Developing a full-stack application with Next.js and React.",
      "Connecting frontend components with REST APIs.",
      "Implementing authentication with Better Auth.",
      "Working with MongoDB for application data.",
      "Building responsive and user-friendly interfaces.",
    ],

    liveUrl: "https://assignment-7-one-rho.vercel.app/",
    githubUrl: "https://github.com/mirzaruksana25/Assignement-7.git",
    image: "/assets/projects/Bazar-Dor.jpeg",

    status: "Completed",
  },

  {
    slug: "multithreaded-backend-server",
    title: "Multithreaded Backend Server",
    subtitle: "Java | Multithreading | Operating Systems",
    description:
      "Multithreaded Backend Server is a Java-based systems programming project focused on concurrent client request handling. It demonstrates core Operating Systems concepts through socket programming, thread pool management, synchronization, and server activity monitoring.",

    category: "Java & Systems Programming",

    technologies: [
      "Java",
      "Multithreading",
      "Java Socket Programming",
      "ThreadPoolExecutor",
      "Concurrency",
      "Synchronization",
      "Atomic Variables",
      "Concurrent Collections",
      "HTTP",
      "CPU Scheduling",
    ],

    features: [
      "Handle multiple client connections concurrently.",
      "Manage worker threads using a configurable thread pool.",
      "Monitor active clients and processed requests.",
      "Display worker thread states and server activity.",
      "Demonstrate scheduling concepts such as Round Robin.",
      "Use thread-safe request counters to manage client requests.",
      "Maintain timestamped server activity and error logs.",
      "Run client load simulations for testing.",
    ],

    challenges: [
      {
        challenge: "Handling multiple client connections concurrently.",
        solution:
          "Used Java multithreading and ThreadPoolExecutor to organize worker thread execution.",
      },
      {
        challenge: "Managing shared data during concurrent operations.",
        solution:
          "Applied synchronization, atomic variables, and concurrent collections for thread-safe operations.",
      },
      {
        challenge: "Observing and understanding worker thread activities.",
        solution:
          "Included monitoring features and activity logs to track server operations.",
      },
    ],

    learnings: [
      "Understanding multithreading and concurrent execution in Java.",
      "Working with Java socket programming.",
      "Managing thread pools and worker threads.",
      "Applying synchronization and thread-safe operations.",
      "Understanding CPU scheduling and context switching.",
      "Monitoring server activity and request processing.",
    ],

    githubUrl: "https://github.com/Nujhath-Tabassum/OS-Project.git",

    status: "Completed",
  },

  {
    slug: "smart-campus",
    title: "Smart Campus System",
    subtitle: "Campus Complaint & Management Platform",
    description:
      "Smart Campus System is a full-stack campus management platform that brings complaint reporting and management into one organized system. It provides students with a way to submit and track complaints, while staff and administrators can review, assign, and manage complaint-related activities through role-based dashboards.",

    category: "Full Stack Web Application",

    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT",
      "Google Authentication",
    ],

    features: [
      "Provide a homepage with information about the platform.",
      "Allow students to create an account and access the system.",
      "Enable students to submit campus complaints.",
      "Allow students to view and track their submitted complaints.",
      "Provide dashboards for managing student and staff activities.",
      "Allow staff to view assigned complaints and update their progress.",
      "Support complaint review and assignment through administration.",
    ],

    challenges: [
      {
        challenge: "Connecting the frontend application with backend services.",
        solution:
          "Connected the Next.js frontend structure with the Express.js backend APIs.",
      },
      {
        challenge: "Organizing different dashboard experiences.",
        solution:
          "Structured separate dashboard interfaces for the relevant user roles.",
      },
      {
        challenge: "Managing complaint information and updates.",
        solution:
          "Used backend APIs and MongoDB to handle application data.",
      },
    ],

    learnings: [
      "Developing a full-stack application using Next.js and Express.js.",
      "Understanding frontend and backend communication.",
      "Building role-based dashboard interfaces.",
      "Working with MongoDB and API-driven application data.",
      "Understanding authentication and protected application features.",
    ],

    githubUrl: "https://github.com/Nujhath-Tabassum/smartcampus.git",
    backendGithubUrl:
      "https://github.com/Nujhath-Tabassum/smartcampus-server.git",
    image: "/assets/projects/Smart Campus System.jpeg",

    status: "Completed",
  },
];