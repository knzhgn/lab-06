export interface Course {
  id: number;
  title: string;
  instructor: string;
  description: string;
}

export const courses: Course[] = [
  { id: 1, title: "React Router basics", instructor: "Dr. Smith", description: "Learn SPA navigation." },
  { id: 2, title: "TypeScript v6", instructor: "Prof. Jones", description: "Static typing mastery." },
  { id: 3, title: "Hooks & Context", instructor: "Alice Wang", description: "Advanced state management." },
  { id: 4, title: "Vite & Performance", instructor: "Bob Ross", description: "Build tools optimization." }
];