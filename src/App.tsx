// src/App.tsx
import { APITester } from "./APITester";
import "./index.css";

import { Route, Switch } from "wouter";
import BlogList from "./components/BlogList";
import BlogPost, { Post } from "./components/BlogPost";
// import "./App.css";

// Mock blog data
const blogPosts: Post[] = [
  {
    id: 1,
    slug: "getting-started-with-bun",
    title: "Getting Started with Bun",
    excerpt:
      "Exploring the new JavaScript runtime that's changing how we build applications.",
    date: "December 15, 2025",
    content: `
      <p>Bun is revolutionizing JavaScript development with its incredible speed and built-in tooling. Unlike traditional setups that require multiple tools, Bun provides everything you need in one package.</p>
      <p>The development experience is remarkably smooth, with near-instant startup times and excellent TypeScript support out of the box.</p>
      <p>Whether you're building React applications, APIs, or full-stack projects, Bun's unified approach simplifies the entire development workflow.</p>
    `,
  },
  {
    id: 2,
    slug: "react-performance-tips",
    title: "React Performance Optimization Tips",
    excerpt:
      "Learn practical techniques to make your React applications faster and more efficient.",
    date: "December 10, 2025",
    content: `
      <p>Performance optimization in React doesn't have to be complicated. Start with these fundamentals:</p>
      <ul>
        <li>Use React.memo for expensive components</li>
        <li>Implement proper key props in lists</li>
        <li>Lazy load components with React.lazy</li>
        <li>Optimize re-renders with useMemo and useCallback</li>
      </ul>
      <p>Remember, premature optimization is the root of all evil. Measure first, then optimize based on actual performance bottlenecks.</p>
    `,
  },
  {
    id: 3,
    slug: "tailwind-design-patterns",
    title: "TailwindCSS Design Patterns",
    excerpt:
      "Common design patterns and best practices when working with TailwindCSS.",
    date: "December 5, 2025",
    content: `
      <p>TailwindCSS encourages a utility-first approach that can feel overwhelming at first. Here are some patterns that help:</p>
      <p>Create component classes for repeated patterns, use @apply directive sparingly, and leverage Tailwind's design tokens for consistency.</p>
      <p>The key is finding the right balance between utility classes and component abstractions for your team and project.</p>
    `,
  },
];

export function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Switch>
        <Route path="/" component={() => <BlogList posts={blogPosts} />} />
        <Route path="/post/:slug">
          {(params) => {
            const post = blogPosts.find((p) => p.slug === params.slug);
            return <BlogPost post={post} />;
          }}
        </Route>
      </Switch>
    </div>
  );
}

export default App;
