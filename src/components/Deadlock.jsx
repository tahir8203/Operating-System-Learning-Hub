import './Deadlock.css';
import image1 from '../assets/deadlock/image1.png';
import image2 from '../assets/deadlock/image2.png';
import image3 from '../assets/deadlock/image3.png';
import image4 from '../assets/deadlock/image4.png';
import image5 from '../assets/deadlock/image5.png';
import image6 from '../assets/deadlock/image6.png';
import image7 from '../assets/deadlock/image7.png';
import image8 from '../assets/deadlock/image8.png';
import image9 from '../assets/deadlock/image9.png';
import image10 from '../assets/deadlock/image10.png';
import image11 from '../assets/deadlock/image11.png';

const deadlockConditions = [
  {
    title: 'Mutual Exclusion',
    text: 'At least one resource must be non-shareable.',
    example: 'Example: a printer can be used by only one process at a time.',
    impact: 'Without mutual exclusion, resources can be shared and deadlock cannot occur.',
  },
  {
    title: 'Hold and Wait',
    text: 'A process holds at least one resource while requesting another.',
    example: 'Example: P1 holds the printer and waits for the disk.',
    impact: 'If processes request all resources at once, this condition is removed.',
  },
  {
    title: 'No Preemption',
    text: 'Resources cannot be forcibly removed from a process.',
    example: 'Example: OS cannot forcibly take the printer from P1 and give it to P2.',
    impact: 'If preemption is allowed, the waiting cycle can be broken.',
  },
  {
    title: 'Circular Wait',
    text: 'A circular chain exists where each process waits for a resource held by the next process.',
    example: 'Example: P1 waits for disk held by P2, and P2 waits for printer held by P1.',
    impact: 'This circular dependency causes permanent blocking.',
  },
];

const handlingMethods = [
  'Use a protocol to prevent or avoid deadlocks.',
  'Allow deadlocks, then detect and recover from them.',
  'Ignore deadlocks (used in many systems such as Linux and Windows).',
  'Handle deadlocks in application-level program design.',
];

function Deadlock() {
  return (
    <article className="deadlock-page">
      <header className="deadlock-hero">
        <p className="deadlock-chip">Operating Systems - Chapter 6</p>
        <h1>Deadlocks</h1>
        <p>
          A process may wait for resources held by other waiting processes. When every process in a set is waiting for
          an event that can only be caused by another process in the same set, the system is in deadlock.
        </p>
      </header>

      <section className="deadlock-card">
        <h2>Contents</h2>
        <ul>
          <li>Resources</li>
          <li>Deadlock Using a Resource Allocation Scenario</li>
          <li>Four Necessary Conditions of Deadlock</li>
          <li>Evaluation of One Deadlock Handling Technique</li>
          <li>Methods for Handling Deadlocks</li>
          <li>Deadlock Avoidance and System States</li>
        </ul>
      </section>

      <section className="deadlock-card">
        <h2>Resources</h2>
        <p>Multiple resources are used simultaneously by different processes, but one resource instance is used by one process at a time.</p>
        <ul>
          <li>Resources: hardware components, memory units, CPU, and related entities.</li>
          <li>Virtual resources: a piece of information.</li>
          <li>OS responsibility: release resources after use and resolve resource conflicts.</li>
          <li>A single resource type can have multiple instances.</li>
        </ul>
        <h3>Resource Usage Sequence</h3>
        <p>Request (often via system call) -&gt; Use (if request is granted) -&gt; Release.</p>
      </section>

      <section className="deadlock-card">
        <h2>1. Deadlock Using a Resource Allocation Scenario</h2>
        <p>In a multiprogramming operating system, processes execute concurrently and compete for limited resources.</p>
        <h3>Scenario Setup</h3>
        <ul>
          <li>Resources available: 1 Printer, 1 Disk, 1 Memory Buffer.</li>
          <li>Processes: P1 and P2.</li>
        </ul>
        <h3>Sequence of Events</h3>
        <ol>
          <li>P1 requests and is allocated the printer.</li>
          <li>P2 requests and is allocated the disk.</li>
          <li>P1 requests the disk; disk is held by P2, so P1 waits.</li>
          <li>P2 requests the printer; printer is held by P1, so P2 waits.</li>
        </ol>
        <h3>Result</h3>
        <ul>
          <li>P1 waits for disk held by P2.</li>
          <li>P2 waits for printer held by P1.</li>
          <li>Neither process can proceed or release currently held resources.</li>
          <li>The system enters deadlock.</li>
        </ul>
        <p>
          <strong>Definition:</strong> Deadlock is a condition where a set of processes are permanently blocked because
          each process is waiting for a resource held by another process in that set.
        </p>
        <h3>Extended Class Insight</h3>
        <p>
          In real systems this pattern scales beyond two processes. When many processes concurrently request printers,
          files, disks, and memory buffers, circular dependencies can form quickly if allocation rules are not
          carefully controlled.
        </p>
        <div className="deadlock-figure-grid">
          <figure className="deadlock-figure">
            <img src={image1} alt="Deadlock definition visual one" />
            <figcaption>Deadlock scenario visual 1</figcaption>
          </figure>
          <figure className="deadlock-figure">
            <img src={image2} alt="Deadlock definition visual two" />
            <figcaption>Deadlock scenario visual 2</figcaption>
          </figure>
          <figure className="deadlock-figure">
            <img src={image3} alt="Deadlock definition visual three" />
            <figcaption>Deadlock scenario visual 3</figcaption>
          </figure>
        </div>
      </section>

      <section className="deadlock-card">
        <h2>2. Four Necessary Conditions of Deadlock</h2>
        <p>Deadlock occurs only when all four conditions hold simultaneously.</p>
        <div className="deadlock-grid">
          {deadlockConditions.map((condition) => (
            <div className="deadlock-tile" key={condition.title}>
              <h3>{condition.title}</h3>
              <p>{condition.text}</p>
              <p>{condition.example}</p>
              <p>{condition.impact}</p>
            </div>
          ))}
        </div>
        <h3>Justification</h3>
        <ul>
          <li>Resources are exclusive.</li>
          <li>Processes keep holding resources while requesting more.</li>
          <li>OS cannot forcibly take resources.</li>
          <li>A circular chain of waiting exists.</li>
          <li>If any one condition is removed, deadlock cannot occur.</li>
        </ul>
        <h3>How They Collectively Lock the System</h3>
        <ul>
          <li>Mutual exclusion gives each process exclusive control of critical resources.</li>
          <li>Hold-and-wait creates dependency chains between processes.</li>
          <li>No preemption prevents forced recovery once waiting begins.</li>
          <li>Circular wait closes the loop and makes waiting permanent.</li>
        </ul>
        <p>
          Deadlock is therefore structural, not accidental. For example, if preemption is allowed or hold-and-wait is
          disallowed (all resources requested upfront), the cycle can be broken.
        </p>
        <div className="deadlock-figure-grid">
          <figure className="deadlock-figure">
            <img src={image4} alt="Deadlock condition relation diagram" />
            <figcaption>Condition relation diagram (slide visual)</figcaption>
          </figure>
          <figure className="deadlock-figure">
            <img src={image5} alt="Circular wait relationship visual" />
            <figcaption>Circular wait relation visual (slide visual)</figcaption>
          </figure>
        </div>
      </section>

      <section className="deadlock-card">
        <h2>Resource Allocation Graph</h2>
        <ul>
          <li>Deadlock can be represented using a directed graph.</li>
          <li>Nodes: process nodes and resource nodes.</li>
          <li>Edges: request edge and assignment edge.</li>
          <li>Dots in a resource node represent instances of that resource type.</li>
          <li>No cycle means no deadlock.</li>
          <li>A cycle can indicate deadlock depending on resource instances.</li>
        </ul>
        <div className="deadlock-figure-grid">
          <figure className="deadlock-figure">
            <img src={image6} alt="Resource allocation graph example one" />
            <figcaption>Resource allocation graph example 1</figcaption>
          </figure>
          <figure className="deadlock-figure">
            <img src={image7} alt="Resource allocation graph without deadlock" />
            <figcaption>Resource allocation graph example 2</figcaption>
          </figure>
          <figure className="deadlock-figure">
            <img src={image8} alt="Resource allocation graph with deadlock cycle" />
            <figcaption>Resource allocation graph example 3</figcaption>
          </figure>
        </div>
      </section>

      <section className="deadlock-card">
        <h2>Methods for Handling Deadlocks</h2>
        <ul>
          {handlingMethods.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="deadlock-card">
        <h2>3. Evaluation of One Deadlock Handling Technique: Deadlock Prevention</h2>
        <p>Deadlock prevention ensures at least one necessary condition never holds.</p>
        <h3>Example Strategy</h3>
        <p>Eliminate hold-and-wait by requiring each process to request all required resources at once.</p>
        <h3>Common Prevention Strategies</h3>
        <ul>
          <li>Eliminate hold-and-wait by requesting resources together.</li>
          <li>Allow preemption when a requested resource is unavailable.</li>
          <li>Impose numeric resource ordering and request in increasing order.</li>
        </ul>
        <h3>Impact on System Performance</h3>
        <ul>
          <li>Reduced resource utilization: processes may hold resources they are not using yet.</li>
          <li>Lower concurrency: advance reservation reduces parallel execution opportunities.</li>
          <li>Increased waiting time: a process may wait until all requested resources are available together.</li>
          <li>Improved safety: deadlocks are prevented completely.</li>
          <li>Possible starvation under strict policies.</li>
        </ul>
        <p>
          Example: if a process must request printer, disk, and memory together, it can keep memory idle while waiting
          for printer, reducing overall utilization.
        </p>
        <h3>Critical Evaluation</h3>
        <p>
          Deadlock prevention guarantees safety but can reduce throughput, lower utilization, and increase waiting
          time. Because of this tradeoff, many general-purpose operating systems prefer detection and recovery or
          tolerate rare deadlocks.
        </p>
        <h3>Design Trade-Off View</h3>
        <p>
          Deadlock handling is a balance problem among safety, performance, fairness, and throughput. Prevention is
          safest, but often most rigid in high-performance systems.
        </p>
      </section>

      <section className="deadlock-card">
        <h2>Deadlock Avoidance</h2>
        <p>Deadlock avoidance offers more concurrency than strict prevention while trying to keep the system safe.</p>
        <ul>
          <li>Decisions are dynamic: grant a request only if it does not move the system toward deadlock.</li>
          <li>OS needs additional information about available resources and current allocations.</li>
          <li>OS also needs expected future requests and releases from each process.</li>
        </ul>
        <h3>Main Approaches</h3>
        <ul>
          <li>Do not start a process if its maximum demand can lead to deadlock.</li>
          <li>Do not grant additional resource requests if they can lead to deadlock.</li>
        </ul>
      </section>

      <section className="deadlock-card deadlock-card-highlight">
        <h2>Safe and Unsafe States</h2>
        <h3>Safe State</h3>
        <p>
          A system is in a safe state if a safe execution sequence exists, meaning all processes can complete without
          deadlock.
        </p>
        <h3>Unsafe State</h3>
        <p>
          An unsafe state is not necessarily deadlocked, but can lead to deadlock. Every deadlocked state is unsafe.
        </p>
        <ul>
          <li>If a system is safe, deadlocks will not occur under the assumed model.</li>
          <li>If a system is unsafe, deadlock is possible.</li>
          <li>Goal of avoidance: never let the system enter an unsafe state.</li>
        </ul>
        <div className="deadlock-figure-grid">
          <figure className="deadlock-figure">
            <img src={image9} alt="Safe state example with tape drives and processes" />
            <figcaption>Safe state visual from slides</figcaption>
          </figure>
          <figure className="deadlock-figure">
            <img src={image10} alt="Unsafe state example with tape drives and processes" />
            <figcaption>Unsafe state visual from slides</figcaption>
          </figure>
          <figure className="deadlock-figure">
            <img src={image11} alt="Safe versus unsafe state summary diagram" />
            <figcaption>Safe vs unsafe state summary</figcaption>
          </figure>
        </div>
      </section>

      <section className="deadlock-card">
        <h2>Conclusion</h2>
        <p>
          Deadlock in multiprogramming systems arises when processes compete for limited non-shareable resources and
          all four necessary conditions hold. By breaking at least one condition through prevention techniques,
          deadlock can be avoided, but often with a performance cost.
        </p>
        <p>
          Practical OS design chooses a policy mix based on workload: strict safety for critical systems, or more
          flexible detection/recovery where throughput is the priority.
        </p>
      </section>
    </article>
  );
}

export default Deadlock;
