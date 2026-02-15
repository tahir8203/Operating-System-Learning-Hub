import './McqsBank.css';

const mcqs = [
  {
    question: 'Thrashing occurs when:',
    options: [
      'CPU executes too many processes',
      'The system spends most time paging',
      'Memory is fully contiguous',
      'Deadlocks increase CPU utilization',
    ],
  },
  {
    question: 'A semaphore differs from a mutex because it:',
    options: [
      'Allows multiple threads in critical section',
      'Can have a value greater than one',
      'Cannot block threads',
      'Is only used in paging',
    ],
  },
  {
    question: 'Page table entry does NOT contain:',
    options: ['Frame number', 'Valid bit', 'Protection bit', 'CPU burst time'],
  },
  {
    question: 'In segmentation, address translation uses:',
    options: ['Page number and offset', 'Frame number and offset', 'Segment number and offset', 'Base register only'],
  },
  {
    question: 'Starvation means a process:',
    options: ['Crashes', 'Waits indefinitely due to scheduling', 'Uses too much memory', 'Causes deadlock'],
  },
  {
    question: 'Paging eliminates which type of fragmentation?',
    options: ['Internal fragmentation', 'External fragmentation', 'Both internal and external fragmentation', 'Logical fragmentation'],
  },
  {
    question: 'Circular wait can be prevented by:',
    options: ['Resource ordering', 'Swapping', 'Paging', 'Segmentation'],
  },
  {
    question: 'TLB stands for:',
    options: ['Table Look Buffer', 'Translation Lookaside Buffer', 'Temporary Logical Buffer', 'Thread Local Buffer'],
  },
  {
    question: 'In the H2O synchronization problem, a molecule is formed only when:',
    options: [
      'Three hydrogen threads execute',
      'Two oxygen threads execute',
      'Two hydrogen and one oxygen threads execute',
      'One hydrogen and one oxygen thread execute',
    ],
  },
  {
    question: 'Overcommitment in memory means:',
    options: ['Allocating more memory than physically available', 'Disabling virtual memory', 'Reducing page faults', 'Eliminating thrashing'],
  },
  {
    question: 'Which synchronization mechanism ensures mutual exclusion by allowing only one thread to enter a critical section at a time?',
    options: ['Semaphore', 'Mutex', 'Condition variable', 'Monitor'],
  },
  {
    question: 'Dirty bit indicates:',
    options: ['Page recently used', 'Page modified', 'Page invalid', 'Page locked'],
  },
  {
    question: 'A deadlock occurs when:',
    options: ['CPU utilization becomes zero', 'Processes wait indefinitely for resources', 'Memory becomes fragmented', 'A process terminates abnormally'],
  },
  {
    question: 'FIFO page replacement replaces the page that:',
    options: ['Was least recently used', 'Has lowest frequency', 'Entered memory first', 'Has largest size'],
  },
  {
    question: 'In paging, logical memory is divided into:',
    options: ['Frames', 'Segments', 'Pages', 'Blocks'],
  },
  {
    question: 'Wait-for graph is mainly used when:',
    options: ['Multiple instances of resources exist', 'Single instance of each resource exists', 'Paging is enabled', 'NUMA is active'],
  },
  {
    question: 'Compaction is used to reduce:',
    options: ['Internal fragmentation', 'External fragmentation', 'Thrashing', 'Deadlock'],
  },
  {
    question: 'Copy-on-Write is mainly used to:',
    options: ['Reduce disk I/O', 'Improve CPU scheduling', 'Avoid unnecessary memory copying', 'Prevent deadlocks'],
  },
  {
    question: 'Priority inversion occurs when:',
    options: [
      'Low-priority process holds resource needed by high-priority process',
      'CPU scheduling stops',
      'Paging fails',
      'Deadlock is resolved',
    ],
  },
  {
    question: 'Page fault occurs when:',
    options: ['Invalid instruction runs', 'Required page not in memory', 'CPU overheats', 'Deadlock happens'],
  },
  {
    question: 'Contiguous memory allocation requires that:',
    options: [
      'A process occupies non-adjacent memory blocks',
      'A process occupies a single continuous memory block',
      'Memory is allocated on demand',
      'Paging hardware must be present',
    ],
  },
  {
    question: 'Aging technique is used to prevent:',
    options: ['Deadlock', 'Starvation', 'Thrashing', 'Fragmentation'],
  },
  {
    question: 'Condition variables are mainly used to:',
    options: ['Lock shared memory', 'Signal and wait for conditions', 'Allocate memory frames', 'Detect deadlocks'],
  },
  {
    question: 'Segmentation divides memory into:',
    options: ['Fixed-size blocks', 'Equal-size pages', 'Logical units of varying size', 'Physical frames only'],
  },
  {
    question: "Belady's anomaly occurs in:",
    options: ['LRU', 'Optimal', 'FIFO', 'Clock'],
  },
  {
    question: 'Deadlock characterization is used to:',
    options: [
      'Recover from deadlocks only',
      'Prevent deadlocks using paging',
      'Identify conditions under which deadlocks occur',
      'Schedule processes efficiently',
    ],
  },
  {
    question: 'Logical address is generated by:',
    options: ['Memory unit', 'CPU', 'Disk', 'TLB'],
  },
  {
    question: 'In the Producer-Consumer problem, the bounded buffer is mainly used to:',
    options: ['Prevent deadlocks', 'Limit the number of produced items', 'Reduce CPU scheduling overhead', 'Increase throughput'],
  },
  {
    question: 'Page replacement algorithms are used when:',
    options: [
      'CPU scheduling fails',
      'A page fault occurs and memory is full',
      'Segmentation fails',
      'Deadlock is detected',
    ],
  },
  {
    question: 'Race condition occurs when:',
    options: [
      'Processes execute sequentially',
      'Shared data accessed concurrently without control',
      'Memory is contiguous',
      'Paging disabled',
    ],
  },
  {
    question: 'Local page replacement replaces pages from:',
    options: ['Any process', 'Current process only', 'Disk only', 'TLB only'],
  },
  {
    question: 'Mutual exclusion is required to:',
    options: ['Avoid race conditions', 'Prevent paging', 'Increase fragmentation', 'Eliminate CPU'],
  },
  {
    question: 'Inverted page table stores:',
    options: ['One entry per process', 'One entry per frame', 'One entry per segment', 'One entry per page'],
  },
  {
    question: 'External fragmentation is common in:',
    options: ['Paging', 'Contiguous allocation', 'Virtual memory', 'NUMA'],
  },
  {
    question: 'Writer preference in Reader-Writer problem may cause:',
    options: ['Deadlock', 'Starvation of readers', 'Memory leak', 'Thrashing'],
  },
  {
    question: 'Demand paging means that pages are loaded:',
    options: ['At process creation time', 'Only when they are needed', 'When a page table is full', 'During context switching'],
  },
  {
    question: 'Reference bit is used in:',
    options: ['FIFO', 'Optimal', 'Clock algorithm', 'First-fit'],
  },
  {
    question: 'Which of the following is NOT a condition for deadlock?',
    options: ['Mutual exclusion', 'Hold and wait', 'Preemption', 'Circular wait'],
  },
  {
    question: 'Global page replacement allows replacement from:',
    options: ['Current process only', 'Any process in memory', 'Disk blocks only', 'Segment table'],
  },
  {
    question: 'Monitor provides synchronization by:',
    options: ['Disabling interrupts', 'Combining mutex and condition variables', 'Increasing CPU speed', 'Using paging'],
  },
  {
    question: 'Swapping moves:',
    options: ['Pages within RAM', 'Entire process to disk', 'CPU to disk', 'Frames to TLB'],
  },
  {
    question: 'Non-Uniform Memory Access (NUMA) means:',
    options: [
      'All memory accesses take equal time',
      'Memory access time depends on location',
      'Paging is disabled',
      'Only one processor can access memory',
    ],
  },
  {
    question: 'Page Table Base Register (PTBR) contains:',
    options: ['Address of page table', 'Frame number', 'Segment number', 'CPU state'],
  },
  {
    question: 'In the Dining-Philosophers problem, the main issue illustrated is:',
    options: ['Starvation only', 'Memory allocation', 'Deadlock and resource contention', 'Paging efficiency'],
  },
  {
    question: 'Page fault service time includes:',
    options: ['Disk access time', 'CPU scheduling only', 'TLB lookup only', 'Cache update only'],
  },
  {
    question: 'Optimal page replacement replaces:',
    options: ['Most recently used page', 'Page not used for longest future time', 'First loaded page', 'Smallest page'],
  },
  {
    question: 'Proportional allocation assigns frames based on:',
    options: ['Arrival time', 'Process size', 'CPU burst time', 'Disk usage'],
  },
  {
    question: 'In segmentation, the table stores:',
    options: ['Frame numbers', 'Base and limit values', 'TLB entries', 'CPU registers'],
  },
  {
    question: 'Spinlock is useful when:',
    options: ['Waiting time is short', 'Memory is fragmented', 'Deadlock occurs', 'Paging fails'],
  },
  {
    question: 'Binary semaphore value ranges:',
    options: ['0 only', '0 or 1', '1 to 10', 'Infinite'],
  },
  {
    question: 'Safe state in deadlock avoidance means:',
    options: ['At least one safe sequence exists', 'CPU is idle', 'Memory is empty', 'No paging occurs'],
  },
  {
    question: 'Paging eliminates which fragmentation?',
    options: ['External', 'Internal', 'Logical', 'None'],
  },
  {
    question: 'LRU replaces page that:',
    options: ['Was used least recently', 'Was loaded first', 'Has least size', 'Has highest frequency'],
  },
  {
    question: 'Resource allocation graph is used for:',
    options: ['Scheduling', 'Deadlock detection', 'Paging', 'NUMA'],
  },
  {
    question: 'Segmentation suffers mainly from:',
    options: ['Internal fragmentation', 'External fragmentation', 'No fragmentation', 'Thrashing'],
  },
  {
    question: 'Equal allocation gives:',
    options: ['Same number of frames to each process', 'Frames based on priority', 'Frames based on size', 'No frames'],
  },
  {
    question: 'Working set refers to:',
    options: ['All pages of system', 'Pages currently used by a process', 'Page table size', 'TLB entries'],
  },
  {
    question: 'A page table is used to:',
    options: ['Store process states', 'Translate logical addresses to physical addresses', 'Detect deadlocks', 'Allocate CPU time'],
  },
  {
    question: 'Preemption in deadlock prevention means:',
    options: ['Forcing a process to release resources', 'Ignoring requests', 'Killing CPU', 'Disabling memory'],
  },
  {
    question: 'Thrashing can be reduced by:',
    options: ['Increasing multiprogramming', 'Reducing number of processes', 'Eliminating TLB', 'Increasing context switching'],
  },
  {
    question: 'Semaphore operations are:',
    options: ['Lock and unlock', 'Wait and signal', 'Read and write', 'Allocate and free'],
  },
  {
    question: 'Multi-level paging reduces:',
    options: ['Page faults', 'Page table size', 'CPU cycles', 'Segmentation'],
  },
  {
    question: 'Segmentation supports:',
    options: ['Logical program structure', 'Equal page size', 'No fragmentation', 'Single memory block'],
  },
  {
    question: 'Physical address refers to:',
    options: ['Virtual memory', 'Disk block', 'Actual RAM location', 'Segment table'],
  },
  {
    question: 'Deadlock detection involves:',
    options: ['Ignoring resources', 'Examining system state for cycles', 'Increasing CPU speed', 'Disabling interrupts'],
  },
  {
    question: 'Copy-on-Write is commonly used in:',
    options: ['fork() system call', 'Scheduling', 'Paging hardware', 'TLB'],
  },
  {
    question: 'Frame is:',
    options: ['Logical memory unit', 'Physical memory block', 'Virtual address', 'CPU register'],
  },
  {
    question: 'Condition wait in monitor:',
    options: ['Releases the lock', 'Terminates process', 'Allocates memory', 'Causes deadlock'],
  },
  {
    question: 'TLB hit ratio represents:',
    options: ['Page faults per second', 'Percentage of translations found in TLB', 'Disk speed', 'CPU utilization'],
  },
  {
    question: 'Bounded waiting ensures:',
    options: ['Infinite wait', 'Limited number of entries by other processes', 'Deadlock', 'Thrashing'],
  },
  {
    question: 'In paging, frame size equals:',
    options: ['Segment size', 'Page size', 'Disk size', 'Cache size'],
  },
  {
    question: 'First-fit algorithm selects:',
    options: ['First sufficient free block', 'Largest block', 'Smallest block', 'Last block'],
  },
  {
    question: 'H2O synchronization ensures:',
    options: ['Equal hydrogen threads', 'Proper molecule formation', 'Paging control', 'Deadlock removal'],
  },
  {
    question: 'NUMA remote memory access is typically:',
    options: ['Faster', 'Same speed', 'Slower', 'Disabled'],
  },
  {
    question: 'Page replacement is required when:',
    options: ['CPU fails', 'Memory is full and page fault occurs', 'Deadlock detected', 'Segmentation fails'],
  },
  {
    question: 'Internal fragmentation occurs when:',
    options: ['Free memory is scattered', 'Allocated block larger than required', 'Pages swapped', 'Segments overlap'],
  },
  {
    question: 'Best-fit allocation selects:',
    options: ['Largest hole', 'First hole', 'Smallest sufficient hole', 'Random hole'],
  },
  {
    question: 'Reader-Writer problem deals with:',
    options: ['CPU conflict', 'Concurrent shared data access', 'Fragmentation', 'Paging'],
  },
  {
    question: 'Deadlock recovery may involve:',
    options: ['Process termination', 'Increasing page size', 'Adding TLB', 'Swapping only'],
  },
  {
    question: 'Effective memory access time depends on:',
    options: ['Page size only', 'TLB hit ratio and memory access time', 'CPU scheduling', 'Disk RPM'],
  },
  {
    question: 'Demand paging reduces:',
    options: ['Initial loading time', 'Page faults', 'CPU speed', 'Deadlocks'],
  },
  {
    question: 'Starvation in synchronization is caused by:',
    options: ['Fair scheduling', 'Unfair resource allocation', 'Paging', 'NUMA'],
  },
  {
    question: 'Base-limit register pair is used in:',
    options: ['Paging', 'Segmentation', 'Contiguous allocation', 'TLB'],
  },
  {
    question: 'Clock algorithm is also known as:',
    options: ['Second chance algorithm', 'Optimal', 'FIFO', 'First-fit'],
  },
  {
    question: 'Protection bits in page table are used for:',
    options: ['CPU scheduling', 'Access control', 'Deadlock detection', 'Swapping'],
  },
  {
    question: 'Logical memory is divided into pages in:',
    options: ['Segmentation', 'Paging', 'Swapping', 'NUMA'],
  },
  {
    question: 'Compaction requires:',
    options: ['Relocation capability', 'Paging only', 'TLB', 'Segmentation table'],
  },
  {
    question: 'Monitor differs from semaphore because it:',
    options: ['Is hardware-based', 'Encapsulates shared data and procedures', 'Cannot block', 'Used only for paging'],
  },
  {
    question: 'Swapping increases:',
    options: ['CPU speed', 'Context switch overhead', 'Memory size', 'TLB hit ratio'],
  },
  {
    question: 'Resource ordering helps prevent:',
    options: ['Thrashing', 'Circular wait', 'Fragmentation', 'Paging'],
  },
  {
    question: 'A process is in safe state if:',
    options: ['Deadlock already exists', 'Safe sequence is possible', 'Memory is empty', 'CPU idle'],
  },
  {
    question: 'Segmentation address consists of:',
    options: ['Page and frame', 'Segment and offset', 'Frame and offset', 'Base only'],
  },
  {
    question: 'FIFO may suffer from:',
    options: ["Belady's anomaly", 'No anomaly', 'Thrashing elimination', 'Perfect replacement'],
  },
  {
    question: 'Page table stores:',
    options: ['Frame mapping', 'CPU registers', 'Disk sectors', 'Process states'],
  },
  {
    question: 'Mutual exclusion prevents:',
    options: ['Deadlock', 'Race conditions', 'Thrashing', 'Fragmentation'],
  },
  {
    question: 'Deadlock requires which four conditions?',
    options: [
      'Paging, swapping, TLB, compaction',
      'Mutual exclusion, hold and wait, no preemption, circular wait',
      'FIFO, LRU, Optimal, Clock',
      'Segmentation only',
    ],
  },
  {
    question: 'Shared memory is used for:',
    options: ['Faster interprocess communication', 'Deadlock prevention', 'Page replacement', 'NUMA'],
  },
  {
    question: 'Page size increase generally:',
    options: ['Decreases internal fragmentation', 'Increases internal fragmentation', 'Eliminates external fragmentation', 'Removes page faults'],
  },
  {
    question: 'Thrashing increases:',
    options: ['CPU efficiency', 'Disk activity', 'TLB hit ratio', 'Memory size'],
  },
  {
    question: 'Critical section problem requires:',
    options: ['Mutual exclusion', 'Paging', 'Segmentation', 'Swapping'],
  },
];

const answerKeyRaw = `
b
b
d
c
b
b
a
b
c
a
b
b
b
c
c
b
b
c
a
b
b
b
b
c
c
c
b
b
b
b
b
a
b
b
b
b
c
c
b
b
b
b
a
c
a
b
b
b
a
b
a
a
a
b
b
a
b
b
a
b
b
b
a
c
b
a
b
a
b
b
b
a
b
c
b
b
c
b
a
b
a
b
c
a
b
b
a
b
b
b
b
b
a
a
b
b
a
b
b
a
`;

const answerKey = answerKeyRaw.trim().split(/\s+/);

function McqsBank() {
  return (
    <article className="mcq-page">
      <header className="mcq-hero">
        <p className="mcq-chip">Practice Zone</p>
        <h1>Mcqs Bank</h1>
        <p>{mcqs.length} MCQs with numbered answer key.</p>
      </header>

      <section className="mcq-card">
        <h2>Questions</h2>
        <ol className="mcq-list">
          {mcqs.map((item, index) => (
            <li key={item.question + index} className="mcq-item">
              <p className="mcq-question">{item.question}</p>
              <ul className="mcq-options">
                <li>a. {item.options[0]}</li>
                <li>b. {item.options[1]}</li>
                <li>c. {item.options[2]}</li>
                <li>d. {item.options[3]}</li>
              </ul>
            </li>
          ))}
        </ol>
      </section>

      <section className="mcq-card mcq-card-highlight">
        <h2>Answer Key</h2>
        <ol className="mcq-answers">
          {answerKey.map((answer, index) => (
            <li key={`ans-${index + 1}`}>
              {index + 1}. {answer}
            </li>
          ))}
        </ol>
      </section>
    </article>
  );
}

export default McqsBank;
