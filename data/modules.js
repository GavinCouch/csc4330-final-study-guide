export const MODULES = [
  {
    id: 'ch7',
    code: 'Ch 7',
    title: 'Software Architecture',
    scope: 'post',
    summary: 'High-level structure: Layered, Client-Server, MVC/SPA, Monoliths vs Microservices, Message Brokers, Pub/Sub.',
    sections: [
      {
        title: 'Architecture Fundamentals & Linus-Tanenbaum (1992)',
        html: `
          <ul>
            <li><strong>Architecture:</strong> High-level design focusing on packages, modules, subsystems, layers, and services rather than single classes.</li>
            <li><strong>Linus-Tanenbaum Debate (1992):</strong> Tanenbaum argued Minix microkernels (minimal kernel, services in separate processes) beat Linux's monolithic kernel (single executable). Torvalds argued monoliths already worked pragmatically.</li>
            <li><strong>Ken Thompson's Insight & 2009 Outcome:</strong> Monoliths are easier to build initially but turn into a bloated mess as features accumulate. Architectural costs often take years to emerge.</li>
          </ul>
        `
      },
      {
        title: 'Layered, Client-Server & BaaS',
        html: `
          <ul>
            <li><strong>Layered Architecture:</strong> Layer <code>n</code> calls only layer <code>n-1</code>. Enables divide-and-conquer, layer replacement (<code>TCP</code> to <code>UDP</code>), and layer reuse across apps.</li>
            <li><strong>Evolution:</strong> Mainframes (dumb terminals, 1970s) evolved into <strong>Three-Tier</strong> (UI, App Server, DB) and <strong>Two-Tier</strong> (Fat client UI + business logic, DB server).</li>
            <li><strong>BaaS (Backend as a Service):</strong> Modern two-tier variant (e.g., Firebase, Supabase). Speeds up MVPs, but risks <strong>vendor lock-in</strong>, limited backend control, and unpredictable cost scaling.</li>
          </ul>
        `
      },
      {
        title: 'MVC, Web MVC, MPA vs SPA',
        html: `
          <table>
            <thead>
              <tr><th scope="col">Pattern</th><th scope="col">Where logic runs</th><th scope="col">Key traits & examples</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Traditional MVC</strong></td><td>Desktop client (Smalltalk)</td><td>Model (business logic + data), View (displays UI), Controller (input). Multiple UIs can share one Model.</td></tr>
              <tr><td><strong>Web MVC (MPA)</strong></td><td>Server monolith</td><td>Rails, Django, Spring, Laravel. Server renders full HTML per request; simpler stack, lower UI responsiveness.</td></tr>
              <tr><td><strong>SPA</strong></td><td>Browser + backend API</td><td>React, Vue, Svelte. Runs in browser, updates DOM dynamically, calls JSON APIs (Gmail, Figma).</td></tr>
            </tbody>
          </table>
        `
      },
      {
        title: 'Monoliths vs Microservices',
        html: `
          <p><strong>Monolith:</strong> Single OS process. Risk of cross-feature regressions, release code freezes (e.g., freeze 1st, manual QA 2nd to 9th, deploy 10th), single point of failure (Netflix 2008 DB crash), and coarse vertical/horizontal scaling.</p>
          <p><strong>Microservices:</strong> Small enough for one team to own; each service is an independently deployable OS process with separate memory and its <strong>own database</strong> (never share one DB across services).</p>
          <table>
            <thead>
              <tr><th scope="col">Microservices advantages</th><th scope="col">Microservices disadvantages</th></tr>
            </thead>
            <tbody>
              <tr><td>Independent team deployments</td><td>Higher architectural & ops complexity</td></tr>
              <tr><td>Failure isolation (one crash != full outage)</td><td>Harder monitoring, tracing, observability</td></tr>
              <tr><td>Independent horizontal scaling per service</td><td>Network call latency & partial failures</td></tr>
              <tr><td>Polyglot flexibility (languages, DBs)</td><td>Distributed transactions & eventual consistency</td></tr>
            </tbody>
          </table>
          <div class="callout">
            <strong>Rule & Counterexample:</strong> Start with a monolith; migrate gradually via the <strong>Strangler Fig Pattern</strong> (Nubank is a rare day-one exception). Amazon Prime Video moved a video-inspection pipeline <em>back</em> from microservices to a monolith because loading/decoding video once in shared memory beat passing large frames over networks.
          </div>
        `
      },
      {
        title: 'Message-Oriented, Pub/Sub & Anti-Patterns',
        html: `
          <ul>
            <li><strong>Synchronous Call Chain Trap:</strong> If Service 1 calls 14 downstream services synchronously, any delay or crash cascades upstream (temporal coupling).</li>
            <li><strong>Message-Oriented Architecture:</strong> Services communicate asynchronously through a <strong>Message Broker</strong>. Gains <strong>Fault Tolerance</strong> (queued messages wait if a consumer is down) and <strong>Scalability</strong> (add consumer workers).</li>
            <li><strong>Two Decouplings:</strong> <strong>Space decoupling</strong> (services do not know each other's network identity/location) and <strong>Time decoupling</strong> (producer and consumer need not be online simultaneously).</li>
            <li><strong>Publish/Subscribe:</strong> Publishers emit event payloads (e.g., JSON <code>ticket_sale</code>) to topics; multiple interested subscribers react independently.</li>
            <li><strong>Big Ball of Mud:</strong> Anti-pattern where modules depend on each other without architectural constraints or boundaries (e.g., AntennaPod 2020 circular dependencies before remodularization).</li>
          </ul>
        `
      }
    ],
    drills: [
      {
        prompt: 'Classify the architecture for: (a) Excel desktop, (b) X/Twitter frontend, (c) Moodle, (d) Airline ticket event fan-out.',
        answer: '(a) Desktop MVC. (b) SPA calling backend APIs. (c) Server-side Web MVC (MPA). (d) Publish/Subscribe via message broker.'
      }
    ]
  },
  {
    id: 'ch8',
    code: 'Ch 8',
    title: 'Software Testing',
    scope: 'post',
    summary: 'Verification vs validation, AAA & FIRST, flaky tests, statement vs branch coverage traps, testability & Mockito.',
    sections: [
      {
        title: 'Defects, Verification vs Validation & Test Pyramid',
        html: `
          <ul>
            <li><strong>Defect vs Failure:</strong> A <strong>defect (bug)</strong> is a static fault in code (e.g., <code>r * r * r</code> instead of <code>r * r</code>). A <strong>failure</strong> is an incorrect runtime result observed when executed.</li>
            <li><strong>Verification:</strong> "Are we building the product right?" (matches specifications).</li>
            <li><strong>Validation:</strong> "Are we building the right product?" (meets real customer needs).</li>
            <li><strong>Dijkstra's Law:</strong> Testing reveals the <em>presence</em> of bugs, never their <em>absence</em>.</li>
            <li><strong>Test Pyramid:</strong> Broad base of fast, isolated <strong>Unit tests</strong>, middle layer of <strong>Integration tests</strong> (DB/service boundaries), narrow top of slow <strong>End-to-End (E2E)</strong> UI tests.</li>
          </ul>
        `
      },
      {
        title: 'Unit Test Anatomy: AAA & FIRST',
        html: `
          <ul>
            <li><strong>AAA Pattern:</strong> <strong>Arrange</strong> (set up fixture, e.g. <code>@BeforeEach</code>), <strong>Act</strong> (invoke method under test), <strong>Assert</strong> (<code>assertEquals(expected, actual)</code> with expected value first).</li>
            <li><strong>Single Assertion Rule:</strong> Prefer one logical assertion per test so failures pinpoint the exact cause (exception: uniform input/output tables like <code>Strings.repeat</code>).</li>
            <li><strong>Exception Testing Trap:</strong> Code placed after a line expected to throw an exception (e.g., <code>@Test(expected = ...)</code>) is unreachable and never verified.</li>
          </ul>
          <table>
            <thead>
              <tr><th scope="col">FIRST</th><th scope="col">Meaning</th><th scope="col">Common violation</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>F</strong>ast</td><td>Run in milliseconds</td><td>Hitting live network or disk DB in unit tests</td></tr>
              <tr><td><strong>I</strong>ndependent</td><td>Order-invariant</td><td>Shared mutable static/instance field across tests</td></tr>
              <tr><td><strong>R</strong>epeatable</td><td>Deterministic every run</td><td><code>Thread.sleep()</code>, system clock, random seeds</td></tr>
              <tr><td><strong>S</strong>elf-checking</td><td>Automatic green/red</td><td>Printing to console without an assertion</td></tr>
              <tr><td><strong>T</strong>imely</td><td>Written alongside or before code</td><td>Deferring all tests until release week</td></tr>
            </tbody>
          </table>
          <p><strong>Flaky Tests:</strong> Non-deterministic tests that pass and fail with unchanged code. The #1 root cause is <strong>concurrency</strong> (race conditions, async timing, arbitrary sleeps).</p>
        `
      },
      {
        title: 'Statement vs Branch Coverage & Boundary Traps',
        html: `
          <ul>
            <li><strong>Statement Coverage:</strong> <code>executed statements / total statements</code>. Industry minimum ~60% (Google median ~78%). 100% statement coverage does <strong>not</strong> prove bug-free code.</li>
            <li><strong>Branch Coverage:</strong> <code>exercised branches / total branches</code>. Every <code>if</code> has two branches (true and false).</li>
          </ul>
          <div class="code-compare">
            <div class="code-pane">
              <div class="code-label bad">100% Statement, 50% Branch Misses Bug</div>
              <pre><code>double calcDiscount(double price) {
  double d = 0.0;
  if (price > 1000)
    d = 0.1;
  return d; // Missing else: d = 0.05
}</code></pre>
            </div>
            <div class="code-pane">
              <div class="code-label bad">100% Both, Still Misses Boundary Bug</div>
              <pre><code>boolean isScoreA(int grade) {
  if (grade > 90) // Bug: spec says >= 90
    return true;
  else return false;
} // Tests 85 & 95 give 100% coverage, miss 90</code></pre>
            </div>
          </div>
        `
      },
      {
        title: 'Testability, Mocks (Mockito), TDD & Fuzzing',
        html: `
          <ul>
            <li><strong>Testability Extraction:</strong> Coupling logic to HTTP/UI types (e.g., <code>IMCServlet.doGet(req, res)</code>) blocks unit testing. Extract pure domain logic into a plain class (<code>BMIModel.calculateBMI(w, h)</code>).</li>
            <li><strong>Mocks:</strong> Lightweight stand-ins for slow/external dependencies (DB, REST API) so unit tests stay fast and isolated.</li>
            <li><strong>Mockito Syntax:</strong> <code>BookRepository mockRepo = mock(BookRepository.class);</code> then <code>when(mockRepo.search(1234)).thenReturn(SOFTENG);</code>.</li>
            <li><strong>TDD Cycle (XP):</strong> <strong>Red</strong> (write failing test first) -> <strong>Green</strong> (minimal code to pass) -> <strong>Yellow</strong> (refactor cleanly).</li>
            <li><strong>Integration & E2E:</strong> Integration tests wire real components/test DBs (reset state in <code>beforeEach</code>). E2E tools (Cypress/Playwright) use stable attributes like <code>data-cy</code>.</li>
            <li><strong>SQLite Case Study & Fuzzing:</strong> SQLite (~155.8 KLOC) has ~92 MLOC tests (590x) across TCL, TH3, SQL Logic Test (cross-DB comparison), and <strong>Fuzz testing</strong> (random/unexpected inputs to trigger crashes and security bugs).</li>
          </ul>
        `
      }
    ],
    drills: [
      {
        prompt: 'For void f(int x, int y) { if (x > 0) { x=2*x; if (y > 0) { y=2*y; } } } (5 executable lines, 4 branches): what are Statement & Branch coverage for f(0,0) alone vs f(0,0) + f(1,1)?',
        answer: 'f(0,0) alone: Stm 1/5 (20%), Branch 1/4 (25%, only outer false). f(0,0) + f(1,1): Stm 5/5 (100%), Branch 3/4 (75%: outer T/F and inner T exercised; inner F when x>0, y<=0 is unexercised).'
      }
    ]
  },
  {
    id: 'ch9',
    code: 'Ch 9',
    title: 'Refactoring & Code Smells',
    scope: 'post',
    summary: 'Behavior-preserving transforms, preconditions, opportunistic vs planned, Clone Types 1-4, immutability & tech debt.',
    sections: [
      {
        title: 'Refactoring Definition, Catalog & Precondition Traps',
        html: `
          <p><strong>Refactoring:</strong> Code transformations that improve internal maintainability <strong>without changing externally observable behavior</strong>.</p>
          <table>
            <thead>
              <tr><th scope="col">Transform</th><th scope="col">Action & key insight</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Extract Method</strong></td><td>Pull cohesive block into named helper. Promotes reuse, testing isolation, subclass override, recursion.</td></tr>
              <tr><td><strong>Inline Method</strong></td><td>Replace trivial single-use helper call with its body.</td></tr>
              <tr><td><strong>Move / Pull Up / Push Down</strong></td><td>Relocate method to class that owns its data; Pull Up shares in superclass, Push Down specializes in subclass.</td></tr>
              <tr><td><strong>Extract Class</strong></td><td>Split bloated class (e.g., extract <code>Phone(areaCode, number)</code> out of <code>Person</code>).</td></tr>
              <tr><td><strong>Rename</strong></td><td>Most frequent refactoring (<strong>&gt;50%</strong> of all refactorings); clarifies domain intent.</td></tr>
            </tbody>
          </table>
          <div class="callout">
            <strong>Exam Trap (Invalid Refactorings):</strong>
            (1) Moving <code>f()</code> from class <code>C</code> into subclass <code>B extends A</code> when <code>A</code> already defines <code>f()</code> silently overrides <code>A.f()</code> and alters <code>b.f()</code> behavior!
            (2) Moving class <code>B</code> from <code>package1</code> to <code>package2</code> hides package-private <code>m(String)</code>, causing <code>b.m("abc")</code> in <code>package1</code> to bind to <code>public m(Object)</code> instead!
            (3) Pure performance tuning is not refactoring if it degrades clarity or alters observable timing/output contracts.
          </div>
        `
      },
      {
        title: 'Practice, Circular Dependencies & Technical Debt',
        html: `
          <ul>
            <li><strong>Opportunistic vs Planned:</strong> <strong>Opportunistic</strong> (most common, small cleanups during feature/bug work) vs <strong>Planned/Scheduled</strong> (dedicated sprint/session for deep structural problems).</li>
            <li><strong>Kent Beck's Maxim:</strong> "For each desired change, make the change easy (warning: this may be hard), then make the easy change."</li>
            <li><strong>Breaking Circular Dependencies:</strong> When <code>Stock</code> and <code>Dashboard</code> reference each other directly, unit testing <code>updatePrice()</code> triggers Swing dialogs. Introduce <code>StockObserver</code> interface so <code>Stock</code> depends only on the abstraction.</li>
            <li><strong>Technical Debt (Ward Cunningham, 1992):</strong> Long-term maintenance cost of suboptimal design choices (missing tests, code smells, architectural violations, poor docs).</li>
          </ul>
        `
      },
      {
        title: 'Code Smells & Clone Types 1 to 4',
        html: `
          <table>
            <thead>
              <tr><th scope="col">Clone Type</th><th scope="col">Difference from original</th><th scope="col">Example cue</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Type-1</strong></td><td>Whitespace & comments only</td><td>Same tokens, different indentation/comments</td></tr>
              <tr><td><strong>Type-2</strong></td><td>Type-1 + renamed identifiers/literals</td><td><code>fat, i</code> renamed to <code>f, j</code> (SonarQube detects)</td></tr>
              <tr><td><strong>Type-3</strong></td><td>Type-2 + added, deleted, or modified statements</td><td>Extra <code>println(fat)</code> inserted inside loop</td></tr>
              <tr><td><strong>Type-4</strong></td><td>Semantically equivalent, different syntax/algorithm</td><td>Iterative <code>for</code> factorial vs recursive factorial</td></tr>
            </tbody>
          </table>
          <ul>
            <li><strong>Don't DRY Prematurely:</strong> Identical validation on distinct domain entities (<code>set_task_deadline</code> vs <code>set_payment_deadline</code>) that will evolve independently is <em>acceptable duplication</em>.</li>
            <li><strong>Feature Envy:</strong> Method accesses another class's fields/getters more than its own; fix with <strong>Move Method</strong>.</li>
            <li><strong>Global Variables:</strong> Hidden cross-call state makes behavior non-local and hard to reason about.</li>
            <li><strong>Primitive Obsession:</strong> Using raw <code>String</code>/<code>int</code> for ZIP codes, currency, or dates instead of dedicated value types with validation.</li>
            <li><strong>Noise Comments:</strong> Redundant comments restating obvious code ("Don't comment bad code, rewrite it"). Javadoc/docstrings and regex explanations are valid comments.</li>
          </ul>
        `
      },
      {
        title: 'Mutable vs Immutable Objects',
        html: `
          <ul>
            <li><strong>Immutability:</strong> State cannot change after construction. Java <code>String</code> is immutable (<code>s1.toUpperCase()</code> returns a new instance, leaving <code>s1</code> unchanged). C++ <code>std::string</code> is mutable (<code>s[0] = 'c'</code> mutates in place).</li>
            <li><strong>Two Major Benefits:</strong> (1) Safe to pass across methods without aliasing bugs; (2) Thread-safe by construction (no data races, minimal synchronization).</li>
          </ul>
          <div class="code-compare">
            <div class="code-pane">
              <div class="code-label bad">Bad: Mutable Price</div>
              <pre><code>class Price {
  private double value;
  public void increment(double amt) {
    this.value += amt;
  }
}</code></pre>
            </div>
            <div class="code-pane">
              <div class="code-label good">Fix: Immutable Record / Final Class</div>
              <pre><code>public record Price(double value) {
  public Price increment(double amt) {
    return new Price(value + amt);
  }
}</code></pre>
            </div>
          </div>
        `
      }
    ],
    drills: [
      {
        prompt: 'Why is removing dead code (like Meta SCARF deleting 100M+ LOC) considered safe maintenance, and when is renaming a local variable from a to b invalid?',
        answer: 'Dead code removal deletes unreachable symbols so observable behavior is unchanged. Renaming a to b is invalid if b already exists in the same/overlapping scope (name collision or variable shadowing).'
      }
    ]
  },
  {
    id: 'ch10',
    code: 'Ch 10',
    title: 'DevOps & Release Engineering',
    scope: 'post',
    summary: 'Dev+Ops culture, Monorepo vs Multi-repo, Scion, CI & Trunk-Based Dev, Delivery vs Deployment, Feature Flags & Canary.',
    sections: [
      {
        title: 'DevOps Mindset & Version Control Topologies',
        html: `
          <ul>
            <li><strong>DevOps (~2009):</strong> Set of principles and practices bridging Dev and Ops to eliminate blame culture ("It works on my machine" != DevOps) via agile small releases and automation.</li>
            <li><strong>CVCS vs DVCS:</strong> Centralized (SVN/CVS) requires server connectivity for commits/history. Distributed (Git/Mercurial) gives every dev a full local repo for offline commits and fast local branching.</li>
            <li><strong>Monorepo vs Multi-repo:</strong> Multi-repo puts each system in its own repo. <strong>Monorepo</strong> (Google, Meta) puts all systems in one repo: single source of truth, easy code reuse, uniform dependency versions, <strong>atomic multi-system commits</strong>, and large-scale refactoring, at the cost of specialized build/IDE tooling.</li>
            <li><strong>Scion (Anthropic):</strong> Modern CVCS designed for massive monorepos and high volumes of always-online AI agents; executes commits and merges server-side.</li>
          </ul>
        `
      },
      {
        title: 'Continuous Integration & Trunk-Based Development (TBD)',
        html: `
          <ul>
            <li><strong>Merge Hell:</strong> Long-lived feature branches (e.g., 40 days) accumulate diverged edits, causing both compilation breaks and silent logic regressions (e.g., another dev changing markdown formatting inside <code>highlight_text</code>).</li>
            <li><strong>Continuous Integration (CI):</strong> Integrate changes into <code>main</code> frequently (at least daily) backed by automated builds and tests. CI is a team practice, not just having a CI server.</li>
            <li><strong>Trunk-Based Development (TBD):</strong> Developers commit directly to <code>main</code> (trunk) or use very short-lived branches with no separate long-lived <code>develop</code> branch. Minimizes merge conflicts and accelerates security fixes.</li>
          </ul>
        `
      },
      {
        title: 'Continuous Delivery vs Deployment, Feature Flags & Canary',
        html: `
          <table>
            <thead>
              <tr><th scope="col">Practice</th><th scope="col">Release trigger</th><th scope="col">Best-fit systems</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Continuous Deployment</strong></td><td>Fully automatic to production after CI passes</td><td>Web apps & SaaS (fast experimentation, instant rollback)</td></tr>
              <tr><td><strong>Continuous Delivery</strong></td><td>Manual approval gate before production release</td><td>Printer drivers, desktop browsers (Chrome), firmware, regulated releases</td></tr>
            </tbody>
          </table>
          <ul>
            <li><strong>Feature Flags (Toggles):</strong> Runtime conditionals (<code>if (featureX)</code>) hide incomplete features merged onto <code>main</code>. Supports 4 goals: Continuous Deployment, <strong>Canary Releases</strong>, optional feature control, and A/B testing.</li>
            <li><strong>Feature Flags vs <code>#ifdef</code>:</strong> <code>#ifdef</code> is <strong>compile-time</strong> preprocessing (changing a flag requires recompiling and redeploying binaries). Feature flags evaluate at <strong>runtime</strong> (instant toggle/rollback without rebuild).</li>
            <li><strong>Gradual Rollout (Canary Release):</strong> Roll out to 5% -> 20% -> 50% of users or one region first, monitoring errors before global release.</li>
            <li><strong>CrowdStrike Case Study (July 2024):</strong> A malformed security-rule config pushed simultaneously to all Windows hosts crashed 8M+ machines (BSOD). A <strong>Canary Release</strong> would have caught the crash on the first small cohort.</li>
          </ul>
        `
      }
    ],
    drills: [
      {
        prompt: 'Why choose Continuous Delivery over Continuous Deployment for printer drivers?',
        answer: 'Drivers run in OS kernels on external hardware; a defective automatic push can brick user devices and cannot be silently rolled back server-side, so manual validation and staged sign-off are required.'
      }
    ]
  },
  {
    id: 'ai',
    code: 'AI in SE',
    title: 'AI in Software Engineering',
    scope: 'post',
    summary: 'Probabilistic hallucinations, cognitive debt, human-in-the-loop, SWE-bench limits, vibe coding & 5-step AI workflow.',
    sections: [
      {
        title: 'Reality of LLMs & Cognitive Debt',
        html: `
          <ul>
            <li><strong>How LLMs Work:</strong> Probabilistic next-token prediction ("autocomplete with billions of parameters"). Outputs are non-deterministic; <strong>hallucinations and bugs are a feature, not a bug</strong>, so every output must be verified.</li>
            <li><strong>Cognitive Debt:</strong> AI generates code far faster than developers can read, understand, and maintain it, risking unreviewed code entering production.</li>
            <li><strong>Human-in-the-Loop:</strong> Pair with AI in <strong>small (baby) steps</strong> with continuous human review. Developers keep ownership of architecture, design tradeoffs, and correctness.</li>
            <li><strong>SWE-bench Evidence (FSE 2025):</strong> Agentic repair runs 3 phases (<strong>Localization -> Repair -> Patch Validation</strong>); GPT-4o solved only ~32% of SWE-bench Lite, proving autonomous end-to-end engineering is not yet reliable.</li>
          </ul>
        `
      },
      {
        title: 'SE vs Coding, Vibe Coding & Class AI Workflow',
        html: `
          <ul>
            <li><strong>Software Engineering &gt; Coding:</strong> SE resembles managing a 24/7 digital city (architecture, integration, security, growth, teams, clean code), not just generating functions.</li>
            <li><strong>Vibe Coding (Karpathy):</strong> Informal AI-first prompting works well for <strong>Casual Systems (Type C)</strong> and prototypes/MVPs, but breaks down on <strong>Business/Acute systems</strong> requiring auth, payments, privacy, and deployment rigor.</li>
            <li><strong>Job Market Equation:</strong> Productivity gains reduce per-feature effort, while demand for more software, AI-debt remediation, and new AI agent systems creates work.</li>
            <li><strong>Class Structured AI Workflow (11/17 + ECC):</strong> <code>plan -> test -> implement -> review -> verify</code>. Never jump straight to prompting code; plan first, lock tests, implement incrementally, review diffs, and verify all checks pass.</li>
          </ul>
        `
      }
    ],
    drills: [
      {
        prompt: 'Why did Karpathy say coding was the easy part of Vibe Coding MenuGen while making it real was hard?',
        answer: 'Generating UI/feature code is fast, whereas non-coding SE work (authentication, payments, domain setup, security, and reliable deployment) carries real operational risk.'
      }
    ]
  },
  {
    id: 'ch1',
    code: 'Ch 1',
    title: 'SE Foundations & ABC',
    scope: 'pre',
    summary: 'NATO 1968, Brooks 4 essential difficulties, 9 NFRs, Ariane 5, 5 maintenance types, ABC classification & Brooks Law.',
    sections: [
      {
        title: 'Origins & Brooks 4 Essential Difficulties',
        html: `
          <p><strong>1968 NATO Conference:</strong> Coined "Software Engineering" as large systems exceeded ad-hoc programming practices.</p>
          <table>
            <thead>
              <tr><th scope="col">Difficulty (Brooks 1987)</th><th scope="col">Recognition cue</th><th scope="col">Concrete example</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Complexity</strong></td><td>Many interacting states, rules, edge cases</td><td>Pricing combining coupons, membership, stock, tax</td></tr>
              <tr><td><strong>Conformity</strong></td><td>Must fit arbitrary external constraints</td><td>App forced to match registrar's legacy ID schema</td></tr>
              <tr><td><strong>Changeability</strong></td><td>Requirements & environment evolve constantly</td><td>New campus policy invalidates working workflow</td></tr>
              <tr><td><strong>Invisibility</strong></td><td>No single physical view exposes structure</td><td>Control flow, data, and deployment span separate layers</td></tr>
            </tbody>
          </table>
        `
      },
      {
        title: 'Functional vs 9 Non-Functional Requirements (NFRs)',
        html: `
          <p><strong>Functional:</strong> What the system does (features). <strong>Non-functional:</strong> Constraints & quality levels.</p>
          <table>
            <thead>
              <tr><th scope="col">NFR</th><th scope="col">Test / cue</th><th scope="col">NFR</th><th scope="col">Test / cue</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Performance</strong></td><td>Latency / throughput (&lt; 5s)</td><td><strong>Privacy</strong></td><td>Data collection/location limits</td></tr>
              <tr><td><strong>Availability</strong></td><td>Uptime percentage (99.99%)</td><td><strong>Interoperability</strong></td><td>Integrates with external systems</td></tr>
              <tr><td><strong>Capacity</strong></td><td>Scale (1M concurrent users)</td><td><strong>Maintainability</strong></td><td>Fix bugs within 24 hours</td></tr>
              <tr><td><strong>Fault Tolerance</strong></td><td>Survives node/DC failure</td><td><strong>Usability</strong></td><td>Learnability, device ergonomics</td></tr>
              <tr><td><strong>Security</strong></td><td>Encryption, auth, access control</td><td></td><td></td></tr>
            </tbody>
          </table>
        `
      },
      {
        title: 'Failures, Maintenance & ABC System Types',
        html: `
          <ul>
            <li><strong>Ariane 5 (1996):</strong> 64-bit float to 16-bit signed int overflow crashed rocket 30s after launch ($500M loss); prior success did not guarantee safety under new flight profile. <strong>Coldcard (2026):</strong> Firmware bug generated weak wallet seed randomness ($130M+ stolen).</li>
            <li><strong>5 Maintenance Types:</strong> <strong>Corrective</strong> (fix reported bugs), <strong>Adaptive</strong> (new OS/PL/API), <strong>Evolutionary</strong> (new features), <strong>Preventive</strong> (avoid future bugs), <strong>Refactoring</strong> (improve structure, preserve behavior). Maintenance accounts for &gt;80% of lifecycle cost.</li>
            <li><strong>Legacy Systems:</strong> Old tech (e.g., COBOL powering 95% of ATM transactions), costly to maintain, but <strong>legacy != obsolete</strong>.</li>
            <li><strong>Brooks' Law:</strong> Adding developers to a late project makes it even later (onboarding + communication overhead).</li>
          </ul>
          <table>
            <thead>
              <tr><th scope="col">ABC Type (Meyer)</th><th scope="col">Criticality & examples</th><th scope="col">Engineering implication</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>C: Casual</strong></td><td>1-2 devs, low risk (score tracker, vibe coding)</td><td>Bugs tolerable; main risk is over-engineering</td></tr>
              <tr><td><strong>B: Business</strong></td><td>Org-critical (banking, payroll, LMS, CRM)</td><td>Core target of SE practices (tests, git, design, CI)</td></tr>
              <tr><td><strong>A: Acute</strong></td><td>Lives or huge loss at stake (aviation, medical, subway)</td><td>Requires formal assurance & certification</td></tr>
            </tbody>
          </table>
        `
      }
    ],
    drills: [
      {
        prompt: 'A lab-only emission-cheating conditional is requested by a manager. What engineering obligation applies?',
        answer: 'Refuse/escalate: technical feasibility does not override ethical and legal responsibility for harm and deception.'
      }
    ]
  },
  {
    id: 'ch2',
    code: 'Ch 2',
    title: 'Development Processes',
    scope: 'pre',
    summary: 'Waterfall vs Agile, XP values/contracts, Scrum roles/events/velocity trap, Kanban WIP calculation & Spiral/RUP.',
    sections: [
      {
        title: 'Waterfall vs Agile & Extreme Programming (XP)',
        html: `
          <ul>
            <li><strong>Why Waterfall Fails for Software:</strong> Software is abstract and volatile; customers rarely know full requirements up front, and verbose docs rot quickly (BDUF fails).</li>
            <li><strong>Agile Manifesto (2001):</strong> Short iterative increments (e.g., 15 days), frequent user validation, working software, lightweight process. Iterative != Agile (Spiral 6-24m & RUP/CASE are iterative, not agile).</li>
            <li><strong>XP = Values + Principles + Practices:</strong> Values (Communication, Simplicity, Feedback, Courage, Respect, 40-hour week). Principles (Economics, Continuous improvement, Failure happens, Baby steps, Personal responsibility). Practices (Pair/Mob programming, TDD, Refactoring, CI).</li>
            <li><strong>Contracts:</strong> <strong>Closed-Scope</strong> fixes features/price/deadline (under surprises, <strong>quality</strong> gets sacrificed). <strong>Negotiated-Scope</strong> (XP) renews per iteration with customer involvement.</li>
          </ul>
        `
      },
      {
        title: 'Scrum: Roles, Artifacts & Events',
        html: `
          <ul>
            <li><strong>No Hierarchy:</strong> PO does not manage devs; devs decide how much fits in a sprint (1-4 weeks, usually 2).</li>
            <li><strong>Product Owner (PO):</strong> Domain expert; writes, explains, and prioritizes stories in the dynamic <strong>Product Backlog</strong>; defines acceptance tests.</li>
            <li><strong>Scrum Master (SM):</strong> Servant leader; coaches Scrum, removes non-technical impediments (e.g., slow hardware), tracks metrics.</li>
            <li><strong>Events (all time-boxed):</strong> <strong>Sprint Planning</strong> (Pt 1 select stories -> Pt 2 break into <strong>Sprint Backlog</strong> tasks), <strong>Daily Scrum</strong> (15m: yesterday, today, obstacles), <strong>Sprint Review</strong> (demo to PO/stakeholders; approve or return to backlog), <strong>Retrospective</strong> (blameless process improvement).</li>
            <li><strong>Story Points & Velocity Trap:</strong> Fibonacci scale (1, 2, 3, 5, 8, 13) estimates relative size per team. <strong>You CANNOT compare Team A's 24 pts with Team B's 16 pts</strong> because scales are team-specific.</li>
          </ul>
        `
      },
      {
        title: 'Kanban Pull System & WIP Rules',
        html: `
          <ul>
            <li><strong>Kanban vs Scrum:</strong> Pull-based continuous flow; no sprints, no mandatory SM/PO/Review/Retro roles; ideal for mature teams ("Stop starting, start finishing"). Cards can move backward when rework is discovered.</li>
            <li><strong>WIP Counting Rules (Slides 90-98):</strong>
              <ul>
                <li><strong>Specification (WIP):</strong> Stories in progress + number of story rows in <code>ready</code> sub-column.</li>
                <li><strong>Implementation (WIP):</strong> Counts tasks in <code>in progress</code> + <code>ready</code> sub-columns.</li>
                <li><strong>Code Review (WIP):</strong> Counts <strong>only</strong> tasks currently <code>in progress</code> (<code>ready</code> does not count).</li>
              </ul>
            </li>
          </ul>
        `
      }
    ],
    drills: [
      {
        prompt: 'PO firmly demands Story H2 (edit file) be built before H1 (open file). What should devs do?',
        answer: 'Respect PO priority order; implement H2 using a temporary stub/hardcoded fixture for opening a file, then replace the stub when H1 is built.'
      }
    ]
  },
  {
    id: 'ch3',
    code: 'Ch 3',
    title: 'Requirements & MVP',
    scope: 'pre',
    summary: 'User stories (3Cs & INVEST), NFRs in DoD, Acceptance Tests vs DoD, Dogfooding, Use Cases & MVP.',
    sections: [
      {
        title: 'User Stories: 3Cs, INVEST, Acceptance vs DoD',
        html: `
          <ul>
            <li><strong>Format:</strong> <code>As a [user role], I want to [action]</code> (created in Writing Workshop / Inception, defining what software will and will not do).</li>
            <li><strong>3Cs:</strong> <strong>Card</strong> (brief reminder), <strong>Conversation</strong> (PO clarifies details with devs), <strong>Confirmation</strong> (acceptance tests).</li>
            <li><strong>INVEST:</strong> <strong>I</strong>ndependent, <strong>N</strong>egotiable, <strong>V</strong>aluable, <strong>E</strong>stimable, <strong>S</strong>mall, <strong>T</strong>estable.</li>
            <li><strong>Acceptance Tests vs DoD:</strong> <strong>Acceptance tests</strong> verify behavior of <em>one specific story</em> (e.g., submit 2 responses, close form, reject 3rd). <strong>Definition of Done (DoD)</strong> is the <em>team-wide</em> quality gate for every story (coverage &gt;= 80%, linter clean, peer review, UX sign-off) and is where <strong>NFRs</strong> live.</li>
          </ul>
        `
      },
      {
        title: 'Discovery, Use Cases & MVP',
        html: `
          <ul>
            <li><strong>Dogfooding:</strong> Team uses its own product in real context (Uber drivers, Uber Eats cafeteria) to catch real usability bugs.</li>
            <li><strong>Listen, Don't Blindly Build:</strong> Snapchat users asked for "Send All" and disabling likes; Snapchat empathized with the root pressure and invented <em>Stories</em>. Beware <strong>Feature Bloat</strong> (amplified by LLMs).</li>
            <li><strong>Use Cases:</strong> Detailed actor-system interaction specs (<strong>Main Flow + Extensions</strong>). Define system boundaries and requirements, <strong>not algorithms</strong>; rare in agile.</li>
            <li><strong>MVP (Minimum Viable Product):</strong> Used in high-risk, uncertain markets (not well-known domains like a library). Smallest usable product to validate demand; outcomes: <strong>Iterate</strong> (minor tweaks), <strong>Pivot</strong> (major shift), <strong>Give up</strong>, or reach <strong>Product-Market Fit</strong>.</li>
          </ul>
        `
      }
    ],
    drills: [
      {
        prompt: 'Where do performance requirements belong in Scrum: inside one user story card or in the Definition of Done?',
        answer: 'Define NFRs with the PO and enforce them in the Definition of Done (e.g., pass performance code review and load test before any story is marked done).'
      }
    ]
  },
  {
    id: 'ch4',
    code: 'Ch 4',
    title: 'Models, UML & Wireflows',
    scope: 'pre',
    summary: 'Sketch vs blueprint, Class diagrams (associations, multiplicity, inheritance, dependencies), Sequence + loop, Wireflows.',
    sections: [
      {
        title: 'UML Purpose & Class Diagram Notation',
        html: `
          <ul>
            <li><strong>Sketch vs Blueprint:</strong> Course uses UML as a lightweight <strong>Sketch</strong> for <strong>Forward Engineering</strong> (design before coding) and <strong>Reverse Engineering</strong> (documenting legacy code). Static diagrams = structure; Dynamic diagrams = runtime behavior.</li>
          </ul>
          <table>
            <thead>
              <tr><th scope="col">Relationship / Symbol</th><th scope="col">Notation</th><th scope="col">Code cue & rule</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Visibility</strong></td><td><code>-</code> private, <code>+</code> public</td><td><code>- name: String</code> / <code>+ getCourse()</code></td></tr>
              <tr><td><strong>Association</strong></td><td>Solid line (arrow = navigation)</td><td>Class attribute/field (<code>private Phone[] phones</code>)</td></tr>
              <tr><td><strong>Multiplicity</strong></td><td><code>0..1</code>, <code>1</code>, <code>*</code>, <code>0..*</code>, <code>1..*</code>, <code>n</code></td><td>Read from opposite end: A has 1 B -> put <code>1</code> at B's end</td></tr>
              <tr><td><strong>Inheritance</strong></td><td>Solid line, hollow triangle</td><td>Arrow points to superclass (<code>SavingsAccount --|> BankAccount</code>)</td></tr>
              <tr><td><strong>Dependency</strong></td><td>Dashed arrow (<code>--&gt;</code>)</td><td>Local variable, parameter, or static call; <strong>NO multiplicity</strong></td></tr>
            </tbody>
          </table>
        `
      },
      {
        title: 'Sequence Diagrams, Activity Diagrams & Wireflows',
        html: `
          <ul>
            <li><strong>Sequence Diagrams:</strong> Model runtime method calls between object lifelines (top-to-bottom time). Activation bars show active execution; self-calls loop onto own bar. Dashed return arrows may be omitted for <code>void</code> or irrelevant returns. Wrap repeated calls in a <code>loop [condition]</code> frame.</li>
            <li><strong>Activity Diagrams:</strong> Control-token workflow with Initial node, Action boxes, Decision/Merge diamonds, Fork/Join parallel bars, Final node.</li>
            <li><strong>Mobile UI Wireflows (11/3 Lab):</strong> Screen wireframes linked by directional arrows showing exact tap/navigation transitions across the app.</li>
          </ul>
        `
      }
    ],
    drills: [
      {
        prompt: 'Class BankAccount declares a local variable Database db inside save(). What UML relationship connects BankAccount to Database?',
        answer: 'A dashed dependency arrow from BankAccount to Database with NO multiplicity labels.'
      }
    ]
  },
  {
    id: 'ch5',
    code: 'Ch 5',
    title: 'Design Properties & SOLID',
    scope: 'pre',
    summary: '4 properties (Integrity, Info Hiding, Cohesion, Acceptable vs Poor Coupling) & 7 principles (SRP, ISP, DIP, Comp, Demeter, OCP, LSP).',
    sections: [
      {
        title: 'Four Core Design Properties',
        html: `
          <table>
            <thead>
              <tr><th scope="col">Property</th><th scope="col">Core rule</th><th scope="col">Violation cue</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Conceptual Integrity</strong></td><td>Consistent UI, naming, and tech choices (Brooks)</td><td>Mixed <code>total_note</code> vs <code>averageNote</code>; moving Exit button</td></tr>
              <tr><td><strong>Information Hiding</strong></td><td>Hide volatile details behind small stable interface (Parnas / Meyer iceberg)</td><td><code>public Hashtable vehicles</code> mutated directly by callers</td></tr>
              <tr><td><strong>Cohesion</strong></td><td>One clear, focused responsibility per module/class</td><td><code>sin_or_cos(x, op)</code> or <code>ParkingLot</code> storing manager SSN</td></tr>
              <tr><td><strong>Coupling</strong></td><td>Minimize <strong>poor</strong> coupling, not all coupling</td><td>Two classes bypass interfaces by sharing raw file <code>file1.db</code> (evolutionary/logical coupling)</td></tr>
            </tbody>
          </table>
        `
      },
      {
        title: 'Seven Design Principles (SOLID + Composition + Demeter)',
        html: `
          <table>
            <thead>
              <tr><th scope="col">Principle</th><th scope="col">Rule</th><th scope="col">Fix / Trap</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>SRP</strong></td><td>One responsibility / one reason to change</td><td>Separate <code>Course</code> calculation from <code>Console</code> printing</td></tr>
              <tr><td><strong>ISP</strong></td><td>Small interfaces tailored to specific clients</td><td>Split fat <code>Account</code> into <code>SavingsAccount</code> + <code>SalaryAccount</code></td></tr>
              <tr><td><strong>DIP</strong></td><td>Prefer interfaces to concrete classes</td><td><code>RemoteControl</code> depends on <code>TVGeneric</code>, not <code>TVSamsung</code></td></tr>
              <tr><td><strong>Composition &gt; Inheritance</strong></td><td>Prefer <code>has-a</code> over <code>is-a</code></td><td>Avoid deep fragile hierarchies when association suffices</td></tr>
              <tr><td><strong>Law of Demeter</strong></td><td>Only call: self, param, local <code>new</code>, own field</td><td>Ban <code>a.getB().getC().do()</code> (fluent <code>.map().filter()</code> OK)</td></tr>
              <tr><td><strong>Open/Closed (OCP)</strong></td><td>Open for extension, closed for modification</td><td>Pass strategy/comparator lambda: <code>Collections.sort(list, cmp)</code></td></tr>
              <tr><td><strong>Liskov Substitution (LSP)</strong></td><td>Subclass must preserve superclass expected behavior</td><td><code>BasicRemote(5m)</code> & <code>FastCalculator</code> narrower range violate LSP</td></tr>
            </tbody>
          </table>
        `
      }
    ],
    drills: [
      {
        prompt: 'Calculator.isPrime(n) supports 0 <= n < 10000. Subclass FastCalculator supports 1000 <= n < 9000. What SOLID principle is violated?',
        answer: 'Liskov Substitution Principle (LSP): FastCalculator strengthens preconditions (narrower input range) and breaks callers expecting Calculator behavior.'
      }
    ]
  },
  {
    id: 'ch6',
    code: 'Ch 6',
    title: 'Design Patterns (All 10)',
    scope: 'pre',
    summary: 'Factory, Singleton, Proxy, Adapter, Facade, Decorator, Strategy, Observer, Template Method & Visitor (double dispatch).',
    sections: [
      {
        title: 'All 10 Assigned GoF Patterns & Patternitis',
        html: `
          <p><strong>Design Patterns:</strong> Reusable Context -> Problem -> Solution blueprints + shared team vocabulary. Avoid <strong>Patternitis</strong> (adding pattern classes when change is unlikely).</p>
          <table>
            <thead>
              <tr><th scope="col">Pattern</th><th scope="col">Intent & course example</th><th scope="col">Key design trade-off</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>1. Factory</strong></td><td>Static method centralizes object creation (<code>ChannelFactory.create()</code>)</td><td>Swap <code>TCPChannel</code> to <code>UDPChannel</code> in one spot</td></tr>
              <tr><td><strong>2. Singleton</strong></td><td>Private constructor + static <code>getInstance()</code> (<code>Logger</code>)</td><td>Global state, hard to test; lazy <code>if (instance == null)</code> is thread-unsafe</td></tr>
              <tr><td><strong>3. Proxy</strong></td><td>Same interface, sits in front of target (<code>BookSearchProxy</code> cache)</td><td>Adds caching/auth/logging without touching target (OCP, Cohesion)</td></tr>
              <tr><td><strong>4. Adapter</strong></td><td>Translates incompatible Adaptee to Target (<code>SamsungProjectorAdapter</code>)</td><td>Unifies vendor drivers without modifying driver code (DIP, OCP)</td></tr>
              <tr><td><strong>5. Facade</strong></td><td>Simple entry over complex subsystem (<code>Interpreter.eval()</code>)</td><td>Reduces client coupling; bloated Facade violates SRP</td></tr>
              <tr><td><strong>6. Decorator</strong></td><td>Wraps object via composition to stack features (<code>BufferChannel(ZipChannel(TCPChannel))</code>)</td><td>Avoids combinatorial subclass explosion</td></tr>
              <tr><td><strong>7. Strategy</strong></td><td>Swappable algorithm family (<code>MyList.setSortStrategy</code>)</td><td>Extends sorting without editing <code>MyList</code> (OCP)</td></tr>
              <tr><td><strong>8. Observer</strong></td><td>1-to-many Subject notifies Observers (<code>Temperature</code> -> <code>Thermometer</code>)</td><td>Keeps domain model decoupled from UI</td></tr>
              <tr><td><strong>9. Template Method</strong></td><td>Base class defines skeleton (<code>Employee.calculateNetSalary()</code>); subclasses override steps</td><td>Powers <strong>Inversion of Control</strong> in frameworks ("framework calls you")</td></tr>
              <tr><td><strong>10. Visitor</strong></td><td>Adds operations to hierarchy via <strong>Double Dispatch</strong> (<code>vehicle.accept(v)</code> -> <code>v.visit(this)</code>)</td><td>Easy to add ops (OCP), hard to add new element subclasses; weakens info hiding</td></tr>
            </tbody>
          </table>
        `
      },
      {
        title: 'Visitor Double Dispatch & Pattern Disambiguation',
        html: `
          <ul>
            <li><strong>Why Visitor Needs Double Dispatch:</strong> Java resolves overloaded <code>visitor.visit(vehicle)</code> by static type at compile time (single dispatch). Calling <code>vehicle.accept(visitor)</code> dispatches dynamically on <code>vehicle</code>'s runtime class first, then <code>visitor.visit(this)</code> knows the concrete static type of <code>this</code> and dispatches on <code>visitor</code>.</li>
            <li><strong>Proxy vs Adapter vs Decorator vs Facade:</strong> <strong>Proxy</strong> keeps the <em>same</em> interface for access/caching; <strong>Adapter</strong> <em>changes</em> an incompatible interface; <strong>Decorator</strong> <em>stacks</em> dynamic behaviors; <strong>Facade</strong> <em>simplifies</em> a multi-class subsystem.</li>
          </ul>
        `
      }
    ],
    drills: [
      {
        prompt: 'Why is the basic lazy Logger.getInstance() shown in class unsafe in multithreaded programs?',
        answer: 'Two threads can both evaluate (instance == null) as true simultaneously and each construct a separate Logger instance, violating the single-instance invariant.'
      }
    ]
  },
  {
    id: 'labs',
    code: 'Labs & Craft',
    title: 'Git, CI, Usability, Mobile & Kata',
    scope: 'pre',
    summary: 'Git 3 areas, Branching strategies, GitHub Actions, Flutter tests, NN/g 10 Heuristics, Android APK/AAB & 7-step Kata.',
    sections: [
      {
        title: 'Git 3 Areas, Commands & Branching Strategies',
        html: `
          <ul>
            <li><strong>3 Local Areas:</strong> <strong>Working Directory</strong> -> (<code>git add</code>) -> <strong>Index / Staging Area</strong> -> (<code>git commit</code>) -> <strong>Local Repository</strong> -> (<code>git push</code>) -> Remote.</li>
            <li><strong>Staging Trap:</strong> <code>git add file1</code> snapshots <code>file1</code> at add-time. Modifying <code>file1</code> afterward and running <code>git commit</code> commits the <em>older staged snapshot</em> unless you re-add or use <code>git commit -a</code> (which still skips brand-new untracked files).</li>
            <li><strong>Syncing:</strong> <code>git pull</code> = <code>git fetch</code> (downloads remote commits/refs) + <code>git merge</code> (integrates into working branch).</li>
            <li><strong>Branching Models:</strong> <strong>Trunk-Based Development</strong> (commit directly or via tiny branches to <code>main</code>) vs <strong>GitFlow</strong> (<code>main</code>, <code>develop</code>, <code>feature/*</code>, <code>release/*</code>, <code>hotfix/*</code>; better for scheduled versioned software releases).</li>
          </ul>
        `
      },
      {
        title: 'GitHub Actions CI, Flutter Testing & Mobile Deployment',
        html: `
          <ul>
            <li><strong>GitHub Actions:</strong> YAML workflow triggered on <code>push</code> / <code>pull_request</code> runs checkout, SDK setup, automated tests, and build verification automatically.</li>
            <li><strong>Flutter Tests:</strong> <strong>Unit tests</strong> test pure Dart functions/classes with <code>expect(actual, expected)</code>. <strong>Widget tests</strong> use <code>testWidgets</code>, <code>tester.pumpWidget()</code>, <code>tester.tap()</code>, <code>tester.pump()</code>, and <code>find.text()</code>.</li>
            <li><strong>Android Deployment & Testing:</strong> <strong>APK</strong> (direct install / sideloading) vs <strong>AAB</strong> (Android App Bundle required for Play Store). Real-device testing addresses fragmentation (OS versions, OEM skins, screen sizes), network throttling, permissions, and sensors.</li>
            <li><strong>7-Step Development Kata:</strong> <code>1. Task -> 2. Checkout -> 3. Work -> 4. Testing -> 5. Checkin -> 6. Validation -> 7. Closing</code>.</li>
          </ul>
        `
      },
      {
        title: 'NN/g 10 Usability Heuristics (Peer Review Checklist)',
        html: `
          <table>
            <thead>
              <tr><th scope="col">#</th><th scope="col">Heuristic</th><th scope="col">Practical UI check</th></tr>
            </thead>
            <tbody>
              <tr><td>1</td><td><strong>Visibility of system status</strong></td><td>Show loading spinners, upload progress, active state immediately</td></tr>
              <tr><td>2</td><td><strong>Match system & real world</strong></td><td>Use plain user language, not internal DB/API jargon</td></tr>
              <tr><td>3</td><td><strong>User control & freedom</strong></td><td>Provide clear Undo, Cancel, and Back exits from unwanted states</td></tr>
              <tr><td>4</td><td><strong>Consistency & standards</strong></td><td>Same button placement, labels, and icons across every screen</td></tr>
              <tr><td>5</td><td><strong>Error prevention</strong></td><td>Confirm destructive deletes; disable invalid form submits</td></tr>
              <tr><td>6</td><td><strong>Recognition rather than recall</strong></td><td>Keep options/history visible instead of making users memorize</td></tr>
              <tr><td>7</td><td><strong>Flexibility & efficiency of use</strong></td><td>Shortcuts or defaults for power users without cluttering novices</td></tr>
              <tr><td>8</td><td><strong>Aesthetic & minimalist design</strong></td><td>Cut irrelevant info that competes with the primary task</td></tr>
              <tr><td>9</td><td><strong>Recover from errors</strong></td><td>Plain-language error + exact step to fix it (no raw stack traces)</td></tr>
              <tr><td>10</td><td><strong>Help & documentation</strong></td><td>Concise, searchable task help when needed</td></tr>
            </tbody>
          </table>
        `
      }
    ],
    drills: [
      {
        prompt: 'You create new_file.dart, never run git add, and run git commit -a -m "add file". What happens?',
        answer: 'Nothing new is committed for new_file.dart: git commit -a only auto-stages tracked files, never untracked files.'
      }
    ]
  }
];
