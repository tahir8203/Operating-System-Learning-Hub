import './VirtualMemory.css';
import image1 from '../assets/virtual-memory/image1.png';
import image2 from '../assets/virtual-memory/image2.png';
import image3 from '../assets/virtual-memory/image3.png';
import image4 from '../assets/virtual-memory/image4.png';

function VirtualMemory() {
  return (
    <article className="vm-page">
      <header className="vm-hero">
        <p className="vm-chip">Chapter 8 - Operating Systems</p>
        <h1>Virtual Memory</h1>
        <p>
          Virtual memory allows processes to run even when they are not fully loaded in physical memory by keeping only
          needed pages in RAM and the rest on backing store.
        </p>
      </header>

      <section className="vm-card">
        <h2>Contents</h2>
        <ul>
          <li>Virtual Memory</li>
          <li>Demand Paging</li>
          <li>Page Replacement Algorithms</li>
          <li>Allocation of Frames (next tab) </li>
          <li>Thrashing (next tab)</li>
          
        </ul>
      </section>

      <section className="vm-card">
        <h2>Virtual Memory</h2>
        <ul>
          <li>Technique that allows execution of processes not completely in main memory.</li>
          <li>Supports processes larger than physical memory capacity.</li>
          <li>OS keeps only necessary parts in main memory and rest on backing store.</li>
          <li>A process is divided using paging and only required pages are loaded initially.</li>
          <li>When control moves to a missing page, OS loads it from backing store.</li>
          <li>Logical addresses are translated to physical addresses during page swapping.</li>
          <li>Logical address space is independent of physical memory space.</li>
        </ul>
      </section>

      <section className="vm-card">
        <h2>Demand Paging</h2>
        <h3>Page Fault</h3>
        <ul>
          <li>If a referenced page is on backing store, an interrupt occurs (page fault).</li>
          <li>OS swaps out an unneeded page and swaps in the required page to resume execution.</li>
          <li>Making room for demanded page is page replacement.</li>
        </ul>
        <div className="vm-figure-grid">
          <figure className="vm-figure">
            <img src={image1} alt="Page fault and demand paging concept visual 1" />
            <figcaption>Demand paging and page fault flow</figcaption>
          </figure>
          <figure className="vm-figure">
            <img src={image2} alt="Page fault and replacement concept visual 2" />
            <figcaption>Page fault handling example</figcaption>
          </figure>
        </div>
      </section>

      <section className="vm-card">
        <h2>Demand Paging: Core Mechanisms</h2>
        <h3>Pager vs Swapper</h3>
        <ul>
          <li>Pager swaps pages in and out.</li>
          <li>Swapper swaps entire processes in and out.</li>
        </ul>
        <h3>Valid / Invalid Bit</h3>
        <ul>
          <li>Valid bit: page is legal and currently in memory.</li>
          <li>Invalid bit: page is not valid/not in memory, causing page fault when referenced.</li>
          <li>Swap-in marks page valid; swap-out marks page invalid.</li>
        </ul>
        <figure className="vm-figure">
          <img src={image3} alt="Valid and invalid bit representation in paging" />
          <figcaption>Valid/invalid state model</figcaption>
        </figure>

        <h3>Page Fault Trap, Page Size, and Page Locking</h3>
        <ul>
          <li>Small page sizes reduce internal fragmentation.</li>
          <li>Typical page sizes are powers of 2, often 512 bytes to 16 KB.</li>
          <li>Larger page sizes reduce page table size.</li>
          <li>Some pages must be locked in memory and cannot be swapped out.</li>
          <li>For example, swapping scheduler code should remain resident.</li>
          <li>Locking is controlled by a lock bit in page-table entry.</li>
        </ul>
        <figure className="vm-figure">
          <img src={image4} alt="Page size and page locking concept visual" />
          <figcaption>Page size and locking considerations</figcaption>
        </figure>
      </section>

      <section className="vm-card">
        <h2>Page Replacement and Modify (Dirty) Bit</h2>
        <ul>
          <li>Page replacement frees a frame in memory when needed.</li>
          <li>Each page-table entry has a modify (dirty) bit.</li>
          <li>When page is first loaded, dirty bit is clear.</li>
          <li>If dirty bit is set, page has been modified.</li>
          <li>If dirty bit is not set, page has not changed since load.</li>
          <li>Modified pages must be written back to disk before removal.</li>
          <li>Unmodified pages can be removed without disk rewrite, reducing fault overhead.</li>
        </ul>
      </section>

      <section className="vm-card vm-card-highlight">
        <h2>Page Replacement Algorithms</h2>
        <p>
          These algorithms decide which page to remove when RAM is full. Assume 3 frames and page reference strings
          from the slide examples.
        </p>

        <h3>1. FIFO (First In First Out)</h3>
        <ul>
          <li>Removes the page that entered memory first.</li>
          <li>Example (1,2,3,4 with 3 frames): remove oldest page 1, result 4,2,3.</li>
        </ul>

        <h3>2. LRU (Least Recently Used)</h3>
        <ul>
          <li>Removes page that has not been used for the longest time.</li>
          <li>Example (1,2,3,1,4 with 3 frames): remove least recently used page 2, result 1,4,3.</li>
        </ul>

        <h3>3. LFU (Least Frequently Used)</h3>
        <ul>
          <li>Removes page with the smallest usage count.</li>
          <li>Example (1,2,3,1,1,4 with 3 frames): remove one of least-frequent pages (typically oldest), remove 2.</li>
        </ul>

        <h3>Quick Comparison</h3>
        <div className="vm-table-wrap">
          <table className="vm-table">
            <thead>
              <tr>
                <th>Algorithm</th>
                <th>Removes What?</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>FIFO</td>
                <td>Oldest page</td>
              </tr>
              <tr>
                <td>LRU</td>
                <td>Page not used recently</td>
              </tr>
              <tr>
                <td>LFU</td>
                <td>Page used least times</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </article>
  );
}

export default VirtualMemory;
