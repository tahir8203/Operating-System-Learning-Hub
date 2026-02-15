import './FrameAllocation.css';

function FrameAllocation() {
  return (
    <article className="fa-page">
      <header className="fa-hero">
        <p className="fa-chip">Memory Management</p>
        <h1>Allocation of Frames</h1>
        <p>How the operating system decides how many memory frames each process should receive.</p>
      </header>

      <section className="fa-card">
        <h2>What Is a Frame?</h2>
        <ul>
          <li>RAM is divided into equal blocks.</li>
          <li>Each block is called a frame.</li>
          <li>Pages from processes are placed into these frames.</li>
        </ul>
        <p className="fa-note">Think: Page = block of program, Frame = empty seat in RAM.</p>
      </section>

      <section className="fa-card">
        <h2>What Is Allocation of Frames?</h2>
        <ul>
          <li>When multiple processes run, RAM has limited frames.</li>
          <li>OS must decide how many frames each process gets.</li>
          <li>That decision is called frame allocation.</li>
        </ul>
      </section>

      <section className="fa-card">
        <h2>1. Allocation Algorithms</h2>
        <p>This is about how the OS decides how many frames each process gets.</p>
        <h3>Very Simple Example</h3>
        <ul>
          <li>Total frames in RAM = 10.</li>
          <li>Two processes: Process A and Process B.</li>
          <li>Allocation asks: how should these 10 frames be divided?</li>
        </ul>
      </section>

      <section className="fa-card">
        <h2>Equal Allocation</h2>
        <p>Divide frames equally among processes.</p>
        <ul>
          <li>Example: 10 frames, 2 processes.</li>
          <li>Each gets 10 / 2 = 5 frames.</li>
          <li>Process A -&gt; 5, Process B -&gt; 5.</li>
        </ul>
        <p className="fa-note">Problem: if one process is very large and the other is very small, equal split may not be fair.</p>
      </section>

      <section className="fa-card">
        <h2>Proportional Allocation</h2>
        <p>Give frames according to process size.</p>
        <ul>
          <li>Process A = 100 pages, Process B = 50 pages, total = 150 pages.</li>
          <li>RAM has 12 frames.</li>
          <li>Process A: (100 / 150) x 12 = 8 frames.</li>
          <li>Process B: (50 / 150) x 12 = 4 frames.</li>
          <li>Final: A -&gt; 8, B -&gt; 4.</li>
        </ul>
      </section>

      <section className="fa-card">
        <h2>Priority-Based Allocation</h2>
        <p>Give more frames to higher-priority processes.</p>
        <ul>
          <li>Example: Process A high priority, Process B low priority.</li>
          <li>Total frames = 10.</li>
          <li>Possible allocation: A -&gt; 7, B -&gt; 3.</li>
        </ul>
      </section>

      <section className="fa-card fa-card-highlight">
        <h2>Why Frame Allocation Matters</h2>
        <ul>
          <li>Too few frames -&gt; many page faults -&gt; slow process.</li>
          <li>Enough frames -&gt; fewer page faults -&gt; faster process.</li>
          <li>Bad allocation can cause thrashing (system becomes very slow).</li>
        </ul>
      </section>

      <section className="fa-card">
        <h2>One-Line Definition </h2>
        <p>
          Frame allocation is the method used by the operating system to decide how many memory frames each process
          should receive when multiple processes are running.
        </p>
      </section>

      <section className="fa-card">
        <h2>Quick Summary Table</h2>
        <div className="fa-table-wrap">
          <table className="fa-table">
            <thead>
              <tr>
                <th>Method</th>
                <th>How Frames Are Given</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Equal</td>
                <td>Same number to each process</td>
              </tr>
              <tr>
                <td>Proportional</td>
                <td>Based on process size</td>
              </tr>
              <tr>
                <td>Priority</td>
                <td>Based on importance</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="fa-card">
        <h2>2. Non-Uniform Memory Access (NUMA)</h2>
        <p>In large multi-CPU systems, not all memory is equally fast to access.</p>
        <ul>
          <li>Memory closer to a CPU is accessed faster.</li>
          <li>Memory farther from that CPU is accessed slower.</li>
          <li>This behavior is called Non-Uniform Memory Access (NUMA).</li>
        </ul>
        <h3>Very Simple Example</h3>
        <ul>
          <li>Your notebook on your desk is easy to access.</li>
          <li>Your notebook in another room takes more time.</li>
          <li>Closer memory = fast, far memory = slow.</li>
        </ul>
        <h3>Why NUMA Is Important</h3>
        <ul>
          <li>If a process runs on CPU 1 but memory is near CPU 2, access is slower.</li>
          <li>OS tries to allocate memory close to the CPU that uses it.</li>
        </ul>
        <p className="fa-note">Definition: NUMA is a system where memory access time depends on which processor accesses it.</p>
      </section>

      <section className="fa-card fa-card-highlight">
        <h2>3. Thrashing</h2>
        <p>
          Thrashing happens when the system spends more time swapping pages than executing programs. Page faults become
          very frequent and performance drops sharply.
        </p>
        <h3>Very Simple Example</h3>
        <ul>
          <li>RAM has 3 frames but a process needs 6 different pages.</li>
          <li>Pages are constantly brought in and removed.</li>
          <li>CPU waits for disk repeatedly and useful execution becomes very low.</li>
        </ul>
        <h3>Real-Life Example</h3>
        <ul>
          <li>Your table holds only 2 books but you repeatedly need 6 books.</li>
          <li>You spend more time moving books than studying.</li>
          <li>This is similar to thrashing in memory management.</li>
        </ul>
        <h3>Why Thrashing Happens</h3>
        <ul>
          <li>Too many processes are active.</li>
          <li>Too few frames are allocated per process.</li>
          <li>Each process gets very little memory.</li>
        </ul>
        <h3>How to Fix Thrashing</h3>
        <ul>
          <li>Reduce the number of active processes.</li>
          <li>Increase frames per process.</li>
          <li>Use better frame allocation policies.</li>
        </ul>
      </section>

      <section className="fa-card">
        <h2>Final Quick Summary</h2>
        <div className="fa-table-wrap">
          <table className="fa-table">
            <thead>
              <tr>
                <th>Topic</th>
                <th>Summary</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Allocation Algorithms</td>
                <td>Decide how frames are distributed among processes.</td>
              </tr>
              <tr>
                <td>NUMA</td>
                <td>Memory access time depends on CPU location.</td>
              </tr>
              <tr>
                <td>Thrashing</td>
                <td>System slows down due to excessive page swapping.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="fa-card">
        <h2>Advanced Insight: Why Frame Allocation Is Performance-Critical</h2>
        <p>
          In paging-based systems, frame allocation directly controls how efficiently each process can execute with its
          working set in memory.
        </p>
        <h3>1. Direct Impact on Page Fault Rate</h3>
        <ul>
          <li>If a process receives too few frames, its working set does not fit in RAM.</li>
          <li>This causes frequent page faults and repeated disk I/O waits.</li>
          <li>Higher page fault rate reduces CPU utilization and overall performance.</li>
        </ul>
        <h3>2. Throughput and Responsiveness</h3>
        <ul>
          <li>Good allocation reduces page replacement frequency and improves locality usage.</li>
          <li>Poor allocation increases swapping and reduces throughput.</li>
        </ul>
        <h3>3. Thrashing Risk</h3>
        <ul>
          <li>If many processes receive insufficient frames, all begin faulting heavily.</li>
          <li>System time shifts from execution to paging, causing thrashing.</li>
        </ul>
        <p className="fa-note">
          Core takeaway: frame allocation directly influences page fault frequency, CPU utilization, and system
          stability.
        </p>
      </section>

      <section className="fa-card">
        <h2>Equal vs Proportional Allocation: Fairness and Fault Behavior</h2>
        <p>Assume total frames = 100 and 4 competing processes.</p>
        <h3>Equal Allocation View</h3>
        <ul>
          <li>Each process receives 25 frames.</li>
          <li>Simple and uniform, but ignores process memory demand differences.</li>
          <li>Large processes can suffer high page fault rates while small processes underuse frames.</li>
        </ul>
        <h3>Proportional Allocation View</h3>
        <ul>
          <li>Frames are distributed according to process size.</li>
          <li>Example sizes 10:20:30:40 lead to frame allocation in same ratio.</li>
          <li>Usually lowers total page faults and improves memory utilization balance.</li>
        </ul>
        <div className="fa-table-wrap">
          <table className="fa-table">
            <thead>
              <tr>
                <th>Feature</th>
                <th>Equal Allocation</th>
                <th>Proportional Allocation</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Simplicity</td>
                <td>Very simple</td>
                <td>Slightly more complex</td>
              </tr>
              <tr>
                <td>Fairness</td>
                <td>Equal per process</td>
                <td>Fair relative to process size</td>
              </tr>
              <tr>
                <td>Page Fault Rate</td>
                <td>Can be high for large processes</td>
                <td>More balanced and often lower overall</td>
              </tr>
              <tr>
                <td>Resource Efficiency</td>
                <td>Moderate</td>
                <td>Better</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="fa-card fa-card-highlight">
        <h2>Replacement Scope and System Stability</h2>
        <p>When a page fault occurs and no free frame exists, the OS must choose a page to replace.</p>
        <p>Two major policies:</p>
        <ul>
          <li>Local Replacement</li>
          <li>Global Replacement</li>
        </ul>

        <h3>1. Local Replacement</h3>
        <p>A process can replace only its own frames.</p>
        <h3>Behavior</h3>
        <ul>
          <li>Each process operates within fixed frame allocation.</li>
          <li>One process cannot steal frames from another.</li>
        </ul>
        <h3>Impact on Thrashing</h3>
        <ul>
          <li>Thrashing is isolated to individual process.</li>
          <li>Prevents one process from harming others.</li>
          <li>If one process has poor locality, only that process suffers.</li>
        </ul>
        <h3>System Stability</h3>
        <ul>
          <li>More predictable.</li>
          <li>More stable.</li>
          <li>May not adapt well if workload changes.</li>
        </ul>

        <h3>2. Global Replacement</h3>
        <p>A process can replace frames belonging to any process.</p>
        <h3>Behavior</h3>
        <ul>
          <li>Frames are dynamically shared.</li>
          <li>Processes compete for memory.</li>
        </ul>
        <h3>Impact on Thrashing</h3>
        <p>Dangerous under heavy load:</p>
        <ul>
          <li>If one process starts faulting heavily, it steals frames from others.</li>
          <li>Other processes start faulting.</li>
          <li>Page faults increase system-wide.</li>
          <li>This cascade effect leads to thrashing.</li>
        </ul>
        <h3>System Stability</h3>
        <ul>
          <li>Flexible and adaptive.</li>
          <li>Can cause instability.</li>
          <li>Risk of system-wide thrashing.</li>
        </ul>

        <h3>Thrashing Scenario Example</h3>
        <ul>
          <li>5 processes each need 20 frames, total demand = 100 frames.</li>
          <li>System has only 80 frames.</li>
          <p>Under global replacement</p>
          <li> frames are constantly exchanged</li>
          <li>Page faults explode</li>
          <li>CPU utilization drops</li>
          <p>system becomes unstable and slow</p>
        </ul>
        <h3>Final Comparative Insight</h3>
        <div className="fa-table-wrap">
          <table className="fa-table">
            <thead>
              <tr>
                <th>Policy</th>
                <th>Thrashing Risk</th>
                <th>Stability</th>
                <th>Flexibility</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Local</td>
                <td>Limited to one process</td>
                <td>High</td>
                <td>Low</td>
              </tr>
              <tr>
                <td>Global</td>
                <td>System-wide risk</td>
                <td>Lower under pressure</td>
                <td>High</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </article>
  );
}

export default FrameAllocation;
