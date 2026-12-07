export const EXAM = {
  title: 'CSC 4330 Final Practice Exam',
  subtitle: 'Comprehensive 2-Hour Simulation (Fall 2026)',
  totalPoints: 100,
  durationMinutes: 120,
  instructions: [
    'Closed book, closed notes. Bring LSU ID and pen/pencil.',
    'Part A: 36 multiple-choice questions (1.5 pts each = 54 pts).',
    'Part B: 10 applied drawing, design, and trace problems (46 pts total).'
  ],
  partA: [
      {
          "id": "mc-01",
          "moduleId": "ch7",
          "scope": "post",
          "prompt": "In the 1992 Linus-Tanenbaum debate, what did Ken Thompson predict about Linux's monolithic kernel?",
          "options": [
              "It could never run on PC hardware without a microkernel rewrite.",
              "Microkernels always run faster due to extra IPC overhead.",
              "It is easier to build initially, but turns into a mess quickly as features are modified.",
              "Monoliths automatically prevent regression bugs across drivers."
          ],
          "answer": 2,
          "rationale": "Ken Thompson noted monolithic kernels are easier to implement initially, yet become messy over years of modification, which Torvalds acknowledged in 2009."
      },
      {
          "id": "mc-02",
          "moduleId": "ch7",
          "scope": "post",
          "prompt": "Which constraint defines strict Layered Architecture?",
          "options": [
              "Layer n only invokes services provided by layer n-1.",
              "Each layer shares a single global database table.",
              "Every module calls any other module directly to reduce latency.",
              "Business logic must execute inside the client browser."
          ],
          "answer": 0,
          "rationale": "Restricting layer n to call only layer n-1 enables divide-and-conquer, layer replacement (TCP to UDP), and layer reuse."
      },
      {
          "id": "mc-03",
          "moduleId": "ch7",
          "scope": "post",
          "prompt": "Which combination correctly pairs a Microservice requirement with its migration strategy?",
          "options": [
              "Shared single database across all services; Big Bang rewrite.",
              "Monthly code freeze; Manual QA release sign-off.",
              "Single shared OS process; Two-Tier fat client.",
              "Independent database per service; Strangler Fig gradual migration."
          ],
          "answer": 3,
          "rationale": "Microservices own separate databases per service for independent deployment, and monoliths migrate gradually using the Strangler Fig pattern."
      },
      {
          "id": "mc-04",
          "moduleId": "ch7",
          "scope": "post",
          "prompt": "In Message-Oriented Architecture, what does \"Time Decoupling\" mean?",
          "options": [
              "Services do not need to know each other's network addresses.",
              "Producer and consumer do not need to be online simultaneously because the broker queues messages.",
              "Messages expire automatically after 10 milliseconds.",
              "All consumers process events on a strict single-threaded clock."
          ],
          "answer": 1,
          "rationale": "Space decoupling hides service identities/locations, whereas time decoupling lets producers enqueue messages even while consumers are offline."
      },
      {
          "id": "mc-05",
          "moduleId": "ch7",
          "scope": "post",
          "prompt": "Why did Amazon Prime Video consolidate its distributed video-monitoring microservices back into a monolith?",
          "options": [
              "Microservices prohibited using JSON payloads.",
              "Monoliths eliminate all regression risks without tests.",
              "Sharing the decoded video in one OS process eliminated expensive redundant loading and network transfers.",
              "They wanted to switch from SPA to mainframe dumb terminals."
          ],
          "answer": 2,
          "rationale": "Passing heavy video frames between separate detector services created massive orchestration/transfer cost compared to loading once in a monolith."
      },
      {
          "id": "mc-06",
          "moduleId": "ch8",
          "scope": "post",
          "prompt": "Which statement accurately contrasts Verification and Validation?",
          "options": [
              "Verification checks whether the system satisfies its specifications (\"built right\"); Validation checks whether it meets real customer needs (\"right product\").",
              "Verification checks if we built the right product for users; Validation checks code syntax.",
              "Verification is always manual; Validation is always unit testing.",
              "They are identical synonyms in IEEE SWEBOK."
          ],
          "answer": 0,
          "rationale": "Verification = \"building the product right\" against specs; Validation = \"building the right product\" for actual user needs."
      },
      {
          "id": "mc-07",
          "moduleId": "ch8",
          "scope": "post",
          "prompt": "Two JUnit tests share a non-reset instance counter `int i = 10;`. Running test1 then test2 prints 11, 12, but running test2 alone prints 11. Which FIRST principle is violated?",
          "options": [
              "Fast",
              "Timely",
              "Self-checking",
              "Independent"
          ],
          "answer": 3,
          "rationale": "Tests must be Independent so execution order or isolated runs never change results."
      },
      {
          "id": "mc-08",
          "moduleId": "ch8",
          "scope": "post",
          "prompt": "What is the #1 root cause of flaky tests in empirical studies (e.g., FSE 2014 HBase example)?",
          "options": [
              "Using @BeforeEach setup fixtures",
              "Concurrency and timing assumptions such as Thread.sleep()",
              "Single-assertion test methods",
              "Mockito stubbing of interfaces"
          ],
          "answer": 1,
          "rationale": "Concurrency and arbitrary timing waits cause tests to pass or fail non-deterministically without code changes."
      },
      {
          "id": "mc-09",
          "moduleId": "ch8",
          "scope": "post",
          "prompt": "Consider:\n```java\ndouble discount(double p) {\n  double d = 0.0;\n  if (p > 1000) d = 0.1;\n  return d;\n}\n```\nTesting only `p = 1500` achieves what statement and branch coverage?",
          "options": [
              "100% statement, 50% branch",
              "50% statement, 50% branch",
              "100% statement, 100% branch",
              "75% statement, 100% branch"
          ],
          "answer": 0,
          "rationale": "Every line executes (100% statement coverage), but the false branch of (p > 1000) is never exercised (50% branch coverage)."
      },
      {
          "id": "mc-10",
          "moduleId": "ch8",
          "scope": "post",
          "prompt": "Why is `IMCServlet.doGet(HttpServletRequest req, HttpServletResponse res)` hard to unit test, and what is the recommended fix?",
          "options": [
              "Java servlets cannot be compiled with JUnit; rewrite in COBOL.",
              "End-to-end Cypress tests replace all unit tests.",
              "Constructing servlet req/res objects is awkward; extract domain math into a plain class like BMIModel.",
              "Remove all parameters and use global variables."
          ],
          "answer": 2,
          "rationale": "Extracting pure domain rules out of framework/HTTP classes yields fast, straightforward unit tests."
      },
      {
          "id": "mc-11",
          "moduleId": "ch8",
          "scope": "post",
          "prompt": "Which Mockito snippet stubs `repo.search(1234)` to return `SOFTENG` without calling a remote server?",
          "options": [
              "BookRepository repo = new BookRepository(); repo.stub(1234, SOFTENG);",
              "verify(repo).mock(1234);",
              "assertEquals(SOFTENG, repo.search(1234));",
              "BookRepository repo = mock(BookRepository.class); when(repo.search(1234)).thenReturn(SOFTENG);"
          ],
          "answer": 3,
          "rationale": "Mockito uses mock(Interface.class) and when(call).thenReturn(value) to program test doubles."
      },
      {
          "id": "mc-12",
          "moduleId": "ch9",
          "scope": "post",
          "prompt": "Which refactoring accounts for over 50% of all refactorings performed in practice?",
          "options": [
              "Extract Class",
              "Rename (variables, methods, classes)",
              "Inline Method",
              "Push Down Method"
          ],
          "answer": 1,
          "rationale": "Renaming identifiers and abstractions accounts for over half of all refactorings."
      },
      {
          "id": "mc-13",
          "moduleId": "ch9",
          "scope": "post",
          "prompt": "Class `B extends A` inherits `A.f()` printing `\"hi\"`. Moving `f()` printing `\"hello\"` from unrelated class `C` into `B` causes `new B().f()` to print `\"hello\"`. Is this a valid refactoring?",
          "options": [
              "No, because overriding A.f() changed externally observable program behavior.",
              "Yes, because Move Method is always behavior-preserving.",
              "Yes, because B now has fewer dependencies on C.",
              "No, unless C is declared immutable."
          ],
          "answer": 0,
          "rationale": "Refactoring must preserve externally observable behavior; changing output from \"hi\" to \"hello\" violates the precondition."
      },
      {
          "id": "mc-14",
          "moduleId": "ch9",
          "scope": "post",
          "prompt": "Two functions differ only because variable names `fat, i` were changed to `f, j` and one `println(fat)` statement was added inside the loop. Which clone type is this?",
          "options": [
              "Type-1 Clone",
              "Type-2 Clone",
              "Type-4 Clone",
              "Type-3 Clone"
          ],
          "answer": 3,
          "rationale": "Type-1 = whitespace/comments; Type-2 = + identifier renames; Type-3 = + added/deleted/modified statements; Type-4 = semantic equivalence."
      },
      {
          "id": "mc-15",
          "moduleId": "ch9",
          "scope": "post",
          "prompt": "Method `drawBox()` inside `EditorProxy` calls `tool.getView()`, `tool.getBounds()`, and `tool.fireInvalidated()` without using `EditorProxy` fields. Which code smell and fix apply?",
          "options": [
              "Primitive Obsession -> Extract Class",
              "Feature Envy -> Move Method into tool's class",
              "Noise Comments -> Inline Method",
              "Global Variable -> Pull Up Method"
          ],
          "answer": 1,
          "rationale": "Feature Envy occurs when a method uses another class's data/methods more than its own; Move Method resolves it."
      },
      {
          "id": "mc-16",
          "moduleId": "ch9",
          "scope": "post",
          "prompt": "Why are immutable value objects (like Java `record Price(double value)`) valuable in concurrent programs?",
          "options": [
              "They automatically store themselves in SQL databases.",
              "They eliminate the need for unit tests.",
              "Their state cannot change after creation, preventing data races and reducing synchronization.",
              "They compile into C++ mutable strings."
          ],
          "answer": 2,
          "rationale": "Immutable objects cannot be corrupted by concurrent threads or unintended aliasing across method calls."
      },
      {
          "id": "mc-17",
          "moduleId": "ch10",
          "scope": "post",
          "prompt": "What is a key advantage of a Monorepo over Multi-repo?",
          "options": [
              "Atomic commits across multiple systems and consistent library versions.",
              "Zero need for build tools or IDE integration.",
              "Developers never need version control.",
              "Every microservice is forced into one OS process."
          ],
          "answer": 0,
          "rationale": "Monorepos give a single source of truth, shared visibility, uniform library versions, and atomic multi-system commits."
      },
      {
          "id": "mc-18",
          "moduleId": "ch10",
          "scope": "post",
          "prompt": "How does Trunk-Based Development (TBD) minimize merge hell?",
          "options": [
              "Developers work on separate 40-day feature branches before merging.",
              "Code is merged only once per month during a QA freeze.",
              "Developers integrate directly into main (trunk) frequently, without long-lived develop branches.",
              "Merges are disabled on the remote server."
          ],
          "answer": 2,
          "rationale": "TBD keeps all engineers integrating into main frequently (at least daily), shrinking merge conflicts and speeding security fixes."
      },
      {
          "id": "mc-19",
          "moduleId": "ch10",
          "scope": "post",
          "prompt": "How do Feature Flags differ from C/C++ `#ifdef` directives?",
          "options": [
              "#ifdef toggles at runtime; Feature Flags toggle at compile time.",
              "They are identical mechanisms.",
              "Feature Flags only work in C++.",
              "Feature Flags evaluate at runtime so features can be toggled or rolled back without rebuilding binaries; #ifdef is compile-time."
          ],
          "answer": 3,
          "rationale": "#ifdef selects code at compile time, whereas feature flags switch behavior dynamically at runtime."
      },
      {
          "id": "mc-20",
          "moduleId": "ch10",
          "scope": "post",
          "prompt": "Which practice is best suited for printer drivers vs SaaS web apps, and what would have mitigated the July 2024 CrowdStrike outage?",
          "options": [
              "Continuous Deployment for printer drivers; Big Bang release for CrowdStrike.",
              "Continuous Delivery (manual approval) for printer drivers; Gradual Canary Rollout for CrowdStrike.",
              "No CI for drivers; #ifdef for CrowdStrike.",
              "GitFlow hotfix only after global failure."
          ],
          "answer": 1,
          "rationale": "Hardware drivers require manual gate approval (Continuous Delivery), and rolling out CrowdStrike configs via Canary cohorts would have limited blast radius."
      },
      {
          "id": "mc-21",
          "moduleId": "ai",
          "scope": "post",
          "prompt": "What does \"Cognitive Debt\" describe in AI-assisted software engineering?",
          "options": [
              "AI generating code faster than human developers can understand, review, and manage it.",
              "Paying monthly subscriptions for coding assistants.",
              "Training an LLM on fewer than 1 billion parameters.",
              "Deleting dead code with automated tools."
          ],
          "answer": 0,
          "rationale": "Cognitive debt occurs when AI produces large volumes of code beyond the team's comprehension and review capacity."
      },
      {
          "id": "mc-22",
          "moduleId": "ai",
          "scope": "post",
          "prompt": "Which statement matches the course AI workflow (11/17) and Vibe Coding scope?",
          "options": [
              "Prompt AI to generate the entire app at once without tests; Vibe Coding fits Acute systems.",
              "Replace architecture with autocomplete.",
              "Never review LLM code because FSE 2025 showed 100% SWE-bench accuracy.",
              "Follow plan -> test -> implement -> review -> verify; Vibe Coding fits Casual systems and prototypes, not production Business/Acute systems."
          ],
          "answer": 3,
          "rationale": "Class workflow enforces plan -> test -> implement -> review -> verify; Vibe Coding suits Casual (Type C) systems while Business/Acute require SE rigor."
      },
      {
          "id": "mc-23",
          "moduleId": "ch1",
          "scope": "pre",
          "prompt": "A campus app must adopt the registrar's awkward legacy XML schema. Which of Brooks' 4 Essential Difficulties is this?",
          "options": [
              "Complexity",
              "Changeability",
              "Conformity",
              "Invisibility"
          ],
          "answer": 2,
          "rationale": "Conformity arises when software must adapt to arbitrary constraints imposed by existing external systems or organizations."
      },
      {
          "id": "mc-24",
          "moduleId": "ch1",
          "scope": "pre",
          "prompt": "Fixing an app crash caused by a new iOS permission API change is which maintenance type, and which ABC class is an aviation autopilot?",
          "options": [
              "Corrective; Business (Type B)",
              "Adaptive; Acute (Type A)",
              "Preventive; Casual (Type C)",
              "Evolutionary; Business (Type B)"
          ],
          "answer": 1,
          "rationale": "Adapting to external OS/API changes is Adaptive maintenance; safety-critical aviation software is Acute (Type A)."
      },
      {
          "id": "mc-25",
          "moduleId": "ch2",
          "scope": "pre",
          "prompt": "Team Alpha completes 30 story points per 2-week sprint; Team Beta completes 18 points on a different project. What can you conclude?",
          "options": [
              "Nothing about relative productivity, because story-point scales are team-specific.",
              "Team Beta needs a Scrum Master to manage their tasks.",
              "Team Alpha is 67% more productive than Team Beta.",
              "Team Beta is using Closed-Scope contracts."
          ],
          "answer": 0,
          "rationale": "Story points are empirical estimates calibrated per team; comparing velocities across teams is invalid."
      },
      {
          "id": "mc-26",
          "moduleId": "ch2",
          "scope": "pre",
          "prompt": "On a Kanban board with Specification (2), Implementation (5), and Code Review (3): Review has 2 cards in `ready` and 2 in `in progress`. What is Review's WIP?",
          "options": [
              "4 (violates WIP 3)",
              "0",
              "3",
              "2 (does not violate WIP 3)"
          ],
          "answer": 3,
          "rationale": "Under the course Kanban rules, Code Review counts ONLY tasks currently in progress toward WIP."
      },
      {
          "id": "mc-27",
          "moduleId": "ch3",
          "scope": "pre",
          "prompt": "Where should a team record \"every API endpoint must respond in < 300ms under load\" in an agile project?",
          "options": [
              "Only inside a single login user story card.",
              "In the team's Definition of Done (DoD) agreed with the PO.",
              "Inside a Use Case sorting algorithm.",
              "In a Noise Comment."
          ],
          "answer": 1,
          "rationale": "Non-functional requirements (NFRs) are agreed with the PO and enforced across stories in the Definition of Done."
      },
      {
          "id": "mc-28",
          "moduleId": "ch3",
          "scope": "pre",
          "prompt": "What is the primary purpose of building a Minimum Viable Product (MVP)?",
          "options": [
              "Replace all testing in well-known domains like library systems.",
              "Eliminate the Product Owner role.",
              "Validate risky/uncertain product viability cheaply with real users to decide whether to iterate, pivot, or stop.",
              "Deliver a complete feature-bloated v1.0."
          ],
          "answer": 2,
          "rationale": "MVPs test uncertain market assumptions at minimal cost before full investment."
      },
      {
          "id": "mc-29",
          "moduleId": "ch4",
          "scope": "pre",
          "prompt": "In Java, class `Invoice` creates a local variable `TaxCalc t = new TaxCalc();` inside `compute()`. How is `Invoice -> TaxCalc` drawn in a UML Class Diagram?",
          "options": [
              "Dashed arrow pointing from Invoice to TaxCalc with NO multiplicity.",
              "Solid line with hollow triangle pointing to TaxCalc.",
              "Solid association line with multiplicity 1 at both ends.",
              "Bidirectional solid line with 0..*."
          ],
          "answer": 0,
          "rationale": "Local variables and parameters create UML Dependencies drawn as dashed arrows with no multiplicity."
      },
      {
          "id": "mc-30",
          "moduleId": "ch4",
          "scope": "pre",
          "prompt": "When may dashed return arrows be omitted in a UML Sequence Diagram?",
          "options": [
              "Whenever a loop combined fragment is used.",
              "When the method returns void or the return value is irrelevant.",
              "When calling another class's public method.",
              "Never; every call requires a return arrow."
          ],
          "answer": 1,
          "rationale": "Return arrows are optional when methods return void or their return value does not add clarity."
      },
      {
          "id": "mc-31",
          "moduleId": "ch5",
          "scope": "pre",
          "prompt": "Classes A and B never reference each other in code, but both read/write `file1.db` directly. Changing B's file layout breaks A. What is this?",
          "options": [
              "Acceptable structural coupling",
              "Information hiding",
              "Interface segregation",
              "Poor evolutionary (logical) coupling"
          ],
          "answer": 3,
          "rationale": "Bypassing public interfaces via shared external files creates hidden evolutionary/logical coupling."
      },
      {
          "id": "mc-32",
          "moduleId": "ch5",
          "scope": "pre",
          "prompt": "`lib.getCollection().getArea(\"SE\").getBooks().find(\"X\").getCount()` violates which principle, and why is `nums.map(...).filter(...)` allowed?",
          "options": [
              "LSP; because map mutates the array.",
              "ISP; because Java has no interfaces.",
              "Law of Demeter; fluent standard collection APIs returning transformed values are an acceptable exception.",
              "SRP; because streams have 2 methods."
          ],
          "answer": 2,
          "rationale": "Chaining getters exposes internal structure (violating Demeter), whereas fluent language/stream APIs are explicitly noted as valid."
      },
      {
          "id": "mc-33",
          "moduleId": "ch6",
          "scope": "pre",
          "prompt": "Which pattern solves wrapping `TCPChannel` with optional compression and buffering (`new BufferChannel(new ZipChannel(new TCPChannel()))`)?",
          "options": [
              "Decorator",
              "Singleton",
              "Template Method",
              "Facade"
          ],
          "answer": 0,
          "rationale": "Decorator stacks responsibilities dynamically via composition, avoiding combinatorial subclass explosion."
      },
      {
          "id": "mc-34",
          "moduleId": "ch6",
          "scope": "pre",
          "prompt": "Why does the Visitor pattern use `vehicle.accept(visitor)` calling `visitor.visit(this)`?",
          "options": [
              "To turn Visitor into a thread-safe Singleton.",
              "To achieve Double Dispatch in single-dispatch languages like Java and satisfy OCP for new operations.",
              "To let subclasses skip implementing abstract methods.",
              "To hide all Vehicle methods permanently."
          ],
          "answer": 1,
          "rationale": "accept() dispatches on Vehicle's runtime type, and visit(this) passes the concrete static type of this to dispatch on Visitor."
      },
      {
          "id": "mc-35",
          "moduleId": "labs",
          "scope": "pre",
          "prompt": "You create `notes.txt` (untracked) and run `git commit -a -m \"add notes\"` without running `git add` first. What happens?",
          "options": [
              "notes.txt is committed and pushed to origin.",
              "Git automatically switches to GitFlow.",
              "Git deletes notes.txt from the working tree.",
              "notes.txt is NOT committed because -a only auto-stages tracked files."
          ],
          "answer": 3,
          "rationale": "git commit -a stages modifications/deletions of already-tracked files only; untracked files still require git add."
      },
      {
          "id": "mc-36",
          "moduleId": "labs",
          "scope": "pre",
          "prompt": "In an app review, deleting an item happens immediately with zero confirmation and no Undo, and errors show \"NullPointerException at line 42\". Which two NN/g heuristics are violated?",
          "options": [
              "#1 Visibility of status and #7 Flexibility",
              "#2 Match real world and #10 Documentation",
              "#5 Error prevention (or #3 User control/Undo) and #9 Help users recognize, diagnose, and recover from errors",
              "#4 Consistency and #6 Recognition"
          ],
          "answer": 2,
          "rationale": "Destructive immediate delete without Undo violates Error Prevention (#5) / User Control (#3); raw stack traces violate Error Recovery (#9)."
      }
  ],
  partB: [
    {
      id: 'app-01',
      moduleId: 'ch4',
      scope: 'pre',
      points: 5,
      title: 'Draw UML Class Diagram',
      boxType: 'grid',
      boxHeightMm: 78,
      prompt: `
        Draw a UML Class Diagram modeling these exact statements:
        <ol>
          <li>A <code>Course</code> has 1 or more <code>Team</code> objects, and each <code>Team</code> belongs to exactly 1 <code>Course</code> (bidirectional navigation).</li>
          <li><code>Student</code> has private attributes <code>name</code> and <code>lsuId</code>, plus public method <code>getRole()</code>. A <code>Team</code> references 1..4 <code>Student</code> objects (unidirectional from Team to Student).</li>
          <li><code>GradTeam</code> and <code>UndergradTeam</code> are subclasses of <code>Team</code>.</li>
          <li><code>Team.export()</code> declares a local variable of type <code>JsonSerializer</code>.</li>
        </ol>
      `,
      checkpoints: [
        'Bidirectional solid line between Course (1) and Team (1..*)',
        'Unidirectional arrow from Team to Student with 1..4 at Student end',
        'Student compartment shows - name, - lsuId, + getRole()',
        'Hollow-triangle inheritance arrows from GradTeam & UndergradTeam pointing to Team',
        'Dashed dependency arrow from Team to JsonSerializer with NO multiplicity'
      ],
      solutionSvg: `
        <svg class="diagram-svg" role="img" viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg">
          <title>B1 Model Solution: Course, Team, Student, GradTeam, UndergradTeam, and JsonSerializer UML Class Diagram</title>
          <defs>
            <marker id="b1-open" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
              <path d="M1,1 L9,5 L1,9" fill="none" stroke="currentColor" stroke-width="1.5"/>
            </marker>
            <marker id="b1-inh" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="10" markerHeight="10" orient="auto">
              <path d="M1,1 L11,6 L1,11 Z" fill="#FFFFFF" stroke="currentColor" stroke-width="1.5"/>
            </marker>
          </defs>
          <g font-family="Inter, sans-serif" font-size="12" fill="currentColor">
            <rect x="20" y="34" width="130" height="58" rx="4" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
            <line x1="20" y1="62" x2="150" y2="62" stroke="currentColor" stroke-width="1.2"/>
            <text x="85" y="53" text-anchor="middle" font-weight="700">Course</text>

            <rect x="250" y="24" width="160" height="78" rx="4" fill="var(--surface-card)" stroke="var(--primary)" stroke-width="1.8"/>
            <line x1="250" y1="52" x2="410" y2="52" stroke="var(--primary)" stroke-width="1.2"/>
            <text x="330" y="43" text-anchor="middle" font-weight="700" fill="var(--primary)">Team</text>
            <text x="260" y="80" font-family="JetBrains Mono, monospace" font-size="11">+ export()</text>

            <line x1="150" y1="63" x2="250" y2="63" stroke="currentColor" stroke-width="1.5"/>
            <text x="160" y="54" font-family="JetBrains Mono, monospace" font-size="11">1</text>
            <text x="220" y="54" font-family="JetBrains Mono, monospace" font-size="11">1..*</text>

            <rect x="520" y="18" width="215" height="96" rx="4" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
            <line x1="520" y1="44" x2="735" y2="44" stroke="currentColor" stroke-width="1.2"/>
            <line x1="520" y1="84" x2="735" y2="84" stroke="currentColor" stroke-width="1.2"/>
            <text x="627" y="36" text-anchor="middle" font-weight="700">Student</text>
            <text x="530" y="61" font-family="JetBrains Mono, monospace" font-size="11">- name: String</text>
            <text x="530" y="76" font-family="JetBrains Mono, monospace" font-size="11">- lsuId: String</text>
            <text x="530" y="103" font-family="JetBrains Mono, monospace" font-size="11">+ getRole()</text>

            <line x1="410" y1="63" x2="517" y2="63" stroke="currentColor" stroke-width="1.5" marker-end="url(#b1-open)"/>
            <text x="480" y="54" font-family="JetBrains Mono, monospace" font-size="11">1..4</text>

            <rect x="170" y="180" width="130" height="44" rx="4" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
            <text x="235" y="207" text-anchor="middle" font-weight="700">GradTeam</text>
            <rect x="355" y="180" width="145" height="44" rx="4" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
            <text x="427" y="207" text-anchor="middle" font-weight="700">UndergradTeam</text>

            <polyline points="235,180 235,142 330,142 330,104" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#b1-inh)"/>
            <polyline points="427,180 427,142 330,142" fill="none" stroke="currentColor" stroke-width="1.5"/>

            <rect x="550" y="175" width="160" height="50" rx="4" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
            <text x="630" y="205" text-anchor="middle" font-weight="700">JsonSerializer</text>
            <line x1="390" y1="102" x2="548" y2="195" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5,4" marker-end="url(#b1-open)"/>
          </g>
        </svg>
      `,
      solutionHtml: `
        <p><strong>Key markings:</strong></p>
        <ul>
          <li><code>Course</code> <code>1</code> &lt;---&gt; <code>1..*</code> <code>Team</code> (solid line, arrows or no arrows for bidirectional).</li>
          <li><code>Team</code> ---&gt; <code>1..4</code> <code>Student</code> (arrow points to Student; Student box lists <code>- name</code>, <code>- lsuId</code>, <code>+ getRole()</code>).</li>
          <li><code>GradTeam</code> --|&gt; <code>Team</code> and <code>UndergradTeam</code> --|&gt; <code>Team</code> (hollow triangle on Team).</li>
          <li><code>Team</code> - - -&gt; <code>JsonSerializer</code> (dashed arrow, zero multiplicity labels).</li>
        </ul>
      `
    },
    {
      id: 'app-02',
      moduleId: 'ch4',
      scope: 'pre',
      points: 5,
      title: 'Draw UML Sequence Diagram',
      boxType: 'grid',
      boxHeightMm: 78,
      prompt: `
        Draw a UML Sequence Diagram for <code>CheckoutService.placeOrder(cart)</code>:
        <ol>
          <li><code>:Controller</code> calls <code>placeOrder(cart)</code> on <code>:CheckoutService</code>.</li>
          <li>Inside a loop over every item in the cart, <code>:CheckoutService</code> calls <code>reserve(item)</code> on <code>:Inventory</code> and receives <code>ok</code>.</li>
          <li>After the loop, <code>:CheckoutService</code> calls <code>charge(total)</code> on <code>:PaymentGateway</code> and receives <code>receiptId</code>.</li>
          <li><code>:CheckoutService</code> returns <code>receiptId</code> to <code>:Controller</code>.</li>
        </ol>
      `,
      checkpoints: [
        '4 lifelines across top: :Controller, :CheckoutService, :Inventory, :PaymentGateway',
        'Activation bars drawn accurately while each object executes',
        'loop [for each item] combined fragment enclosing reserve(item) and ok return',
        'Sequential order: loop completes before charge(total) is called',
        'Dashed return arrows for ok and receiptId'
      ],
      solutionSvg: `
        <svg class="diagram-svg" role="img" viewBox="0 0 760 270" xmlns="http://www.w3.org/2000/svg">
          <title>B2 Model Solution: CheckoutService.placeOrder(cart) Sequence Diagram</title>
          <defs>
            <marker id="b2-call" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M1,1 L9,5 L1,9 Z" fill="currentColor"/>
            </marker>
            <marker id="b2-ret" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M1,1 L9,5 L1,9" fill="none" stroke="currentColor" stroke-width="1.5"/>
            </marker>
          </defs>
          <g font-family="Inter, sans-serif" font-size="12" fill="currentColor">
            <rect x="25" y="16" width="115" height="32" rx="4" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.4"/>
            <text x="82" y="36" text-anchor="middle" font-weight="600">:Controller</text>
            <rect x="210" y="16" width="145" height="32" rx="4" fill="var(--surface-card)" stroke="var(--primary)" stroke-width="1.8"/>
            <text x="282" y="36" text-anchor="middle" font-weight="700" fill="var(--primary)">:CheckoutService</text>
            <rect x="425" y="16" width="115" height="32" rx="4" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.4"/>
            <text x="482" y="36" text-anchor="middle" font-weight="600">:Inventory</text>
            <rect x="595" y="16" width="140" height="32" rx="4" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.4"/>
            <text x="665" y="36" text-anchor="middle" font-weight="600">:PaymentGateway</text>

            <line x1="82" y1="48" x2="82" y2="255" stroke="currentColor" stroke-dasharray="4,4"/>
            <line x1="282" y1="48" x2="282" y2="255" stroke="currentColor" stroke-dasharray="4,4"/>
            <line x1="482" y1="48" x2="482" y2="255" stroke="currentColor" stroke-dasharray="4,4"/>
            <line x1="665" y1="48" x2="665" y2="255" stroke="currentColor" stroke-dasharray="4,4"/>

            <rect x="76" y="64" width="12" height="175" fill="var(--surface-subtle)" stroke="currentColor"/>
            <rect x="276" y="72" width="12" height="160" fill="var(--surface-subtle)" stroke="var(--primary)"/>
            <rect x="476" y="114" width="12" height="40" fill="var(--surface-subtle)" stroke="currentColor"/>
            <rect x="659" y="178" width="12" height="36" fill="var(--surface-subtle)" stroke="currentColor"/>

            <line x1="88" y1="74" x2="273" y2="74" stroke="currentColor" stroke-width="1.4" marker-end="url(#b2-call)"/>
            <text x="180" y="67" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11">placeOrder(cart)</text>

            <rect x="235" y="92" width="295" height="72" rx="4" fill="none" stroke="var(--primary)" stroke-width="1.3"/>
            <rect x="235" y="92" width="142" height="19" fill="var(--surface-subtle)" stroke="var(--primary)"/>
            <text x="242" y="105" font-family="JetBrains Mono, monospace" font-size="10" font-weight="600" fill="var(--primary)">loop [for each item]</text>

            <line x1="288" y1="122" x2="473" y2="122" stroke="currentColor" stroke-width="1.4" marker-end="url(#b2-call)"/>
            <text x="382" y="116" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11">reserve(item)</text>
            <line x1="476" y1="148" x2="291" y2="148" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3" marker-end="url(#b2-ret)"/>
            <text x="382" y="142" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10">ok</text>

            <line x1="288" y1="184" x2="656" y2="184" stroke="currentColor" stroke-width="1.4" marker-end="url(#b2-call)"/>
            <text x="530" y="177" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11">charge(total)</text>
            <line x1="659" y1="208" x2="291" y2="208" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3" marker-end="url(#b2-ret)"/>
            <text x="530" y="201" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10">receiptId</text>

            <line x1="276" y1="228" x2="91" y2="228" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4,3" marker-end="url(#b2-ret)"/>
            <text x="180" y="221" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10">receiptId</text>
          </g>
        </svg>
      `,
      solutionHtml: `
        <p><strong>Trace order (top to bottom):</strong></p>
        <ol>
          <li><code>:Controller</code> --(solid <code>placeOrder(cart)</code>)--&gt; <code>:CheckoutService</code>.</li>
          <li><code>loop [for each item]</code> frame: <code>:CheckoutService</code> --<code>reserve(item)</code>--&gt; <code>:Inventory</code>, dashed return <code>ok</code>.</li>
          <li>Below loop frame: <code>:CheckoutService</code> --<code>charge(total)</code>--&gt; <code>:PaymentGateway</code>, dashed return <code>receiptId</code>.</li>
          <li><code>:CheckoutService</code> --(dashed <code>receiptId</code>)--&gt; <code>:Controller</code>.</li>
        </ol>
      `
    },
    {
      id: 'app-03',
      moduleId: 'labs',
      scope: 'pre',
      points: 4,
      title: 'Draw Mobile Wireflow & Usability Fix',
      boxType: 'grid',
      boxHeightMm: 72,
      prompt: `
        Sketch a 4-screen mobile wireflow for a campus study-room booking app (<em>Search Rooms -> Room Detail -> Confirm Booking -> My Bookings</em>), showing clickable UI controls and transition arrows. Then list <strong>2 NN/g usability heuristics</strong> you intentionally enforced in your sketch.
      `,
      checkpoints: [
        '4 distinct screen frames with visible interactive controls (search bar, Reserve CTA, Confirm/Cancel, Back)',
        'Labeled arrows originating from the exact button/card that triggers each navigation',
        'Named 2 valid NN/g heuristics with concrete UI justification (e.g., #3 Cancel/Back, #5 Confirm step, #1 Booking status)'
      ],
      solutionSvg: `
        <svg class="diagram-svg" role="img" viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
          <title>B3 Model Solution: 4-Screen Campus Study-Room Booking Wireflow</title>
          <defs>
            <marker id="b3-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M1,1 L9,5 L1,9 Z" fill="var(--primary)"/>
            </marker>
          </defs>
          <g font-family="Inter, sans-serif" font-size="11" fill="currentColor">
            <rect x="20" y="16" width="135" height="186" rx="10" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.4"/>
            <text x="87" y="38" text-anchor="middle" font-weight="700">1. Search Rooms</text>
            <rect x="33" y="50" width="109" height="22" rx="4" fill="var(--surface-subtle)" stroke="var(--border)"/>
            <text x="41" y="65" fill="var(--on-surface-muted)">Search...</text>
            <rect x="33" y="84" width="109" height="32" rx="4" fill="var(--surface-subtle)" stroke="var(--primary)"/>
            <text x="41" y="104">Room 214 (4 seats)</text>

            <rect x="215" y="16" width="135" height="186" rx="10" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.4"/>
            <text x="282" y="38" text-anchor="middle" font-weight="700">2. Room Detail</text>
            <text x="228" y="58" fill="var(--on-surface-muted)">&lt; Back</text>
            <rect x="228" y="70" width="109" height="44" rx="4" fill="var(--surface-subtle)" stroke="var(--border)"/>
            <text x="236" y="96">2:00 PM Slot</text>
            <rect x="228" y="138" width="109" height="26" rx="4" fill="var(--primary)"/>
            <text x="282" y="155" text-anchor="middle" fill="#FFFFFF" font-weight="600">Reserve</text>

            <rect x="410" y="16" width="135" height="186" rx="10" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.4"/>
            <text x="477" y="38" text-anchor="middle" font-weight="700">3. Confirm</text>
            <rect x="423" y="56" width="109" height="42" rx="4" fill="var(--surface-subtle)" stroke="var(--border)"/>
            <text x="431" y="80">Room 214 · 2 PM</text>
            <rect x="423" y="114" width="109" height="26" rx="4" fill="var(--primary)"/>
            <text x="477" y="131" text-anchor="middle" fill="#FFFFFF" font-weight="600">Confirm</text>
            <rect x="423" y="148" width="109" height="24" rx="4" fill="none" stroke="currentColor"/>
            <text x="477" y="164" text-anchor="middle">Cancel</text>

            <rect x="605" y="16" width="135" height="186" rx="10" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.4"/>
            <text x="672" y="38" text-anchor="middle" font-weight="700">4. My Bookings</text>
            <rect x="613" y="64" width="119" height="42" rx="4" fill="var(--surface-subtle)" stroke="var(--success)"/>
            <text x="672" y="89" text-anchor="middle" fill="var(--success)" font-weight="600">Confirmed: Rm 214</text>
            <rect x="618" y="144" width="109" height="24" rx="4" fill="none" stroke="currentColor"/>
            <text x="672" y="160" text-anchor="middle">Cancel Booking</text>

            <line x1="142" y1="100" x2="212" y2="100" stroke="var(--primary)" stroke-width="1.8" marker-end="url(#b3-arr)"/>
            <line x1="337" y1="151" x2="407" y2="100" stroke="var(--primary)" stroke-width="1.8" marker-end="url(#b3-arr)"/>
            <line x1="532" y1="127" x2="602" y2="85" stroke="var(--primary)" stroke-width="1.8" marker-end="url(#b3-arr)"/>
          </g>
        </svg>
      `,
      solutionHtml: `
        <p><strong>Model Wireflow & Heuristics:</strong></p>
        <ul>
          <li><strong>Flow:</strong> Screen 1 (Search bar + Room cards) -> tap card -> Screen 2 (Time slots + <code>&lt; Back</code> + <code>Reserve</code>) -> tap Reserve -> Screen 3 (Summary + <code>Confirm</code> / <code>Cancel</code>) -> Screen 4 (Confirmed banner + <code>Done</code>).</li>
          <li><strong>Heuristics:</strong> <em>#3 User control & freedom</em> via <code>&lt; Back</code> and <code>Cancel</code> exits; <em>#5 Error prevention</em> via explicit summary confirmation before finalizing booking.</li>
        </ul>
      `
    },
    {
      id: 'app-04',
      moduleId: 'ch5',
      scope: 'pre',
      points: 4,
      title: 'SOLID Diagnosis & Refactor',
      boxType: 'lined',
      boxHeightMm: 62,
      prompt: `
        Identify <strong>2 design principles</strong> violated below and write a clean refactored design. Also explain why subclass <code>ExpressPrinter extends Printer</code> supporting only PDF (when <code>Printer</code> supports PDF + PNG) violates LSP.
        <pre><code>class ReportManager {
  private MySQLDatabase db = new MySQLDatabase();
  void exportGrade(Student s) {
    double g = s.getRecord().getTerm().getGPA();
    db.save(g);
    System.out.println("Saved: " + g);
  }
}</code></pre>
      `,
      checkpoints: [
        'Names SRP (DB persistence + console UI printing in one class)',
        'Names DIP (hardcoded concrete MySQLDatabase instead of Database interface) and/or Law of Demeter (s.getRecord().getTerm().getGPA())',
        'Clean refactored code injecting an interface + separating console output + delegating s.getCurrentGPA()',
        'Explains LSP violation: ExpressPrinter narrows input contract / fails on PNG expected by Printer callers'
      ],
      solutionHtml: `
        <p><strong>Violations:</strong> (1) <strong>SRP</strong> (mixes persistence and console output), (2) <strong>DIP</strong> (depends directly on concrete <code>MySQLDatabase</code>), (3) <strong>Law of Demeter</strong> (<code>s.getRecord().getTerm().getGPA()</code>).</p>
        <pre><code>interface GradeRepo { void save(double gpa); }
class ReportService {
  private final GradeRepo repo;
  ReportService(GradeRepo repo) { this.repo = repo; }
  double exportGrade(Student s) {
    double g = s.getCurrentGPA();
    repo.save(g);
    return g;
  }
}</code></pre>
        <p><strong>LSP:</strong> Callers holding a <code>Printer</code> expect both PDF and PNG support; <code>ExpressPrinter</code> breaks substitutability by rejecting PNG.</p>
      `
    },
    {
      id: 'app-05',
      moduleId: 'ch6',
      scope: 'pre',
      points: 5,
      title: 'Apply Design Patterns (Decorator & Visitor)',
      boxType: 'lined',
      boxHeightMm: 66,
      prompt: `
        (a) A notification sender must dynamically combine encryption, retry, and logging around <code>EmailSender</code> or <code>SmsSender</code> without creating subclasses for every combination. Name the pattern and show how a client instantiates all 3 features around <code>EmailSender</code>.<br>
        (b) Explain how the <strong>Visitor</strong> pattern uses <strong>Double Dispatch</strong> on a <code>Vehicle</code> hierarchy, and give 1 disadvantage.
      `,
      checkpoints: [
        'Identifies Decorator for (a) and shows nested wrapping: new LogSender(new RetrySender(new EncryptSender(new EmailSender())))',
        'Shows accept(Visitor v) { v.visit(this); } in concrete Vehicle subclasses',
        'Explains step 1 (runtime Vehicle via accept) + step 2 (compile-time static type of this + runtime Visitor via visit)',
        'States a valid Visitor drawback (adding new Vehicle class breaks all Visitors, or weakens info hiding)'
      ],
      solutionHtml: `
        <p><strong>(a) Decorator:</strong></p>
        <pre><code>Notifier n = new LogDecorator(new RetryDecorator(new EncryptDecorator(new EmailSender())));</code></pre>
        <p><strong>(b) Visitor Double Dispatch:</strong> <code>vehicle.accept(visitor)</code> dynamically dispatches on <code>vehicle</code>'s runtime subclass (e.g., <code>Car</code>). Inside <code>Car.accept</code>, <code>visitor.visit(this)</code> resolves overload <code>visit(Car)</code> statically via <code>this</code> and dispatches on <code>visitor</code>'s runtime type. <em>Drawback:</em> Adding a new element subclass (<code>Truck</code>) forces updating every <code>Visitor</code> interface/implementation, and elements may expose internal getters only for visitors.</p>
      `
    },
    {
      id: 'app-06',
      moduleId: 'ch7',
      scope: 'post',
      points: 5,
      title: 'Architecture Design & Broker Trade-Offs',
      boxType: 'grid',
      boxHeightMm: 78,
      prompt: `
        An e-commerce monolith is bottlenecked during flash sales: checkout hangs whenever the email receipt service or analytics service slows down, and the team wants to extract <code>OrderService</code> and <code>NotificationService</code>.<br>
        <strong>Draw</strong> the target asynchronous microservice architecture (including databases and broker), and explain: (1) Space vs Time decoupling, (2) why each service keeps its own DB, and (3) Strangler Fig migration.
      `,
      checkpoints: [
        'Draws OrderService (with Orders DB) -> Message Broker -> NotificationService & AnalyticsService (separate DBs)',
        'Defines Space decoupling (no direct addresses/knowledge) and Time decoupling (queued while consumer down)',
        'Explains separate DBs prevent cross-service coupling and enable independent deploys',
        'Explains Strangler Fig: route new/migrated endpoints incrementally while retiring legacy monolith pieces'
      ],
      solutionSvg: `
        <svg class="diagram-svg" role="img" viewBox="0 0 760 210" xmlns="http://www.w3.org/2000/svg">
          <title>B6 Model Solution: OrderService to Message Broker to NotificationService and AnalyticsService</title>
          <defs>
            <marker id="b6-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M1,1 L9,5 L1,9 Z" fill="var(--primary)"/>
            </marker>
          </defs>
          <g font-family="Inter, sans-serif" font-size="12" fill="currentColor">
            <rect x="30" y="36" width="145" height="50" rx="6" fill="var(--surface-card)" stroke="var(--primary)" stroke-width="1.8"/>
            <text x="102" y="65" text-anchor="middle" font-weight="700" fill="var(--primary)">OrderService</text>
            <line x1="102" y1="86" x2="102" y2="124" stroke="var(--primary)" stroke-width="1.5"/>
            <rect x="52" y="124" width="100" height="32" rx="10" fill="var(--surface-card)" stroke="var(--primary)" stroke-width="1.4"/>
            <text x="102" y="144" text-anchor="middle" font-size="11">Orders DB</text>

            <rect x="265" y="36" width="185" height="50" rx="6" fill="var(--surface-subtle)" stroke="var(--primary)" stroke-width="1.8"/>
            <text x="357" y="58" text-anchor="middle" font-weight="700" fill="var(--primary)">Message Broker</text>
            <text x="357" y="75" text-anchor="middle" font-size="11">Topic: OrderPlaced</text>

            <rect x="550" y="18" width="165" height="44" rx="6" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
            <text x="632" y="45" text-anchor="middle" font-weight="600">NotificationService</text>
            <rect x="550" y="102" width="165" height="44" rx="6" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
            <text x="632" y="129" text-anchor="middle" font-weight="600">AnalyticsService</text>
            <line x1="632" y1="146" x2="632" y2="168" stroke="currentColor" stroke-width="1.4"/>
            <rect x="577" y="168" width="110" height="28" rx="10" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.4"/>
            <text x="632" y="186" text-anchor="middle" font-size="11">Analytics DB</text>

            <line x1="175" y1="61" x2="262" y2="61" stroke="var(--primary)" stroke-width="1.8" marker-end="url(#b6-arr)"/>
            <line x1="450" y1="52" x2="547" y2="40" stroke="var(--primary)" stroke-width="1.8" marker-end="url(#b6-arr)"/>
            <line x1="450" y1="70" x2="547" y2="122" stroke="var(--primary)" stroke-width="1.8" marker-end="url(#b6-arr)"/>
          </g>
        </svg>
      `,
      solutionHtml: `
        <p><strong>Design:</strong> <code>OrderService</code> writes to <code>Orders DB</code> and publishes an <code>OrderPlaced</code> event to a <strong>Message Broker</strong>. Independent workers (<code>NotificationService</code>, <code>AnalyticsService</code> with its own DB) consume asynchronously.</p>
        <ul>
          <li><strong>Space & Time Decoupling:</strong> Services do not know each other's endpoints (Space) and notifications still succeed if the email worker restarts later (Time).</li>
          <li><strong>Separate DBs:</strong> Sharing one database re-introduces tight schema coupling and defeats independent deployments.</li>
          <li><strong>Strangler Fig:</strong> Intercept checkout routes at an API gateway and peel off one capability at a time until the monolith shrinks away.</li>
        </ul>
      `
    },
    {
      id: 'app-07',
      moduleId: 'ch8',
      scope: 'post',
      points: 5,
      title: 'Coverage Calculation & Boundary Bug Hunt',
      boxType: 'lined',
      boxHeightMm: 62,
      prompt: `
        Consider the Java method below (treat each numbered comment line as 1 executable statement, 5 statements total, and 4 total branches from the two <code>if</code> statements):
        <pre><code>void process(int x, int y) {
  if (x &gt; 0) {          // S1 (branches T1, F1)
    x = x * 2;          // S2
    if (y &gt; 0) {        // S3 (branches T2, F2)
      y = y * 2;        // S4
    }
  }
  log(x, y);            // S5
}</code></pre>
        (a) Give Statement % and Branch % for test suite <code>{ process(0,0), process(1,1) }</code>.<br>
        (b) Which single extra test input achieves 100% branch coverage?<br>
        (c) Why can a function like <code>if (grade &gt; 90) return true;</code> hit 100% branch coverage and still have a bug?
      `,
      checkpoints: [
        'Statement coverage: 5/5 = 100% (S1, S2, S3, S4, S5 all run)',
        'Branch coverage: 3/4 = 75% (F1 via (0,0), T1 and T2 via (1,1); F2 missed)',
        'Extra test: process(1, 0) (any x > 0, y <= 0) hits F2 for 100% branch coverage',
        'Explains off-by-one boundary bug at grade == 90 missed by non-boundary inputs like 85 & 95'
      ],
      solutionHtml: `
        <ul>
          <li><strong>(a)</strong> <code>process(0,0)</code> hits S1, S5 (F1). <code>process(1,1)</code> hits S1, S2, S3, S4, S5 (T1, T2). Combined: <strong>Statement = 5/5 (100%)</strong>; <strong>Branch = 3/4 (75%)</strong> because F2 (inner <code>y &gt; 0</code> false) never ran.</li>
          <li><strong>(b)</strong> Add <code>process(1, 0)</code> (or any <code>x &gt; 0, y &lt;= 0</code>) to exercise F2 -> 4/4 (100%).</li>
          <li><strong>(c)</strong> Testing <code>85</code> and <code>95</code> covers both branches (100%), yet misses the off-by-one defect at boundary <code>90</code> (<code>&gt;= 90</code> vs <code>&gt; 90</code>).</li>
        </ul>
      `
    },
    {
      id: 'app-08',
      moduleId: 'ch8',
      scope: 'post',
      points: 4,
      title: 'Testability Extraction & Mockito AAA Test',
      boxType: 'lined',
      boxHeightMm: 64,
      prompt: `
        Refactor <code>WeatherController</code> for testability (extracting dependency via constructor interface <code>WeatherApi</code>), then write a JUnit + Mockito test using the <strong>AAA</strong> pattern verifying <code>getSummary("BTR")</code> returns <code>"72F"</code> without hitting the network.
        <pre><code>class WeatherController {
  String handleRequest(HttpRequest req) {
    String city = req.param("city");
    return new LiveWeatherApi().fetchTemp(city) + "F";
  }
}</code></pre>
      `,
      checkpoints: [
        'Extracts pure domain class / constructor injection of WeatherApi interface',
        'Uses mock(WeatherApi.class) and when(api.fetchTemp("BTR")).thenReturn(72)',
        'Follows Arrange -> Act -> Assert with expected value first in assertEquals("72F", res)'
      ],
      solutionHtml: `
        <pre><code>interface WeatherApi { int fetchTemp(String city); }
class WeatherService {
  private final WeatherApi api;
  WeatherService(WeatherApi api) { this.api = api; }
  String getSummary(String city) { return api.fetchTemp(city) + "F"; }
}

@Test
void testGetSummary() {
  // Arrange
  WeatherApi api = mock(WeatherApi.class);
  when(api.fetchTemp("BTR")).thenReturn(72);
  WeatherService svc = new WeatherService(api);
  // Act
  String result = svc.getSummary("BTR");
  // Assert
  assertEquals("72F", result);
}</code></pre>
      `
    },
    {
      id: 'app-09',
      moduleId: 'ch9',
      scope: 'post',
      points: 5,
      title: 'Refactoring Trap, Clones & Immutability',
      boxType: 'lined',
      boxHeightMm: 64,
      prompt: `
        (a) In package <code>p1</code>, class <code>A</code> calls <code>(new B()).m("hi")</code> where <code>B</code> has <code>public void m(Object o)</code> and package-private <code>void m(String s)</code>. A dev moves <code>B</code> to package <code>p2</code>. Does this preserve behavior? Why or why not?<br>
        (b) Rewrite class <code>Wallet</code> below to be <strong>immutable</strong> in Java (or a Java <code>record</code>):
        <pre><code>class Wallet {
  private int cents;
  Wallet(int cents) { this.cents = cents; }
  void add(int amt) { this.cents += amt; }
}</code></pre>
      `,
      checkpoints: [
        'States behavior is NOT preserved (invalid refactoring)',
        'Explains package-private m(String) becomes invisible from p1, so Java silently binds call to public m(Object)',
        'Rewrites Wallet with final class / record, private final cents, and add() returning new Wallet(this.cents + amt)'
      ],
      solutionHtml: `
        <p><strong>(a) Not a valid refactoring:</strong> Moving <code>B</code> to <code>p2</code> hides package-private <code>m(String)</code> from <code>A</code> in <code>p1</code>. Calls to <code>m("hi")</code> silently resolve to <code>public void m(Object)</code> instead, changing runtime behavior.</p>
        <p><strong>(b) Immutable Wallet:</strong></p>
        <pre><code>public final class Wallet {
  private final int cents;
  public Wallet(int cents) { this.cents = cents; }
  public int getCents() { return cents; }
  public Wallet add(int amt) { return new Wallet(this.cents + amt); }
}
// Or: public record Wallet(int cents) {
//   public Wallet add(int amt) { return new Wallet(cents + amt); }
// }</code></pre>
      `
    },
    {
      id: 'app-10',
      moduleId: 'ch10',
      scope: 'post',
      points: 4,
      title: 'DevOps Rollout & AI Verification Plan',
      boxType: 'lined',
      boxHeightMm: 60,
      prompt: `
        Your team uses an AI coding assistant on a Business (Type B) banking app. Describe:<br>
        (a) How you use <strong>Trunk-Based Development + Feature Flags + Canary Releases</strong> to merge an unfinished feature safely and prevent a CrowdStrike-scale outage.<br>
        (b) How the 5-step workflow <code>plan -> test -> implement -> review -> verify</code> prevents <strong>Cognitive Debt</strong> and LLM hallucinations.
      `,
      checkpoints: [
        'TBD merges daily to main behind a disabled Feature Flag (runtime toggle, no merge hell)',
        'Canary rollout enables flag for 5% -> 20% -> 100% while monitoring errors for instant runtime rollback',
        'Defines Cognitive Debt (AI code exceeding human comprehension)',
        'Explains how small-step planning, tests before/alongside code, human diff review, and CI verification catch probabilistic LLM bugs'
      ],
      solutionHtml: `
        <ul>
          <li><strong>(a) DevOps Rollout:</strong> Integrate small daily commits directly to <code>main</code> (TBD) wrapped in a runtime Feature Flag (<code>if (newFeatureEnabled)</code> set <code>false</code>). Enable via Canary Release (5% -> 20% -> 100%) with telemetry; if errors spike, flip the runtime flag off instantly without rebuilding binaries.</li>
          <li><strong>(b) AI Discipline:</strong> LLMs are probabilistic and hallucinate; dumping large unreviewed patches creates Cognitive Debt. Working in baby steps through <code>plan -> test -> implement -> review -> verify</code> forces explicit architecture upfront, tests against specs, human comprehension of every diff, and automated CI checks before merge.</li>
        </ul>
      `
    }
  ]
};
