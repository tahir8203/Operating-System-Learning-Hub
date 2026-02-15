import './Segmentation.css';
import image16 from '../assets/segmentation/image16.png';
import image17 from '../assets/segmentation/image17.png';
import image18 from '../assets/segmentation/image18.png';
import image19 from '../assets/segmentation/image19.png';
import image20 from '../assets/segmentation/image20.png';

const segmentExamples = [
  { number: '0', name: 'Code', size: '2 KB' },
  { number: '1', name: 'Global variables', size: '100 B' },
  { number: '2', name: 'Heap', size: '1 KB' },
  { number: '3', name: 'Stack', size: '500 B' },
];

const segmentOnlyMapping = [
  { number: '0', name: 'Code' },
  { number: '1', name: 'Global Data' },
  { number: '2', name: 'Heap' },
  { number: '3', name: 'Stack' },
];

const segmentPagingSizes = [
  { segment: 'Code (Seg 0)', size: '3 KB', pages: 'Pages 0, 1, 2' },
  { segment: 'Data (Seg 1)', size: '1 KB', pages: 'Page 0' },
  { segment: 'Heap (Seg 2)', size: '2 KB', pages: 'Pages 0, 1' },
  { segment: 'Stack (Seg 3)', size: '1 KB', pages: 'Page 0' },
];

const segmentTableWithPaging = [
  { segment: '0', size: '3 KB', protection: 'RX', pageTable: 'PT0' },
  { segment: '1', size: '1 KB', protection: 'RW', pageTable: 'PT1' },
  { segment: '2', size: '2 KB', protection: 'RW', pageTable: 'PT2' },
  { segment: '3', size: '1 KB', protection: 'RW', pageTable: 'PT3' },
];

const samplePageTable = [
  { page: '0', frame: 'Frame 5' },
  { page: '1', frame: 'Frame 12' },
  { page: '2', frame: 'Frame 8' },
];

function Segmentation() {
  return (
    <article className="seg-page">
      <header className="seg-hero">
        <p className="seg-chip">Chapter 7 - Memory Management</p>
        <h1>Segmentation</h1>
        <p>
          Segmentation divides a program into logical units such as code, data, heap, and stack so memory management
          follows program structure instead of fixed-size blocks.
        </p>
      </header>

      <section className="seg-card">
        <h2>What Is Segmentation (from DOCX + PPT)</h2>
        <ul>
          <li>A user program is split into logical parts called segments.</li>
          <li>Each segment has a segment number (and conceptual name).</li>
          <li>Elements inside a segment are addressed by offset from segment start.</li>
          <li>Pages are fixed-size; segments are variable-size.</li>
          <li>Compiler/program structure drives segmentation boundaries.</li>
        </ul>
        <h3>Typical Segments</h3>
        <ul>
          <li>Program code</li>
          <li>Global variables</li>
          <li>Heap</li>
          <li>Stack</li>
        </ul>
        <h3>Programmer View vs Hardware View</h3>
        <ul>
          <li>Segmentation follows logical program structure.</li>
          <li>Paging follows fixed-size hardware blocks.</li>
        </ul>
      </section>

      <section className="seg-card">
        <h2>Logical Address Format in Segmentation</h2>
        <p>A segmented logical address has two fields:</p>
        <p className="seg-formula">&lt; Segment Number, Offset &gt;</p>
        <ul>
          <li>Segment number identifies which segment to access.</li>
          <li>Offset identifies how far inside that segment to access.</li>
        </ul>
        <p className="seg-formula">Example: &lt;1, 40&gt;</p>
        <ul>
          <li>Segment 1 -&gt; Global variables</li>
          <li>Offset 40 -&gt; 40 bytes from segment start</li>
          <li>OS checks `offset &lt; segment size` before translation</li>
        </ul>
      </section>

      <section className="seg-card">
        <h2>Concrete Program-Oriented Example (DOCX)</h2>
        <p>
          A compiler can map a C program into logical segments, for example code, globals, heap, and stack. This keeps
          addresses meaningful and closer to program design.
        </p>
        <div className="seg-table-wrap">
          <table className="seg-table">
            <thead>
              <tr>
                <th>Segment No</th>
                <th>Segment Name</th>
                <th>Size</th>
              </tr>
            </thead>
            <tbody>
              {segmentExamples.map((row) => (
                <tr key={row.number}>
                  <td>{row.number}</td>
                  <td>{row.name}</td>
                  <td>{row.size}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3>Independent Allocation</h3>
        <ul>
          <li>Each segment is allocated independently and can be placed anywhere in memory.</li>
          <li>Segments do not need to be contiguous.</li>
          <li>A program can occupy multiple non-contiguous physical partitions.</li>
        </ul>
      </section>

      <section className="seg-card">
        <h2>Segment Table and Address Translation</h2>
        <ul>
          <li>Segment table entry contains base address and size (limit) of each segment.</li>
          <li>If offset is greater than segment size, address is invalid.</li>
          <li>If valid, physical address = segment base + offset.</li>
          <li>Protection bits can mark segments read-only/read-write.</li>
          <li>Read-only segments can be shared by multiple processes.</li>
        </ul>
        <div className="seg-figure-grid">
          <figure className="seg-figure">
            <img src={image16} alt="Segment table and descriptor layout" />
            <figcaption>Segment table structure</figcaption>
          </figure>
          <figure className="seg-figure">
            <img src={image17} alt="Segmented address translation example" />
            <figcaption>Segment translation flow</figcaption>
          </figure>
        </div>
      </section>

      <section className="seg-card">
        <h2>Benefits and Limitations</h2>
        <ul>
          <li>Segments can be allocated independently and need not be contiguous.</li>
          <li>Segmentation eliminates internal fragmentation.</li>
          <li>Like dynamic partitions, it can still suffer external fragmentation.</li>
          <li>Fine-grained protection and sharing is easier at segment level.</li>
          <li>Compiler and linker typically create segments automatically.</li>
          <li>"User-defined" means logically defined by program structure, not manually by user.</li>
        </ul>
        <h3>Pages vs Segments (Key Comparison)</h3>
        <ul>
          <li>Pages -&gt; fixed size (for example 4 KB).</li>
          <li>Segments -&gt; variable size based on program logic.</li>
        </ul>
      </section>

      <section className="seg-card seg-card-highlight">
        <h2>Segmentation with Paging</h2>
        <p>
          If segments are large, segmentation and paging can be combined. This preserves logical segmentation while
          reducing external fragmentation.
        </p>
        <ul>
          <li>OS maintains one segment table and one page table per segment.</li>
          <li>Segment descriptors include segment size, protection bits, and pointer to page table.</li>
          <li>Pages from a segment can be placed anywhere in memory.</li>
          <li>CPU uses memory-management registers to switch process address spaces.</li>
          <li>If page tables are small, loading them into registers speeds translation.</li>
        </ul>
        <h3>New Logical Address Format</h3>
        <p className="seg-formula">&lt; Segment Number, Page Number, Page Offset &gt;</p>
        <p>This extends the old segmentation format: &lt; Segment Number, Segment Offset &gt;.</p>

        <h3>Example: Program Segments</h3>
        <div className="seg-table-wrap">
          <table className="seg-table">
            <thead>
              <tr>
                <th>Segment No</th>
                <th>Segment Name</th>
              </tr>
            </thead>
            <tbody>
              {segmentOnlyMapping.map((row) => (
                <tr key={row.number}>
                  <td>{row.number}</td>
                  <td>{row.name}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3>Page Each Segment (Page Size = 1 KB)</h3>
        <div className="seg-table-wrap">
          <table className="seg-table">
            <thead>
              <tr>
                <th>Segment</th>
                <th>Size</th>
                <th>Pages</th>
              </tr>
            </thead>
            <tbody>
              {segmentPagingSizes.map((row) => (
                <tr key={row.segment}>
                  <td>{row.segment}</td>
                  <td>{row.size}</td>
                  <td>{row.pages}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3>Segment Table (with Protection + Page Table Pointer)</h3>
        <div className="seg-table-wrap">
          <table className="seg-table">
            <thead>
              <tr>
                <th>Segment</th>
                <th>Size</th>
                <th>Protection</th>
                <th>Page Table Address</th>
              </tr>
            </thead>
            <tbody>
              {segmentTableWithPaging.map((row) => (
                <tr key={row.segment}>
                  <td>{row.segment}</td>
                  <td>{row.size}</td>
                  <td>{row.protection}</td>
                  <td>-&gt; {row.pageTable}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3>Address Translation (Step-by-Step)</h3>
        <p className="seg-formula">&lt; Segment = 0, Page = 1, Offset = 200 &gt;</p>
        <ol className="seg-steps">
          <li>Segment table lookup: validate segment, page range, and protection bits.</li>
          <li>Use segment entry pointer to access page table of Segment 0.</li>
          <li>Find mapping Page 1 -&gt; Frame 12.</li>
          <li>Physical address = Frame 12 + Offset 200.</li>
        </ol>

        <div className="seg-table-wrap">
          <table className="seg-table">
            <thead>
              <tr>
                <th>Page</th>
                <th>Frame</th>
              </tr>
            </thead>
            <tbody>
              {samplePageTable.map((row) => (
                <tr key={row.page}>
                  <td>{row.page}</td>
                  <td>{row.frame}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3>Why External Fragmentation Is Reduced</h3>
        <ul>
          <li>Segments are broken into fixed-size pages.</li>
          <li>Pages can be placed in any free frames across memory.</li>
          <li>No large single contiguous hole is required for a whole segment.</li>
        </ul>
        <h3>Key Advantages</h3>
        <ul>
          <li>Logical segmentation view is preserved.</li>
          <li>External fragmentation is greatly reduced.</li>
          <li>Memory utilization improves.</li>
          <li>Fine-grained protection remains available per segment.</li>
        </ul>
        <div className="seg-figure-grid">
          <figure className="seg-figure">
            <img src={image18} alt="Segmentation with paging architecture overview" />
            <figcaption>Segmentation with paging overview</figcaption>
          </figure>
          <figure className="seg-figure">
            <img src={image19} alt="Segment table and page table relation diagram" />
            <figcaption>Segment-to-page-table mapping</figcaption>
          </figure>
          <figure className="seg-figure">
            <img src={image20} alt="Fast translation path using registers for page tables" />
            <figcaption>Fast translation using registers</figcaption>
          </figure>
        </div>
      </section>

      <section className="seg-card">
        <h2>Paging and Segmentation: Utilization and Protection View</h2>
        <ul>
          <li>Paging improves memory utilization by enabling non-contiguous frame allocation and reducing external fragmentation.</li>
          <li>Segmentation organizes memory in logical program units such as code, data, and stack.</li>
          <li>Together, they provide stronger isolation, protection, and controlled access across processes.</li>
        </ul>
      </section>

      <section className="seg-card">
        <h2>Why Modern OS Prefer Non-Contiguous Memory Management</h2>
        <ul>
          <li>Improves memory utilization and works naturally with virtual memory.</li>
          <li>Provides stronger protection and process isolation boundaries.</li>
          <li>Supports efficient multiprogramming without costly compaction overhead.</li>
        </ul>
      </section>

      <section className="seg-card">
        <h2>Summary</h2>
        <p>
          Segmentation divides programs into logical variable-size units and uses segment-based translation for
          protection and sharing. Segmentation with paging further improves memory utilization by paging each segment
          and reducing external fragmentation.
        </p>
      </section>
    </article>
  );
}

export default Segmentation;
