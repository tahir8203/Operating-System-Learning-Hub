import { NavLink, Navigate, Route, Routes } from 'react-router-dom';
import './App.css';

import Deadlock from './components/Deadlock';
import FrameAllocation from './components/FrameAllocation';
import MemoryManagement from './components/MemoryManagement';
import McqsBank from './components/McqsBank';
import Paging from './components/Paging';
import Segmentation from './components/Segmentation';
import VirtualMemory from './components/VirtualMemory';

const topics = [
  { path: '/deadlock', label: 'Deadlock', element: <Deadlock /> },
  { path: '/memory-management', label: 'Memory Management', element: <MemoryManagement /> },
  { path: '/paging', label: 'Paging', element: <Paging /> },
  { path: '/segmentation', label: 'Segmentation', element: <Segmentation /> },
  { path: '/virtual-memory', label: 'Virtual Memory', element: <VirtualMemory /> },
  { path: '/frame-allocation', label: 'Frame Allocation', element: <FrameAllocation /> },
  { path: '/mcqs-bank', label: 'Mcqs Bank', element: <McqsBank /> },
];

function Home() {
  return (
    <section className="home">
      <div className="home-hero">
        <p className="home-chip">Interactive Study Hub</p>
        <h1>Welcome to OS Concepts</h1>
        <p>
          This app brings core Operating System topics into one place with structured explanations, step-by-step
          examples, and topic-wise visual content for quick revision.
        </p>
      </div>

      <div className="home-grid">
        <article className="home-card">
          <h2>What You Can Learn</h2>
          <ul>
            <li>Deadlock concepts, conditions, prevention, and safe-state thinking.</li>
            <li>Memory management methods including paging and segmentation.</li>
            <li>Virtual memory, demand paging, and replacement strategies.</li>
            <li>Frame allocation techniques, NUMA basics, and thrashing behavior.</li>
          </ul>
        </article>

        <article className="home-card">
          <h2>Navigate by Topic</h2>
          <p>Use the top navigation bar or jump directly from here:</p>
          <div className="home-links" aria-label="Topic quick links">
            {topics.map((topic) => (
              <NavLink key={topic.path} to={topic.path} className="home-link-pill">
                {topic.label}
              </NavLink>
            ))}
          </div>
        </article>
      </div>
    </section>
  );
}

function App() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <h1>OS Concepts</h1>
      </header>

      <nav className="site-nav" aria-label="Main navigation">
        <ul>
          <li>
            <NavLink to="/" end>
              Home
            </NavLink>
          </li>
          {topics.map((topic) => (
            <li key={topic.path}>
              <NavLink to={topic.path}>{topic.label}</NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <main className="site-content">
        <Routes>
          <Route path="/" element={<Home />} />
          {topics.map((topic) => (
            <Route key={topic.path} path={topic.path} element={topic.element} />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
