export const DIAGRAMS = [
  {
    id: 'uml-class',
    title: 'UML Class Diagram Notation',
    chapter: 'Ch 4',
    checklist: [
      'Put - for private and + for public members inside the 3-part class box (Name | Attributes | Methods).',
      'Read multiplicity from the opposite end: "A BankAccount has 1 Customer" puts 1 on the Customer end.',
      'Use a dashed arrow (no multiplicity!) for local-variable or parameter dependencies; hollow triangle for inheritance.'
    ],
    svg: `
      <svg class="diagram-svg" role="img" viewBox="0 0 760 280" xmlns="http://www.w3.org/2000/svg">
        <title>UML Class Diagram relationships: association with multiplicity, inheritance, and dependency</title>
        <defs>
          <marker id="arrow-open" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto">
            <path d="M1,1 L9,5 L1,9" fill="none" stroke="currentColor" stroke-width="1.5"/>
          </marker>
          <marker id="arrow-inh" viewBox="0 0 12 12" refX="11" refY="6" markerWidth="10" markerHeight="10" orient="auto">
            <path d="M1,1 L11,6 L1,11 Z" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
          </marker>
        </defs>
        <g font-family="Inter, sans-serif" font-size="13" fill="currentColor">
          <!-- Customer Box -->
          <rect x="20" y="30" width="170" height="88" rx="4" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
          <line x1="20" y1="60" x2="190" y2="60" stroke="currentColor" stroke-width="1.2"/>
          <line x1="20" y1="88" x2="190" y2="88" stroke="currentColor" stroke-width="1.2"/>
          <text x="105" y="50" text-anchor="middle" font-weight="700">Customer</text>
          <text x="30" y="79" font-family="JetBrains Mono, monospace" font-size="12">- name: String</text>
          <text x="30" y="108" font-family="JetBrains Mono, monospace" font-size="12">+ getAccounts()</text>

          <!-- BankAccount Box -->
          <rect x="300" y="25" width="190" height="96" rx="4" fill="var(--surface-card)" stroke="var(--primary)" stroke-width="2"/>
          <line x1="300" y1="55" x2="490" y2="55" stroke="var(--primary)" stroke-width="1.2"/>
          <line x1="300" y1="88" x2="490" y2="88" stroke="var(--primary)" stroke-width="1.2"/>
          <text x="395" y="45" text-anchor="middle" font-weight="700" fill="var(--primary)">BankAccount</text>
          <text x="310" y="76" font-family="JetBrains Mono, monospace" font-size="12">- balance: double</text>
          <text x="310" y="109" font-family="JetBrains Mono, monospace" font-size="12">+ deposit(amt)</text>

          <!-- Bidirectional Association -->
          <line x1="190" y1="74" x2="300" y2="74" stroke="currentColor" stroke-width="1.5"/>
          <text x="200" y="64" font-family="JetBrains Mono, monospace" font-size="12">1</text>
          <text x="272" y="64" font-family="JetBrains Mono, monospace" font-size="12">1..*</text>
          <text x="245" y="94" text-anchor="middle" font-size="11" fill="var(--on-surface-muted)">Association</text>

          <!-- Database Box (Dependency) -->
          <rect x="575" y="38" width="160" height="72" rx="4" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
          <line x1="575" y1="68" x2="735" y2="68" stroke="currentColor" stroke-width="1.2"/>
          <text x="655" y="58" text-anchor="middle" font-weight="700">Database</text>
          <text x="585" y="93" font-family="JetBrains Mono, monospace" font-size="12">+ save(acc)</text>

          <!-- Dashed Dependency -->
          <line x1="490" y1="74" x2="572" y2="74" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5,4" marker-end="url(#arrow-open)"/>
          <text x="532" y="62" text-anchor="middle" font-size="11" fill="var(--on-surface-muted)">uses (no mult)</text>

          <!-- Subclasses -->
          <rect x="205" y="195" width="165" height="58" rx="4" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
          <text x="287" y="220" text-anchor="middle" font-weight="700">SavingsAccount</text>
          <text x="218" y="242" font-family="JetBrains Mono, monospace" font-size="12">+ addInterest()</text>

          <rect x="420" y="195" width="165" height="58" rx="4" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
          <text x="502" y="220" text-anchor="middle" font-weight="700">SalaryAccount</text>
          <text x="433" y="242" font-family="JetBrains Mono, monospace" font-size="12">+ getEmployer()</text>

          <!-- Inheritance Arrows -->
          <polyline points="287,195 287,158 395,158 395,123" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#arrow-inh)"/>
          <polyline points="502,195 502,158 395,158" fill="none" stroke="currentColor" stroke-width="1.5"/>
          <text x="395" y="176" text-anchor="middle" font-size="11" fill="var(--on-surface-muted)">Inheritance (is-a)</text>
        </g>
      </svg>
    `
  },
  {
    id: 'uml-sequence',
    title: 'UML Sequence Diagram & Loop Frame',
    chapter: 'Ch 4',
    checklist: [
      'Place object participants across the top (:Order, :OrderLine) with vertical dashed lifelines below.',
      'Draw vertical activation rectangles while a method runs; use solid arrows for calls, dashed arrows for returns.',
      'Enclose repeated calls (such as iterating order lines) inside a labeled loop [for each item] box.'
    ],
    svg: `
      <svg class="diagram-svg" role="img" viewBox="0 0 760 290" xmlns="http://www.w3.org/2000/svg">
        <title>UML Sequence Diagram showing object lifelines, activation bars, loop frame, and return arrow</title>
        <defs>
          <marker id="seq-call" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M1,1 L9,5 L1,9 Z" fill="currentColor"/>
          </marker>
          <marker id="seq-ret" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M1,1 L9,5 L1,9" fill="none" stroke="currentColor" stroke-width="1.5"/>
          </marker>
        </defs>
        <g font-family="Inter, sans-serif" font-size="13" fill="currentColor">
          <!-- Participants -->
          <rect x="40" y="18" width="120" height="36" rx="4" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
          <text x="100" y="41" text-anchor="middle" font-weight="600">:CheckoutUI</text>

          <rect x="290" y="18" width="130" height="36" rx="4" fill="var(--surface-card)" stroke="var(--primary)" stroke-width="2"/>
          <text x="355" y="41" text-anchor="middle" font-weight="700" fill="var(--primary)">:Order</text>

          <rect x="555" y="18" width="145" height="36" rx="4" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
          <text x="627" y="41" text-anchor="middle" font-weight="600">:OrderLine</text>

          <!-- Lifelines -->
          <line x1="100" y1="54" x2="100" y2="270" stroke="currentColor" stroke-dasharray="5,5" stroke-width="1.2"/>
          <line x1="355" y1="54" x2="355" y2="270" stroke="currentColor" stroke-dasharray="5,5" stroke-width="1.2"/>
          <line x1="627" y1="54" x2="627" y2="270" stroke="currentColor" stroke-dasharray="5,5" stroke-width="1.2"/>

          <!-- Activation Bars -->
          <rect x="94" y="75" width="12" height="175" fill="var(--surface-subtle)" stroke="currentColor" stroke-width="1.2"/>
          <rect x="349" y="88" width="12" height="145" fill="var(--surface-subtle)" stroke="var(--primary)" stroke-width="1.5"/>
          <rect x="621" y="140" width="12" height="54" fill="var(--surface-subtle)" stroke="currentColor" stroke-width="1.2"/>

          <!-- Call 1 -->
          <line x1="106" y1="90" x2="346" y2="90" stroke="currentColor" stroke-width="1.5" marker-end="url(#seq-call)"/>
          <text x="225" y="82" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12">calcTotal()</text>

          <!-- Loop Box -->
          <rect x="275" y="114" width="390" height="96" rx="4" fill="none" stroke="var(--primary)" stroke-width="1.4"/>
          <rect x="275" y="114" width="165" height="22" fill="var(--surface-subtle)" stroke="var(--primary)" stroke-width="1.2"/>
          <text x="283" y="129" font-family="JetBrains Mono, monospace" font-size="11" font-weight="600" fill="var(--primary)">loop [for each line]</text>

          <!-- Call inside loop -->
          <line x1="361" y1="150" x2="618" y2="150" stroke="currentColor" stroke-width="1.5" marker-end="url(#seq-call)"/>
          <text x="490" y="143" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12">getSubtotal()</text>

          <!-- Return inside loop -->
          <line x1="621" y1="184" x2="364" y2="184" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,3" marker-end="url(#seq-ret)"/>
          <text x="490" y="177" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="var(--on-surface-muted)">subtotal</text>

          <!-- Final Return -->
          <line x1="349" y1="230" x2="109" y2="230" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,3" marker-end="url(#seq-ret)"/>
          <text x="225" y="222" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="var(--on-surface-muted)">total</text>
        </g>
      </svg>
    `
  },
  {
    id: 'mobile-wireflow',
    title: 'Mobile UI Wireflow (11/3 Lab)',
    chapter: 'Ch 4 & Usability',
    checklist: [
      'Draw distinct wireframe screens with visible controls (buttons, inputs, nav icons) rather than empty boxes.',
      'Connect the exact triggering UI control to its target screen with labeled directional arrows.',
      'Include back/cancel exits (User Control & Freedom) and loading/confirmation states (Visibility of Status).'
    ],
    svg: `
      <svg class="diagram-svg" role="img" viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg">
        <title>Four-screen mobile UI wireflow with directional tap transitions</title>
        <defs>
          <marker id="wf-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M1,1 L9,5 L1,9 Z" fill="var(--primary)"/>
          </marker>
        </defs>
        <g font-family="Inter, sans-serif" font-size="12" fill="currentColor">
          <!-- Screen 1 -->
          <rect x="20" y="24" width="135" height="202" rx="12" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
          <text x="87" y="48" text-anchor="middle" font-weight="700">1. Sign In</text>
          <rect x="35" y="70" width="105" height="24" rx="4" fill="var(--surface-subtle)" stroke="var(--border)"/>
          <text x="43" y="86" font-size="11" fill="var(--on-surface-muted)">Email</text>
          <rect x="35" y="102" width="105" height="24" rx="4" fill="var(--surface-subtle)" stroke="var(--border)"/>
          <text x="43" y="118" font-size="11" fill="var(--on-surface-muted)">Password</text>
          <rect x="35" y="146" width="105" height="28" rx="4" fill="var(--primary)"/>
          <text x="87" y="164" text-anchor="middle" fill="#FFFFFF" font-weight="600">Continue</text>

          <!-- Screen 2 -->
          <rect x="215" y="24" width="135" height="202" rx="12" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
          <text x="282" y="48" text-anchor="middle" font-weight="700">2. Home Feed</text>
          <rect x="230" y="66" width="105" height="32" rx="4" fill="var(--surface-subtle)" stroke="var(--border)"/>
          <text x="240" y="86" font-size="11">Item A  $14</text>
          <rect x="230" y="106" width="105" height="32" rx="4" fill="var(--surface-subtle)" stroke="var(--border)"/>
          <text x="240" y="126" font-size="11">Item B  $22</text>
          <rect x="230" y="170" width="105" height="28" rx="4" fill="none" stroke="var(--primary)" stroke-width="1.5"/>
          <text x="282" y="188" text-anchor="middle" fill="var(--primary)" font-weight="600">+ Add New</text>

          <!-- Screen 3 -->
          <rect x="410" y="24" width="135" height="202" rx="12" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
          <text x="477" y="48" text-anchor="middle" font-weight="700">3. Detail</text>
          <text x="425" y="78" font-size="11" fill="var(--on-surface-muted)">&lt; Back</text>
          <rect x="425" y="92" width="105" height="46" rx="4" fill="var(--surface-subtle)" stroke="var(--border)"/>
          <text x="435" y="118" font-size="11">Summary & Qty</text>
          <rect x="425" y="156" width="105" height="28" rx="4" fill="var(--primary)"/>
          <text x="477" y="174" text-anchor="middle" fill="#FFFFFF" font-weight="600">Submit</text>

          <!-- Screen 4 -->
          <rect x="605" y="24" width="135" height="202" rx="12" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
          <text x="672" y="48" text-anchor="middle" font-weight="700">4. Confirmed</text>
          <circle cx="672" cy="108" r="22" fill="var(--surface-subtle)" stroke="var(--success)" stroke-width="2"/>
          <text x="672" y="113" text-anchor="middle" font-weight="700" fill="var(--success)">OK</text>
          <text x="672" y="150" text-anchor="middle" font-size="11" fill="var(--on-surface-muted)">Receipt #402</text>
          <rect x="620" y="172" width="105" height="26" rx="4" fill="none" stroke="currentColor"/>
          <text x="672" y="189" text-anchor="middle" font-size="11">Done</text>

          <!-- Arrows -->
          <line x1="140" y1="160" x2="212" y2="110" stroke="var(--primary)" stroke-width="2" marker-end="url(#wf-arrow)"/>
          <line x1="335" y1="82" x2="407" y2="82" stroke="var(--primary)" stroke-width="2" marker-end="url(#wf-arrow)"/>
          <line x1="530" y1="170" x2="602" y2="120" stroke="var(--primary)" stroke-width="2" marker-end="url(#wf-arrow)"/>
          <path d="M 672 204 L 672 238 L 282 238 L 282 228" fill="none" stroke="var(--primary)" stroke-width="1.6" stroke-dasharray="4,3" marker-end="url(#wf-arrow)"/>
        </g>
      </svg>
    `
  },
  {
    id: 'backend-arch',
    title: 'Monolith vs Microservices vs Message Broker',
    chapter: 'Ch 7',
    checklist: [
      'Show one OS process box enclosing modules in a Monolith vs separate OS process boxes in Microservices.',
      'Always give each Microservice its own separate database cylinder (no shared DB across microservices).',
      'Draw a central Message Broker queue between Producers and Consumers to illustrate space & time decoupling.'
    ],
    svg: `
      <svg class="diagram-svg" role="img" viewBox="0 0 760 250" xmlns="http://www.w3.org/2000/svg">
        <title>Comparison of Monolith, Microservices with isolated databases, and Message-Oriented Broker</title>
        <defs>
          <marker id="arch-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M1,1 L9,5 L1,9 Z" fill="var(--primary)"/>
          </marker>
        </defs>
        <g font-family="Inter, sans-serif" font-size="12" fill="currentColor">
          <!-- Monolith -->
          <text x="105" y="24" text-anchor="middle" font-weight="700" font-size="13">Monolith (1 Process)</text>
          <rect x="20" y="38" width="170" height="130" rx="6" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
          <rect x="35" y="54" width="140" height="28" rx="4" fill="var(--surface-subtle)" stroke="var(--border)"/>
          <text x="105" y="72" text-anchor="middle">Users Module</text>
          <rect x="35" y="90" width="140" height="28" rx="4" fill="var(--surface-subtle)" stroke="var(--border)"/>
          <text x="105" y="108" text-anchor="middle">Orders Module</text>
          <rect x="35" y="126" width="140" height="28" rx="4" fill="var(--surface-subtle)" stroke="var(--border)"/>
          <text x="105" y="144" text-anchor="middle">Billing Module</text>
          <line x1="105" y1="168" x2="105" y2="195" stroke="currentColor" stroke-width="1.5"/>
          <rect x="55" y="195" width="100" height="32" rx="10" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
          <text x="105" y="215" text-anchor="middle" font-weight="600">Shared DB</text>

          <!-- Microservices -->
          <text x="370" y="24" text-anchor="middle" font-weight="700" font-size="13">Microservices (N Processes)</text>
          <rect x="235" y="45" width="120" height="52" rx="6" fill="var(--surface-card)" stroke="var(--primary)" stroke-width="1.8"/>
          <text x="295" y="68" text-anchor="middle" font-weight="600">Users Svc</text>
          <text x="295" y="86" text-anchor="middle" font-size="11" fill="var(--on-surface-muted)">OS Process 1</text>
          <line x1="295" y1="97" x2="295" y2="125" stroke="var(--primary)" stroke-width="1.5"/>
          <rect x="255" y="125" width="80" height="30" rx="10" fill="var(--surface-card)" stroke="var(--primary)" stroke-width="1.4"/>
          <text x="295" y="144" text-anchor="middle" font-size="11">Users DB</text>

          <rect x="385" y="45" width="120" height="52" rx="6" fill="var(--surface-card)" stroke="var(--primary)" stroke-width="1.8"/>
          <text x="445" y="68" text-anchor="middle" font-weight="600">Orders Svc</text>
          <text x="445" y="86" text-anchor="middle" font-size="11" fill="var(--on-surface-muted)">OS Process 2</text>
          <line x1="445" y1="97" x2="445" y2="125" stroke="var(--primary)" stroke-width="1.5"/>
          <rect x="405" y="125" width="80" height="30" rx="10" fill="var(--surface-card)" stroke="var(--primary)" stroke-width="1.4"/>
          <text x="445" y="144" text-anchor="middle" font-size="11">Orders DB</text>
          <text x="370" y="185" text-anchor="middle" font-size="11" fill="var(--on-surface-muted)">Isolated DB + independent deploy</text>

          <!-- Message Broker -->
          <text x="645" y="24" text-anchor="middle" font-weight="700" font-size="13">Async Broker</text>
          <rect x="550" y="46" width="85" height="36" rx="4" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
          <text x="592" y="68" text-anchor="middle">Producer</text>
          <rect x="550" y="108" width="190" height="44" rx="6" fill="var(--surface-subtle)" stroke="var(--primary)" stroke-width="1.8"/>
          <text x="645" y="134" text-anchor="middle" font-weight="700" fill="var(--primary)">Message Broker [Queue]</text>
          <rect x="550" y="180" width="85" height="36" rx="4" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
          <text x="592" y="202" text-anchor="middle">Worker A</text>
          <rect x="655" y="180" width="85" height="36" rx="4" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
          <text x="697" y="202" text-anchor="middle">Worker B</text>
          <line x1="592" y1="82" x2="592" y2="105" stroke="var(--primary)" stroke-width="1.8" marker-end="url(#arch-arr)"/>
          <line x1="592" y1="152" x2="592" y2="177" stroke="var(--primary)" stroke-width="1.8" marker-end="url(#arch-arr)"/>
          <line x1="697" y1="152" x2="697" y2="177" stroke="var(--primary)" stroke-width="1.8" marker-end="url(#arch-arr)"/>
        </g>
      </svg>
    `
  },
  {
    id: 'layered-mvc',
    title: 'Layered Stack & MVC',
    chapter: 'Ch 7',
    checklist: [
      'In Layered Architecture, draw strict downward arrows only from Layer n to Layer n-1.',
      'In MVC, separate View (render UI), Controller (handle input/routes), and Model (domain logic + data).',
      'Label whether the system runs as Desktop MVC, Web MVC (server HTML), or SPA (browser JS + JSON API).'
    ],
    svg: `
      <svg class="diagram-svg" role="img" viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
        <title>Layered Architecture stack and MVC triad</title>
        <defs>
          <marker id="mvc-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M1,1 L9,5 L1,9 Z" fill="var(--primary)"/>
          </marker>
        </defs>
        <g font-family="Inter, sans-serif" font-size="13" fill="currentColor">
          <text x="155" y="24" text-anchor="middle" font-weight="700">Layered (Layer n uses n-1)</text>
          <rect x="40" y="40" width="230" height="36" rx="4" fill="var(--surface-card)" stroke="var(--primary)" stroke-width="1.6"/>
          <text x="155" y="63" text-anchor="middle" font-weight="600">Layer 3: Application / HTTP</text>
          <rect x="40" y="92" width="230" height="36" rx="4" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.4"/>
          <text x="155" y="115" text-anchor="middle">Layer 2: Transport (TCP / UDP)</text>
          <rect x="40" y="144" width="230" height="36" rx="4" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.4"/>
          <text x="155" y="167" text-anchor="middle">Layer 1: Network / Physical</text>
          <line x1="155" y1="76" x2="155" y2="89" stroke="var(--primary)" stroke-width="1.8" marker-end="url(#mvc-arr)"/>
          <line x1="155" y1="128" x2="155" y2="141" stroke="var(--primary)" stroke-width="1.8" marker-end="url(#mvc-arr)"/>

          <text x="535" y="24" text-anchor="middle" font-weight="700">MVC Architecture</text>
          <rect x="470" y="42" width="130" height="44" rx="6" fill="var(--surface-card)" stroke="var(--primary)" stroke-width="1.8"/>
          <text x="535" y="69" text-anchor="middle" font-weight="700" fill="var(--primary)">Controller</text>
          <rect x="355" y="145" width="130" height="44" rx="6" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
          <text x="420" y="172" text-anchor="middle" font-weight="600">View (UI)</text>
          <rect x="585" y="145" width="130" height="44" rx="6" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
          <text x="650" y="172" text-anchor="middle" font-weight="600">Model (Data)</text>
          <line x1="495" y1="86" x2="435" y2="142" stroke="var(--primary)" stroke-width="1.6" marker-end="url(#mvc-arr)"/>
          <line x1="575" y1="86" x2="635" y2="142" stroke="var(--primary)" stroke-width="1.6" marker-end="url(#mvc-arr)"/>
          <line x1="585" y1="167" x2="488" y2="167" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,3" marker-end="url(#mvc-arr)"/>
        </g>
      </svg>
    `
  },
  {
    id: 'testing-pyramid',
    title: 'Test Pyramid & Statement vs Branch Trap',
    chapter: 'Ch 8',
    checklist: [
      'Draw Unit at the wide base (fast, mocked), Integration in the middle, and E2E at the narrow apex.',
      'Count true and false edges for every if-statement separately when computing branch coverage.',
      'Remember 100% statement coverage can still leave an unimplemented else branch at 50% branch coverage.'
    ],
    svg: `
      <svg class="diagram-svg" role="img" viewBox="0 0 760 230" xmlns="http://www.w3.org/2000/svg">
        <title>Testing Pyramid and Branch Coverage Decision Tree</title>
        <g font-family="Inter, sans-serif" font-size="13" fill="currentColor">
          <!-- Pyramid -->
          <polygon points="180,26 240,86 120,86" fill="var(--surface-subtle)" stroke="var(--primary)" stroke-width="1.6"/>
          <text x="180" y="74" text-anchor="middle" font-size="11" font-weight="700">E2E</text>

          <polygon points="116,92 244,92 282,146 78,146" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
          <text x="180" y="124" text-anchor="middle" font-weight="600">Integration Tests</text>

          <polygon points="74,152 286,152 325,208 35,208" fill="var(--surface-card)" stroke="var(--primary)" stroke-width="2"/>
          <text x="180" y="185" text-anchor="middle" font-weight="700" fill="var(--primary)">Unit Tests (Fast, Isolated)</text>

          <!-- Branch Trap -->
          <text x="545" y="34" text-anchor="middle" font-weight="700">Branch Coverage (price &gt; 1000)</text>
          <rect x="465" y="52" width="160" height="36" rx="4" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
          <text x="545" y="75" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="12">if (price &gt; 1000)</text>

          <line x1="505" y1="88" x2="445" y2="136" stroke="var(--success)" stroke-width="2"/>
          <line x1="585" y1="88" x2="645" y2="136" stroke="var(--error)" stroke-width="2" stroke-dasharray="5,4"/>

          <rect x="380" y="138" width="130" height="44" rx="4" fill="var(--surface-card)" stroke="var(--success)" stroke-width="1.5"/>
          <text x="445" y="158" text-anchor="middle" font-weight="600" fill="var(--success)">True (1500)</text>
          <text x="445" y="174" text-anchor="middle" font-size="11">100% Stm hit</text>

          <rect x="580" y="138" width="140" height="44" rx="4" fill="var(--surface-card)" stroke="var(--error)" stroke-width="1.5"/>
          <text x="650" y="158" text-anchor="middle" font-weight="600" fill="var(--error)">False (missing)</text>
          <text x="650" y="174" text-anchor="middle" font-size="11">Only 50% Branch</text>
        </g>
      </svg>
    `
  },
  {
    id: 'kanban-wip',
    title: 'Kanban Board & WIP Limit Counting',
    chapter: 'Ch 2',
    checklist: [
      'Specification WIP = stories in progress + story groups (rows) in ready.',
      'Implementation WIP = total tasks across both in-progress and ready sub-columns.',
      'Code Review WIP = ONLY tasks currently in progress (ready queue does not count).'
    ],
    svg: `
      <svg class="diagram-svg" role="img" viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
        <title>Kanban board columns illustrating exact WIP counting rules</title>
        <g font-family="Inter, sans-serif" font-size="12" fill="currentColor">
          <!-- Columns -->
          <rect x="15" y="20" width="110" height="180" rx="4" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.4"/>
          <text x="70" y="42" text-anchor="middle" font-weight="700">Backlog</text>

          <rect x="135" y="20" width="160" height="180" rx="4" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.4"/>
          <text x="215" y="42" text-anchor="middle" font-weight="700">Specification (WIP 2)</text>
          <line x1="215" y1="54" x2="215" y2="200" stroke="var(--border)" stroke-width="1"/>
          <text x="175" y="70" text-anchor="middle" font-size="11" fill="var(--on-surface-muted)">in prog</text>
          <text x="255" y="70" text-anchor="middle" font-size="11" fill="var(--on-surface-muted)">ready (rows)</text>
          <rect x="148" y="84" width="54" height="24" rx="3" fill="var(--surface-subtle)" stroke="var(--primary)"/>
          <text x="175" y="100" text-anchor="middle" font-size="11">Story 1</text>
          <rect x="225" y="84" width="60" height="24" rx="3" fill="var(--surface-subtle)" stroke="var(--primary)"/>
          <text x="255" y="100" text-anchor="middle" font-size="11">Row A</text>

          <rect x="305" y="20" width="180" height="180" rx="4" fill="var(--surface-card)" stroke="var(--primary)" stroke-width="1.8"/>
          <text x="395" y="42" text-anchor="middle" font-weight="700" fill="var(--primary)">Implementation (WIP 5)</text>
          <line x1="395" y1="54" x2="395" y2="200" stroke="var(--border)" stroke-width="1"/>
          <text x="350" y="70" text-anchor="middle" font-size="11" fill="var(--on-surface-muted)">in prog (+)</text>
          <text x="440" y="70" text-anchor="middle" font-size="11" fill="var(--on-surface-muted)">ready (+)</text>
          <rect x="318" y="84" width="64" height="24" rx="3" fill="var(--surface-subtle)" stroke="currentColor"/>
          <text x="350" y="100" text-anchor="middle" font-size="11">T1, T2</text>
          <rect x="408" y="84" width="64" height="24" rx="3" fill="var(--surface-subtle)" stroke="currentColor"/>
          <text x="440" y="100" text-anchor="middle" font-size="11">T3, T4</text>

          <rect x="495" y="20" width="160" height="180" rx="4" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.4"/>
          <text x="575" y="42" text-anchor="middle" font-weight="700">Review (WIP 3)</text>
          <line x1="575" y1="54" x2="575" y2="200" stroke="var(--border)" stroke-width="1"/>
          <text x="535" y="70" text-anchor="middle" font-size="11" fill="var(--on-surface-muted)">in prog</text>
          <text x="615" y="70" text-anchor="middle" font-size="11" fill="var(--on-surface-muted)">ready (0)</text>
          <rect x="507" y="84" width="56" height="24" rx="3" fill="var(--surface-subtle)" stroke="var(--primary)"/>
          <text x="535" y="100" text-anchor="middle" font-size="11">T5, T6</text>

          <rect x="665" y="20" width="80" height="180" rx="4" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.4"/>
          <text x="705" y="42" text-anchor="middle" font-weight="700">Done</text>
        </g>
      </svg>
    `
  },
  {
    id: 'git-devops',
    title: 'Git 3 Areas & DevOps Delivery Pipeline',
    chapter: 'Ch 10 & Labs',
    checklist: [
      'git add snapshots content to Index; git commit writes Index (not unsaved working changes) to Local Repo.',
      'git pull runs git fetch followed by git merge.',
      'Trunk-Based Dev + CI + Feature Flags enable Gradual Canary Rollouts (5% -> 20% -> 100%).'
    ],
    svg: `
      <svg class="diagram-svg" role="img" viewBox="0 0 760 205" xmlns="http://www.w3.org/2000/svg">
        <title>Git three local areas to remote push and DevOps continuous delivery pipeline</title>
        <defs>
          <marker id="gd-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M1,1 L9,5 L1,9 Z" fill="var(--primary)"/>
          </marker>
        </defs>
        <g font-family="Inter, sans-serif" font-size="12" fill="currentColor">
          <text x="20" y="22" font-weight="700">Git Flow</text>
          <rect x="20" y="34" width="140" height="44" rx="4" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
          <text x="90" y="61" text-anchor="middle" font-weight="600">Working Tree</text>
          <rect x="215" y="34" width="140" height="44" rx="4" fill="var(--surface-card)" stroke="var(--primary)" stroke-width="1.6"/>
          <text x="285" y="61" text-anchor="middle" font-weight="600">Index (Staging)</text>
          <rect x="410" y="34" width="140" height="44" rx="4" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
          <text x="480" y="61" text-anchor="middle" font-weight="600">Local Repo</text>
          <rect x="605" y="34" width="135" height="44" rx="4" fill="var(--surface-subtle)" stroke="currentColor" stroke-width="1.5"/>
          <text x="672" y="61" text-anchor="middle" font-weight="600">Remote (origin)</text>

          <line x1="160" y1="56" x2="212" y2="56" stroke="var(--primary)" stroke-width="1.6" marker-end="url(#gd-arr)"/>
          <text x="186" y="48" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10">add</text>
          <line x1="355" y1="56" x2="407" y2="56" stroke="var(--primary)" stroke-width="1.6" marker-end="url(#gd-arr)"/>
          <text x="381" y="48" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10">commit</text>
          <line x1="550" y1="56" x2="602" y2="56" stroke="var(--primary)" stroke-width="1.6" marker-end="url(#gd-arr)"/>
          <text x="576" y="48" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="10">push</text>

          <text x="20" y="122" font-weight="700">DevOps Pipeline</text>
          <rect x="20" y="134" width="140" height="44" rx="4" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
          <text x="90" y="161" text-anchor="middle" font-weight="600">TBD (main daily)</text>
          <rect x="215" y="134" width="140" height="44" rx="4" fill="var(--surface-card)" stroke="currentColor" stroke-width="1.5"/>
          <text x="285" y="161" text-anchor="middle" font-weight="600">CI Build + Tests</text>
          <rect x="410" y="134" width="140" height="44" rx="4" fill="var(--surface-card)" stroke="var(--primary)" stroke-width="1.6"/>
          <text x="480" y="161" text-anchor="middle" font-weight="600">Feature Flag Off</text>
          <rect x="605" y="134" width="135" height="44" rx="4" fill="var(--surface-subtle)" stroke="var(--success)" stroke-width="1.6"/>
          <text x="672" y="161" text-anchor="middle" font-weight="600" fill="var(--success)">Canary 5%-100%</text>

          <line x1="160" y1="156" x2="212" y2="156" stroke="var(--primary)" stroke-width="1.6" marker-end="url(#gd-arr)"/>
          <line x1="355" y1="156" x2="407" y2="156" stroke="var(--primary)" stroke-width="1.6" marker-end="url(#gd-arr)"/>
          <line x1="550" y1="156" x2="602" y2="156" stroke="var(--primary)" stroke-width="1.6" marker-end="url(#gd-arr)"/>
        </g>
      </svg>
    `
  }
];
