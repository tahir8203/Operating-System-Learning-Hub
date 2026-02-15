import './Paging.css';
import image1 from '../assets/paging/image1.png';
import image2 from '../assets/paging/image2.png';
import image3 from '../assets/paging/image3.png';
import image4 from '../assets/paging/image4.png';
import image5 from '../assets/paging/image5.png';

function Paging() {
  return (
    <article className="paging-page">
      <header className="paging-hero">
        <p className="paging-chip">Chapter 7 - Memory Management</p>
        <h1>Paging</h1>
        <p>
          Paging divides logical and physical memory into fixed-size units so processes can be loaded into any free
          frames without requiring contiguous allocation.
        </p>
      </header>

      <section className="paging-card">
        <h2>Paging Concept</h2>
        <ul>
          <li>Fixed and variable partitions create internal and external fragmentation problems.</li>
          <li>Physical memory is divided into equal fixed-size blocks called frames (page frames).</li>
          <li>Logical memory is divided into same-size blocks called pages.</li>
          <li>Process pages are loaded from backing store into any available frames.</li>
          <li>Small processes need fewer frames; larger processes need more, and frames need not be contiguous.</li>
          <li>Paging removes external fragmentation but may still leave some internal fragmentation.</li>
          <li>Paging is hardware-supported and frame/page sizes are hardware-determined.</li>
        </ul>
        <figure className="paging-figure">
          <img src={image1} alt="Paging concept visual showing frames and pages" />
          <figcaption>Paging overview visual from slides</figcaption>
        </figure>
      </section>

      <section className="paging-card">
        <h2>Page Table</h2>
        <ul>
          <li>OS maintains a page table for each process.</li>
          <li>Page table stores frame location for each page of that process.</li>
          <li>If a process has n pages, n frames must be available in memory.</li>
          <li>Page table is updated when a process enters or leaves memory.</li>
          <li>OS also keeps a frame list of free frames available for paging.</li>
        </ul>
        <h3>Role During Normal Memory Access</h3>
        <ul>
          <li>CPU extracts the page number and checks corresponding page-table entry.</li>
          <li>If entry is valid, frame number is returned and access continues.</li>
          <li>Typical entry fields include frame number, valid/invalid bit, protection bits, dirty bit, and reference bit.</li>
        </ul>
        <h3>Role During Page Fault</h3>
        <ul>
          <li>If valid bit is 0, required page is not in physical memory and a page fault trap occurs.</li>
          <li>OS locates page on disk, finds a free frame (or selects victim), loads page, updates page table, and restarts instruction.</li>
          <li>Frequent faults cause heavy disk I/O and can lead to severe slowdown or thrashing.</li>
        </ul>
        <figure className="paging-figure">
          <img src={image2} alt="Page table structure and mapping illustration" />
          <figcaption>Per-process page table and free-frame tracking</figcaption>
        </figure>
      </section>

      <section className="paging-card">
        <h2>Mapping of Pages into Frames</h2>
        <p>CPU translates logical addresses into physical addresses.</p>
        <ul>
          <li>Logical address has two parts: page number (p) and offset (d).</li>
          <li>Offset gives location within the page.</li>
          <li>Page number indexes the page table to locate corresponding frame.</li>
          <li>Page table entry provides base frame information in physical memory.</li>
        </ul>
        <p className="paging-formula">Physical address = (frame number x page size) + offset</p>
        <p>
          Important: the offset remains unchanged during translation. Only the page number is replaced by the mapped
          frame number.
        </p>
        <h3>Step-by-Step Address Translation</h3>
        <ol>
          <li>CPU generates logical address (p, d).</li>
          <li>Use p as index into page table.</li>
          <li>Read mapped frame number f.</li>
          <li>Form physical address using f and the same offset d.</li>
        </ol>
        <h3>Numerical Example</h3>
        <ul>
          <li>Page size = 1024 bytes, logical address = 2050.</li>
          <li>2050 / 1024 gives page 2 with offset 2.</li>
          <li>If page table maps page 2 to frame 7:</li>
        </ul>
        <p className="paging-formula">Physical address = (7 x 1024) + 2 = 7170</p>
        <figure className="paging-figure">
          <img src={image3} alt="Logical to physical address mapping formula" />
          <figcaption>Address translation formula</figcaption>
        </figure>
      </section>

      <section className="paging-card paging-card-highlight">
        <h2>Worked Example</h2>
        <p className="paging-formula">Physical address = (frame number x page size) + offset</p>
        <p>Logical address 0 of page 0 maps as:</p>
        <p className="paging-formula">(2 x 4) + 0 = 8</p>
        <div className="paging-figure-grid">
          <figure className="paging-figure">
            <img src={image4} alt="Worked example for page to frame mapping diagram" />
            <figcaption>Example mapping view 1</figcaption>
          </figure>
          <figure className="paging-figure">
            <img src={image5} alt="Worked example of logical address mapping to physical address" />
            <figcaption>Example mapping view 2</figcaption>
          </figure>
        </div>
      </section>

      <section className="paging-card">
        <h2>Paging Removes External Fragmentation But Not Internal Fragmentation</h2>
        <h3>External Fragmentation</h3>
        <ul>
          <li>External fragmentation means free memory exists but not as one contiguous block.</li>
          <li>Paging allocates fixed-size frames and pages can be placed in any free frame.</li>
          <li>Frames do not need to be contiguous, so compaction is not required.</li>
          <li>Example: pages can map to scattered free frames (frame 1, frame 5, frame 9).</li>
        </ul>
        <h3>Internal Fragmentation</h3>
        <ul>
          <li>Internal fragmentation occurs when allocated fixed-size space is larger than required data.</li>
          <li>The last page of a process may be partially filled.</li>
          <li>Example: page size 4 KB, process size 10 KB.</li>
          <li>Required pages = 3, allocated = 12 KB, used = 10 KB, wasted = 2 KB.</li>
        </ul>
        <p className="paging-formula">Paging: no external fragmentation, but internal fragmentation can still exist.</p>
      </section>

    </article>
  );
}

export default Paging;
