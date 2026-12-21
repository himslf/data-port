/**
 * ServiceNow CSA Exam Mental-Map, Daily Recall & Full Prep Curriculum
 * Built around the CSA Exam Mental-Map & Daily Review framework and aligned
 * to ServiceNow's January 2026 CSA Mainline Exam Blueprint.
 * Educational companion, not a substitute for current ServiceNow University courses.
 */
export const SERVICENOW_CURRICULUM = {
  eyebrow: 'MODULE 04 · SERVICENOW CSA EXAM STUDIO',
  title: 'CSA Exam Mental-Map & Prep Workbench',
  intro:
    'Built to be scanned once or twice a day and practiced hands-on in your Personal Developer Instance (PDI). Not a passive textbook—a structured mental-hook system designed to sharpen tool selection under constraints, lock in exact execution orders, anchor platform navigation trails, expose classic exam traps, and drill active recall.',
  dailyProtocol: {
    label: 'DAILY 2–5 MIN RECALL PROTOCOL (1–2× DAILY)',
    lead:
      'Do not try to memorize sentences word for word. Scan each boundary, sequence, or trail and silently ask two questions:',
    questions: [
      '“What is the exact constraint that separates this tool from its neighbor?”',
      '“Where in my PDI do I click to see, build, or test it?”'
    ],
    action: 'Any row or step that feels fuzzy becomes your target for a 5-minute PDI sandbox test.'
  },
  stats: [
    ['6', 'CSA exam domains'],
    ['60 / 90', 'questions / minutes'],
    ['10', 'tool boundary pairs'],
    ['18', 'active recall flashcards']
  ],
  notice:
    'Blueprint alignment: ServiceNow’s January 2026 CSA Mainline Exam Blueprint (60 questions · 90 minutes · single-choice & multiple-select with no partial credit · cut score is not publicly shared and is not always 70%). Always confirm the latest official blueprint in ServiceNow University before scheduling.',

  /* ========================================================================
     01 // CHOOSING THE RIGHT TOOL UNDER CONSTRAINTS (LOOK-ALIKE PAIRS)
     ======================================================================== */
  toolBoundaries: [
    {
      id: 'ui-vs-data-policy',
      pair: 'UI Policy vs. Data Policy',
      constraint: 'Browser form UX vs. platform-wide data enforcement',
      first: {
        name: 'UI Policy',
        when: 'You only need to change field behavior (Mandatory, Read-only, Visible) or clear a value dynamically on a form in the user’s browser.',
        pdi: 'Right-click Form Header > Configure > UI Policies',
        caution: 'Runs client-side only—can be bypassed by List Edit, Import Sets, REST/SOAP APIs, or server scripts. Never treat it as security.'
      },
      second: {
        name: 'Data Policy',
        when: 'You must enforce Mandatory or Read-only rules everywhere data enters—forms, Import Sets, web services, mobile UI, or APIs.',
        pdi: 'All > System Policy > Rules > Data Policies',
        caution: 'Runs on the server and cannot hide/show fields (no Visible action). Can optionally apply on forms via “Use as UI Policy on client”.'
      },
      examHook: 'If the prompt mentions “Import Sets”, “web services”, “mobile”, or “regardless of how data enters”, pick Data Policy immediately.'
    },
    {
      id: 'ui-policy-vs-client-script',
      pair: 'UI Policy vs. Client Script',
      constraint: 'No-code declarative field state vs. custom browser JavaScript',
      first: {
        name: 'UI Policy',
        when: 'No code is needed: simple conditional form field state changes (set Mandatory, Read-only, Visible) or Clear field value.',
        pdi: 'All > System UI > UI Policies',
        caution: 'Always ServiceNow’s preferred first choice when no scripting is required; executes after Client Scripts on form load.'
      },
      second: {
        name: 'Client Script',
        when: 'You need custom JavaScript logic using g_form / g_user on onLoad, onChange, onSubmit, or onCellEdit—such as calculations, confirmations, alerts, or dynamic option filtering.',
        pdi: 'All > System Definition > Client Scripts',
        caution: 'Runs in the browser; avoid synchronous server lookups (GlideRecord on client) and use g_scratchpad or GlideAjax instead.'
      },
      examHook: 'ServiceNow’s golden rule: “Configure before you code.” If a UI Policy can do it without scripting, Client Script is the wrong answer.'
    },
    {
      id: 'personalize-configure-customize',
      pair: 'Personalize vs. Configure vs. Customize',
      constraint: 'Individual user view vs. shared no-code setup vs. altering OOTB code',
      first: {
        name: 'Personalize',
        when: 'The change affects ONLY you—your personal list columns (gear icon), personal filter views, or user preferences.',
        pdi: 'List Gear Icon (Personalize List Columns) or User Menu > Preferences',
        caution: 'NOT captured in an Update Set. Other users never see your personalized list columns.'
      },
      second: {
        name: 'Configure / Customize',
        when: 'The change affects ALL users—Form Layout, List Layout, UI Policies, Business Rules, or Application Menus. Captured in an Update Set.',
        pdi: 'Right-click Form/List Header > Configure > Form Layout / List Layout',
        caution: 'Configure = using built-in platform tools safely. Customize = modifying out-of-the-box scripts/code, which creates skipped-record risk during upgrades.'
      },
      examHook: 'Spot the audience words in the question: “my view / for themselves” = Personalize. “for all ITIL users / globally” = Configure.'
    },
    {
      id: 'client-script-vs-business-rule',
      pair: 'Client Script vs. Business Rule',
      constraint: 'Browser UI events vs. server database operations',
      first: {
        name: 'Client Script',
        when: 'Logic must run in the user’s browser immediately as they open (onLoad), edit a field (onChange / onCellEdit), or submit (onSubmit) a form.',
        pdi: 'Form Header > Configure > Client Scripts',
        caution: 'Only fires when a human interacts with a form/list in the UI. Never fires during an Import Set or inbound REST call.'
      },
      second: {
        name: 'Business Rule',
        when: 'Logic must run on the server when a record is displayed, queried, inserted, updated, or deleted—regardless of how the change arrived.',
        pdi: 'Form Header > Configure > Business Rules',
        caution: 'Uses server objects (current, previous, gs). Cannot directly manipulate browser popups/alerts while the user is typing.'
      },
      examHook: 'Ask: “Does it need to react before the user clicks Save?” Yes = Client Script. “Must it run on DB write / any channel?” Yes = Business Rule.'
    },
    {
      id: 'data-lookup-vs-script',
      pair: 'Data Lookup vs. Client Script / Business Rule',
      constraint: 'Declarative table-driven value mapping vs. custom conditional logic',
      first: {
        name: 'Data Lookup',
        when: 'You need declarative, table-driven field setting (such as the Impact + Urgency → Priority matrix or Assignment Data Lookup) with zero scripting.',
        pdi: 'All > System Policy > Rules > Data Lookup Definitions',
        caution: 'Easy for admins to maintain by simply editing lookup table rows instead of touching code.'
      },
      second: {
        name: 'Client Script / Business Rule',
        when: 'The logic is conditional, algorithmic, or dynamic beyond simple table-value matching (e.g., date math, multi-table calculations, custom API checks).',
        pdi: 'All > System Definition > Business Rules / Client Scripts',
        caution: 'Hardcoding a priority matrix inside a script violates no-code best practices and makes future maintenance brittle.'
      },
      examHook: 'Whenever you see “Impact + Urgency sets Priority” or “no-code matrix lookup”, think Data Lookup Rules.'
    },
    {
      id: 'update-set-vs-import-set',
      pair: 'Update Set vs. Import Set',
      constraint: 'Promoting configuration changes vs. loading transactional data',
      first: {
        name: 'Update Set',
        when: 'Moving configuration changes (forms, UI Policies, Business Rules, ACLs, catalog definitions, views) between instances (Dev → Test → Prod).',
        pdi: 'All > System Update Sets > Local Update Sets',
        caution: 'Does NOT capture transactional data (Users, Groups, Incidents, CIs, Knowledge articles, Scheduled Jobs).'
      },
      second: {
        name: 'Import Set',
        when: 'Loading external data records (Users, CIs, Incidents, Locations from Excel, CSV, XML, JSON, or JDBC) into a staging table, then transforming them into target tables.',
        pdi: 'All > System Import Sets > Load Data',
        caution: 'Uses Transform Maps + Coalesce keys to prevent duplicate records on re-imports.'
      },
      examHook: 'Configuration = Update Set. Data = Import Set (or XML Export/Import for small manual record transfers).'
    },
    {
      id: 'catalog-trio',
      pair: 'Order Guide vs. Record Producer vs. Catalog Item',
      constraint: 'Multi-item bundle vs. simplified task creator vs. single fulfillment item',
      first: {
        name: 'Order Guide',
        when: 'Bundling MULTIPLE related catalog items into one cohesive request using a Rule Base (e.g., New Hire Onboarding: laptop + badge + email + VPN).',
        pdi: 'All > Service Catalog > Catalog Definitions > Order Guides',
        caution: 'Creates one Request (REQ) containing multiple Requested Items (RITMs), one per included catalog item.'
      },
      second: {
        name: 'Record Producer & Catalog Item',
        when: 'Record Producer: Creates a task/record directly on a target table (e.g., Incident, HR Case, Change) via a simplified self-service form. Catalog Item: Requests a single product or service through standard fulfillment (REQ → RITM → SCTASK).',
        pdi: 'All > Service Catalog > Catalog Definitions > Record Producers / Maintain Items',
        caution: 'A Record Producer does NOT generate a REQ/RITM/SCTASK chain—it creates a direct record (like INC) in the mapped table.'
      },
      examHook: 'One item = Catalog Item. Many bundled items = Order Guide. Direct Incident/Task from portal = Record Producer.'
    },
    {
      id: 'dictionary-vs-override',
      pair: 'Dictionary Entry vs. Dictionary Override',
      constraint: 'Base field definition vs. child-table-only customization',
      first: {
        name: 'Dictionary Entry',
        when: 'Defining a field’s core properties (type, max length, default value, reference table, mandatory, read-only) on the table where the field actually lives.',
        pdi: 'Right-click Field Label > Configure Dictionary',
        caution: 'Editing a Dictionary Entry on the parent Task table immediately changes that field for Incident, Problem, Change, and every other child table!'
      },
      second: {
        name: 'Dictionary Override',
        when: 'A child/extended table (e.g., Incident) needs to alter an inherited field’s behavior (default value, mandatory, read-only, reference qualifier, display value, attributes) WITHOUT altering the parent (Task) or sibling tables.',
        pdi: 'Configure Dictionary (on inherited field) > Dictionary Overrides Related List',
        caution: 'Only applies to tables that extend a parent table (such as task → incident / problem / change_request).'
      },
      examHook: 'If the scenario says “make Assigned to mandatory on Incident ONLY, without affecting Problem or Change”, the answer is always Dictionary Override.'
    },
    {
      id: 'flow-designer-vs-br',
      pair: 'Flow Designer / Workflow Studio vs. Business Rule',
      constraint: 'Declarative multi-step orchestration vs. synchronous record-level server logic',
      first: {
        name: 'Flow Designer / Workflow Studio',
        when: 'Orchestrating multi-step business processes: approvals, waiting for conditions, creating fulfillment tasks, sending notifications, calling Integration Hub spokes, or reusing Subflows.',
        pdi: 'All > Process Automation > Workflow Studio',
        caution: 'Low-code/no-code standard that replaces legacy Workflow Editor; passes data cleanly between steps via Data Pills.'
      },
      second: {
        name: 'Business Rule',
        when: 'Fast, atomic record-level server validation, aborting an invalid DB write (`current.setAbortAction(true)`), populating `g_scratchpad` on Display, or filtering queries via Before Query.',
        pdi: 'All > System Definition > Business Rules',
        caution: 'Keep Business Rules lean and guarded with conditions; avoid multi-step approval workflows inside BR scripts.'
      },
      examHook: 'Multi-step process + approvals + catalog fulfillment = Flow Designer / Workflow Studio. Instant pre-save DB check or g_scratchpad = Business Rule.'
    },
    {
      id: 'ui-policy-vs-acl',
      pair: 'UI Policy vs. Access Control List (ACL)',
      constraint: 'Visual form convenience vs. true server-enforced CRUD security',
      first: {
        name: 'UI Policy',
        when: 'Improving form usability by hiding clutter or marking fields read-only/mandatory based on what a user picks on the screen.',
        pdi: 'Form Header > Configure > UI Policies',
        caution: 'Cosmetic only—users can still read/edit the field via list view, reports, REST API, or client devtools.'
      },
      second: {
        name: 'Access Control List (ACL)',
        when: 'Securing who is legally or operationally allowed to Create, Read, Write, or Delete a table or field across the entire ServiceNow platform.',
        pdi: 'Elevate to security_admin > All > System Security > Access Control (ACL)',
        caution: 'Enforced on the server before data is sent to the browser, list, report, or API.'
      },
      examHook: 'Whenever a question says “prevent unauthorized users from viewing/editing SSN or salary”, NEVER choose UI Policy or Client Script—always choose ACL.'
    }
  ],

  /* ========================================================================
     02 // ORDER OF EXECUTION & EVALUATION RULES
     ======================================================================== */
  executionSequences: [
    {
      id: 'business-rule-timing',
      code: 'SEQ A',
      title: 'Business Rule Timing Sequence',
      subtitle: 'Server-side execution around every form display and database write',
      steps: [
        {
          step: '1. Display',
          timing: 'Before the form loads in the browser',
          detail: 'Runs after the record is read from the DB and right before the form is sent to the user’s browser. Use it to populate g_scratchpad with server data so Client Scripts don’t need extra server roundtrips.'
        },
        {
          step: '2. Before',
          timing: 'After submit/save, before the DB write',
          detail: 'Runs immediately before the record is written to the database. Modify values on `current` directly WITHOUT calling `current.update()`. Also includes Before Query Business Rules to filter/hide records before returning a list.'
        },
        {
          step: '3. After',
          timing: 'Immediately after the DB write completes',
          detail: 'Runs right after the record is saved. Use it to update related records on OTHER tables (e.g., updating a parent Problem from an Incident) or to fire events (`gs.eventQueue`) while the user waits.'
        },
        {
          step: '4. Async',
          timing: 'Queued in the background via Scheduler after save',
          detail: 'Runs asynchronously after the transaction commits so the user gets their screen back instantly. Best for heavy calculations, outbound integrations, SLA updates, or bulk notifications.'
        }
      ],
      mentalHook: 'Display (prep g_scratchpad) → Before (mutate current, NO current.update()) → After (update related records) → Async (heavy background work).'
    },
    {
      id: 'acl-evaluation',
      code: 'SEQ B',
      title: 'Access Control List (ACL) Evaluation Order',
      subtitle: 'Strict two-axis CRUD check (Create, Read, Write, Delete) — must pass EVERY required gate',
      axes: [
        {
          heading: 'Axis 1 · Object Hierarchy (Must pass BOTH Level 1 AND Level 2)',
          items: [
            {
              label: 'Level 1 → Table',
              detail: 'ServiceNow checks the Table-level ACL first, walking from most specific to wildcard: `incident` → parent `task` → wildcard `*` (None). Most specific matching rule wins.'
            },
            {
              label: 'Level 2 → Field',
              detail: 'Next, it evaluates the Field-level ACL, again most specific to wildcard: `incident.short_description` → `incident.*` → `*.*`.'
            }
          ]
        },
        {
          heading: 'Axis 2 · Three Required Gates Inside Each Matching ACL (ALL 3 must pass)',
          items: [
            {
              label: 'Gate 1 → Roles',
              detail: 'Does the user hold at least one role listed on the ACL? (If no roles are listed, this gate automatically passes.)'
            },
            {
              label: 'Gate 2 → Condition',
              detail: 'Does the current record satisfy the ACL’s condition builder filter? (If empty, passes.)'
            },
            {
              label: 'Gate 3 → Script',
              detail: 'Does the ACL script evaluate to `answer = true`? (If empty, passes.)'
            }
          ]
        }
      ],
      mentalHook: 'Roles → Condition → Script. Multiple ACLs on the SAME object are OR (passing any one grants access at that level), but Table-level AND Field-level are both mandatory. Remember: elevate to security_admin to edit ACLs!'
    },
    {
      id: 'import-set-coalesce',
      code: 'SEQ C',
      title: 'Import Set & Coalesce Collision Rule',
      subtitle: 'Safe staging pipeline for bulk external data ingestion',
      steps: [
        {
          step: '1. Data Source',
          timing: 'External input feed',
          detail: 'A file upload (CSV, Excel, XML, JSON) or external connection (JDBC, HTTP, LDAP) feeds raw records into ServiceNow.'
        },
        {
          step: '2. Import Set Table',
          timing: 'Temporary staging buffer',
          detail: 'Raw source rows land safely in a temporary staging table (extending `sys_import_set_row`) so bad data never corrupts live production tables directly.'
        },
        {
          step: '3. Transform Map',
          timing: 'Column-to-field mapping & scripts',
          detail: 'Maps staging columns to target table fields (Auto Map Matching Fields or Mapping Assist) and optionally runs transform scripts (`onStart`, `onBefore`, `onAfter`, `onComplete`).'
        },
        {
          step: '4. Coalesce Key',
          timing: 'Unique match decision gate',
          detail: 'Match found on Coalesce field(s)? → UPDATE the existing target record. No match found? → INSERT a brand-new record. If NO coalesce field is set, ServiceNow ALWAYS inserts new records—creating duplicates on every re-run!'
        }
      ],
      mentalHook: 'Data Source → Import Set Table → Transform Map → Coalesce (Match = UPDATE, No Match = INSERT, No Coalesce = DUPLICATES).'
    },
    {
      id: 'update-set-lifecycle',
      code: 'SEQ D',
      title: 'Update Set Promotion Lifecycle (Dev → Test → Prod)',
      subtitle: 'Exact 5-stage configuration migration sequence tested on the CSA',
      steps: [
        {
          step: '1. In Progress',
          timing: 'Active capture in Dev',
          detail: 'Create and select your Local Update Set (never build inside the Default set!). All supported configuration changes are tracked as Customer Updates (`sys_update_xml`).'
        },
        {
          step: '2. Complete',
          timing: 'Frozen & ready to pull',
          detail: 'Switch State from In Progress to Complete when work is finished. Never reopen a Completed set after it has been retrieved—create a new Update Set for follow-up fixes.'
        },
        {
          step: '3. Retrieved',
          timing: 'Pulled into Target instance',
          detail: 'From the target instance (`All > System Update Sets > Update Sources`), pull Completed Update Sets over from Dev into Retrieved Update Sets.'
        },
        {
          step: '4. Previewed',
          timing: 'Collision & dependency check',
          detail: 'Run Preview Update Set to detect missing references, newer target timestamps, or skipped records. Resolve every preview error (Accept remote update or Skip) before committing.'
        },
        {
          step: '5. Committed',
          timing: 'Applied live in Target',
          detail: 'Commit applies the verified configuration changes to the target instance. Related sets can be grouped using Update Set Batching to preserve deployment order.'
        }
      ],
      mentalHook: 'In Progress → Complete → Retrieved → Previewed → Committed. Always Preview before Commit; never use Update Sets to move business data.'
    },
    {
      id: 'catalog-hierarchy',
      code: 'SEQ E',
      title: 'Service Catalog 3-Step Fulfillment Hierarchy',
      subtitle: 'One-to-many record chain generated when a user submits a Catalog Item or Order Guide',
      steps: [
        {
          step: '1. Request (REQ)',
          timing: 'Table: sc_request · Order header',
          detail: 'The top-level shopping cart / order wrapper (e.g., `REQ0010042`). One REQ can hold one or many Requested Items.'
        },
        {
          step: '2. Requested Item (RITM)',
          timing: 'Table: sc_req_item · Individual item ordered',
          detail: 'Represents each specific catalog item inside the request (e.g., MacBook Pro, Monitor, VPN Access), storing its captured Variables and triggering its Flow Designer fulfillment flow & approvals.'
        },
        {
          step: '3. Catalog Task (SCTASK)',
          timing: 'Table: sc_task · Fulfillment team work',
          detail: 'Actionable work assignments spawned by each RITM for fulfillment groups (e.g., Procurement orders hardware, Desktop Support images laptop, Security provisions access).'
        }
      ],
      mentalHook: '1 REQ → many RITMs → many SCTASKs. Contrast with a Record Producer, which bypasses REQ/RITM/SCTASK and creates a target task record (like INC) directly.'
    }
  ],

  /* ========================================================================
     03 // EXACT SERVICENOW TERMINOLOGY, NAVIGATION TRAILS & SHORTCUTS
     ======================================================================== */
  navTrails: [
    {
      feature: 'Email Notifications',
      path: 'All > System Notification > Email > Notifications',
      anchor: 'Three required tabs: When to send (trigger/condition), Who will receive (users/groups/fields), and What it will contain (subject, message body, templates). Triggered by Record Insert/Update or an Event.',
      domain: 'Domain 3 · Collaboration'
    },
    {
      feature: 'Visual Task Boards (VTBs)',
      path: 'All > Self-Service > Visual Task Boards',
      anchor: 'Three board types: Freeform (manual lanes, not bound to table field values), Data-Driven (lanes stay synced directly to a table field like State/Priority), and Flexible (guided/mixed lane structure).',
      domain: 'Domain 3 · Collaboration'
    },
    {
      feature: 'Service Catalog & User Criteria',
      path: 'All > Service Catalog > Catalog Definitions',
      anchor: 'Control who can see or request items with User Criteria (Available For / Not Available For). Fulfillment hierarchy: Request (REQ) → Requested Item (RITM) → Catalog Task (SCTASK). Reuse fields with Variable Sets.',
      domain: 'Domain 4 · Self-Service'
    },
    {
      feature: 'Knowledge Management',
      path: 'All > Knowledge > Administration',
      anchor: 'Articles (`kb_knowledge`) live inside Knowledge Bases, organized into Categories. Access is governed by User Criteria (Can Read / Can Contribute). Uses approval workflows to Publish and Retire articles.',
      domain: 'Domain 4 · Self-Service'
    },
    {
      feature: 'Update Sets',
      path: 'All > System Update Sets > Local Update Sets',
      anchor: 'Lifecycle: In Progress → Complete → Retrieved → Previewed → Committed. Always check your active Update Set picker before configuring. Does NOT capture transactional data (Users, Groups, Incidents, KB articles).',
      domain: 'Domain 6 · Migration'
    },
    {
      feature: 'CMDB & CSDM',
      path: 'All > Configuration > CI Class Manager',
      anchor: 'CI = physical, logical, or conceptual asset tracked in the CMDB. Base tables: `cmdb_ci` (CIs) and `cmdb_rel_ci` (relationships). CSDM is the standard data model blueprint; IRE deduplicates incoming CI data; Dependency Views visualizes upstream/downstream impact.',
      domain: 'Domain 5 · DB & Security'
    },
    {
      feature: 'Workflow Studio / Flow Designer',
      path: 'All > Process Automation > Workflow Studio',
      anchor: 'Replaces legacy Workflow Editor. Core building blocks: Trigger + Actions (plus reusable Subflows and Integration Hub Spokes). Values pass between steps via Data Pills.',
      domain: 'Domain 4 · Automation'
    },
    {
      feature: 'Users, Groups & Roles',
      path: 'All > User Administration',
      anchor: 'Best practice: Assign Roles to Groups (`sys_user_group`), and put Users (`sys_user`) into Groups—never assign roles directly to individual users. Removing a user from a group automatically strips inherited roles.',
      domain: 'Domain 5 · DB & Security'
    },
    {
      feature: 'Plugins',
      path: 'All > System Definition > Plugins',
      anchor: 'Extends instance features and applications. Some plugins are free/self-activatable; others require a paid subscription or HI / Now Support activation. Treat activation as a governed, irreversible change.',
      domain: 'Domain 2 · Instance Config'
    },
    {
      feature: 'Access Control (ACL)',
      path: 'All > System Security > Access Control (ACL)',
      anchor: 'Requires elevating to the `security_admin` role first (User Menu > Elevate Role). Enforces CRUD at Table level then Field level through Roles → Condition → Script.',
      domain: 'Domain 5 · DB & Security'
    },
    {
      feature: 'Import Sets & Transform Maps',
      path: 'All > System Import Sets > Load Data',
      anchor: 'Stage external CSV/Excel/XML/JDBC data into an Import Set table, then map to the target table via a Transform Map with a Coalesce key to update matches instead of creating duplicates.',
      domain: 'Domain 5 · DB & Security'
    },
    {
      feature: 'System Properties & Branding',
      path: 'All > System Properties > Basic Configuration UI16',
      anchor: 'Centralized platform configuration (`sys_properties.list`) controlling banners, themes, date formats, email sending, and feature toggles across the instance.',
      domain: 'Domain 2 · Instance Config'
    }
  ],
  filterShortcuts: [
    ['<table>.list', 'Opens the table’s list view in the current content pane (e.g., `incident.list`).'],
    ['<table>.LIST', 'Uppercase suffix opens the table’s list view in a BRAND-NEW browser tab (e.g., `sys_user.LIST`).'],
    ['<table>.form / .FORM', 'Opens a blank New Record form for that table (lowercase = same tab, uppercase = new tab).'],
    ['<table>.config', 'Opens the Table Configuration dashboard showing ALL Business Rules, Client Scripts, UI Policies, UI Actions, Dictionary Entries, and ACLs for that table in one place!'],
    ['<table>.filter', 'Opens a blank filter builder without loading records first—essential for huge tables like `syslog` or `task`.'],
    ['<table>.do', 'Navigates directly to a new form record (same behavior as `.form`).']
  ],

  /* ========================================================================
     04 // THE 6 CORE CSA EXAM DOMAINS (JAN 2026 WEIGHTS + PDI DRILLS)
     ======================================================================== */
  domains: [
    {
      num: '01',
      title: 'Platform Overview & Navigation',
      weight: '7% of CSA exam',
      level: 'Domain 1',
      mentalHook: 'Next Experience UI (All, Favorites, History, Workspaces), Global Search, Impersonation, Application Scope, and List vs. Form shortcuts.',
      body: 'ServiceNow is a cloud platform built on a single relational data model where work flows through configurable applications, modules, lists, forms, and workspaces. Know exact Next Experience vocabulary and how to verify access safely.',
      bullets: [
        'Next Experience Unified Navigation: All menu (applications & modules), Favorites (saved shortcuts), History (recent records/pages), and Workspaces (agent-focused multi-tab environments).',
        'Application vs. Module: An Application groups related capabilities for a business function (e.g., Incident); a Module is a single clickable link inside it (e.g., Open, Create New).',
        'Global Search & Filter Navigator: Global Search locates records across indexed tables (still governed by ACLs); Filter Navigator filters All menu modules and accepts `.list`, `.LIST`, `.config`, `.form`, and `.filter` shortcuts.',
        'Impersonation: Lets admins test what another user sees and can do without knowing their password. Logged in the system log; note that Impersonation does not automatically grant elevated `security_admin` rights.',
        'Application Scope: Isolates custom or store app artifacts from Global scope and controls cross-scope read/write/script permissions. Always check your Scope picker alongside your Update Set picker.',
        'List vs. Form anatomy: Lists display multiple rows from one table (breadcrumbs, filter builder, column context menu, list controls); Forms display one record (header, fields, sections, activity stream, related lists).'
      ],
      pdiDrill: 'In your PDI: type `incident.config` in the All filter to inspect all rules on Incident, then type `incident.LIST` to open it in a new tab, then impersonate `Abel Tuter` (non-admin) and notice which modules vanish.',
      tip: 'Exam wording loves testing exact terms: Application ≠ Module, List ≠ Form, Record = row, Field = column.'
    },
    {
      num: '02',
      title: 'Instance Configuration',
      weight: '10% of CSA exam',
      level: 'Domain 2',
      mentalHook: 'Branding/themes, System Properties, Personalize vs. Configure vs. Customize, Form Designer/Layout, List Layout, Related Lists, and Plugins.',
      body: 'Instance configuration governs shared appearance, layouts, properties, and activated capabilities. The CSA tests whether you know WHO a change impacts and WHETHER an Update Set captures it.',
      bullets: [
        'Personalize vs. Configure vs. Customize: Personalize = only you (gear icon, NOT in Update Set). Configure = all users via platform tools (IN Update Set). Customize = editing OOTB scripts/code (creates upgrade skip debt).',
        'Form Designer vs. Form Layout: Form Designer provides drag-and-drop field/section layout and lets you create new fields on the fly; Form Layout uses a slushbucket to order existing fields and create sections/annotations.',
        'List Layout & Related Lists: Configure > List Layout sets default columns for all users (unless they personally overrode via gear icon). Configure > Related Lists adds child/M2M tabs at the bottom of a form.',
        'Branding & System Properties: `All > System Properties` (`sys_properties.list`) centralizes instance-wide settings, banners, themes, and email toggles.',
        'Installing Plugins (`All > System Definition > Plugins`): Extends features with new tables, modules, roles, and flows. Check dependencies and licensing/entitlements—some are free, others require paid subscription or Now Support activation, and plugins generally cannot be uninstalled.'
      ],
      pdiDrill: 'In your PDI: click the gear icon on Incident list to add a column (Personalize), then impersonate another user to verify they do NOT see it. Next, use Column Context Menu > Configure > List Layout to add a column for everyone.',
      tip: 'Before making any UI tweak, ask: “Should only I see this, or every user?” That immediately picks Personalize vs. Configure.'
    },
    {
      num: '03',
      title: 'Configuring Applications for Collaboration',
      weight: '20% of CSA exam',
      level: 'Domain 3',
      mentalHook: 'Task hierarchy, Assignment Rules, SLAs, Email Notifications (3 tabs), Activity Stream, Visual Task Boards (Freeform / Data-Driven / Flexible), and Reports/Dashboards.',
      body: 'Collaboration tools turn raw records into coordinated team work. Know how Task inheritance works, how work is routed and timed, how notifications fire, and how reports are shared.',
      bullets: [
        'Task Table Hierarchy: `task` is the foundational parent table; `incident`, `problem`, `change_request`, `sc_req_item`, and `sc_task` extend it and inherit fields like `number`, `state`, `priority`, `assignment_group`, `assigned_to`, and `short_description`.',
        'Assignment Rules & Data Lookup: Automatically populate `assignment_group` or `assigned_to` (or Priority from Impact + Urgency) declaratively when conditions match. Know Assignment Group (team) vs. Assigned to (individual).',
        'Activity Stream: `Work notes` (yellow/internal — fulfillers only) vs. `Additional comments` (customer-visible). Filterable directly in the activity formatter.',
        'Email Notifications (`All > System Notification > Email > Notifications`): Always memorize the 3 required tabs — **When to send**, **Who will receive**, and **What it will contain**. Can trigger on Record Insert/Update or an Event.',
        'Visual Task Boards (`All > Self-Service > Visual Task Boards`): Three exact types — **Freeform** (manual lanes), **Data-Driven** (synced to table fields like State/Priority), and **Flexible** (guided/mixed).',
        'SLAs: Track elapsed commitment time using Start, Pause, Stop, and Reset conditions plus a Business Schedule (e.g., 8–5 weekdays excluding holidays). Distinguish SLA Definition vs. Task SLA record.',
        'Reports & Dashboards: Reports aggregate/visualize one table (list, bar, pie, time series, single score) and support **Sharing** (specific users/groups/roles) vs. **Publishing** (public URL if permitted). Dashboards combine multiple reports/widgets for an audience.'
      ],
      pdiDrill: 'In your PDI: open `All > System Notification > Email > Notifications`, open “Incident commented”, and inspect all 3 tabs. Then create a Data-Driven VTB from an Incident list column header (right-click State > Show Visual Task Board).',
      tip: 'Dot-walking follows a reference field (e.g., `Caller.Department` or `Assignment group.Manager`) in filters, lists, and notifications without creating new database columns.'
    },
    {
      num: '04',
      title: 'Self-Service & Automation',
      weight: '20% of CSA exam',
      level: 'Domain 4',
      mentalHook: 'Knowledge Management (KBs, User Criteria, workflows), Service Catalog (Items, Variables, Variable Sets, Order Guides, Record Producers, REQ → RITM → SCTASK), and Workflow Studio / Flow Designer.',
      body: 'Self-service deflects tickets through Knowledge and standardizes requests through the Service Catalog, while Workflow Studio / Flow Designer automates approvals, tasks, and integrations declaratively.',
      bullets: [
        'Knowledge Management (`All > Knowledge > Administration`): Articles live inside Knowledge Bases and are organized into Categories. Visibility & authoring are controlled by **User Criteria** (**Can Read** / **Can Contribute**). Lifecycle uses workflows to Draft → Review → **Publish** → **Retire**.',
        'Service Catalog (`All > Service Catalog > Catalog Definitions`): Organizes Categories and Catalog Items. Visibility is controlled by **User Criteria** (**Available For** / **Not Available For**).',
        'Catalog Items vs. Order Guides vs. Record Producers: Catalog Item = single product/service (REQ → RITM → SCTASK). Order Guide = bundles multiple catalog items into one request (e.g., New Hire Onboarding). Record Producer = simplified form that creates a task/record directly (e.g., Incident).',
        'Variables & Variable Sets: Variables capture request answers (Reference, Select Box, Single Line Text, CheckBox, Date). Variable Sets package reusable groups of variables across multiple items; Catalog UI Policies & Catalog Client Scripts control their behavior.',
        'Three-Step Request Hierarchy: **REQ** (`sc_request`) → **RITM** (`sc_req_item`) → **SCTASK** (`sc_task`). One REQ can hold many RITMs, and each RITM can spawn many SCTASKs.',
        'Workflow Studio / Flow Designer (`All > Process Automation > Workflow Studio`): Modern replacement for legacy Workflow Editor. Built from **Trigger** + **Actions** (+ reusable **Subflows** & Integration Hub **Spokes**). Passes values dynamically using **Data Pills**.'
      ],
      pdiDrill: 'In your PDI: submit an item from the Service Portal, then search the resulting `REQ` number in the backend and trace down the related lists from `REQ` → `RITM` → `SCTASK` and view the Flow execution context.',
      tip: 'Remember which User Criteria labels belong where: Knowledge = Can Read / Can Contribute. Service Catalog = Available For / Not Available For.'
    },
    {
      num: '05',
      title: 'Database Management & Platform Security',
      weight: '30% of CSA exam · LARGEST DOMAIN',
      level: 'Domain 5 · High Priority',
      mentalHook: 'Schema & Extensions (sys_id 32-char GUID), Dictionary & Overrides, Import Sets & Coalesce, CMDB & CSDM, Users/Groups/Roles, ACLs (Table → Field; Roles → Condition → Script), Security Center & Shared Responsibility.',
      body: 'At 30% of the entire CSA exam, this is the make-or-break domain. Master table inheritance, exact ACL evaluation order, Import Set Coalesce rules, Group-based role inheritance, and CMDB/CSDM fundamentals.',
      bullets: [
        'Table Schema & Extensions: Tables hold Records (rows) made of Fields (columns). Every record has a unique 32-character GUID (`sys_id`) that never repeats. Child tables extend Parent tables (e.g., `incident` extends `task`). Use **Schema Map** to visualize inheritance and references.',
        'Dictionary & Dictionary Overrides: Dictionary Entry defines a field on its home table. Dictionary Override lets a child table (e.g., `incident`) change default value, mandatory, read-only, display value, or reference qualifier of an inherited `task` field without altering `task` or sibling tables.',
        'Import Sets & Transform Maps (`All > System Import Sets`): Pipeline is **Data Source → Import Set Table (staging) → Transform Map → Target Table**. **Coalesce** checks for a unique match: Match = UPDATE, No Match = INSERT, No Coalesce = ALWAYS INSERTS DUPLICATES.',
        'CMDB & CSDM (`All > Configuration > CI Class Manager`): CI = physical, logical, or conceptual asset. Base tables: `cmdb_ci` (CIs) and `cmdb_rel_ci` (relationships). **CSDM** is the standard data model blueprint; **Dependency Views** maps impact; **IRE** (Identification and Reconciliation Engine) prevents duplicates.',
        'Users, Groups & Roles (`All > User Administration`): Golden rule — **Assign Roles to Groups, and add Users to Groups** (never assign roles directly to individual users). Removing a user from a group automatically revokes those inherited roles.',
        'ACLs (`All > System Security > Access Control (ACL)`): Elevate to `security_admin` first. Checks **Table-level** (`incident` → `task` → `*`) AND **Field-level** (`incident.short_description` → `incident.*` → `*.*`). Inside each matching ACL, user must pass ALL 3 gates: **Roles → Condition → Script (`answer = true`)**.',
        'Security Center & Shared Responsibility Model: ServiceNow secures the cloud infrastructure, platform availability, and core software; the customer owns data classification, identity/access hygiene, ACL configuration, and safe usage.'
      ],
      pdiDrill: 'In your PDI: elevate to `security_admin`, open `incident.config` > Access Controls, and trace a Read ACL on `incident` vs `incident.short_description`. Then run `Load Data` with a 3-row CSV twice—once without Coalesce (watch duplicates appear!) and once with Coalesce enabled.',
      tip: 'If a user passes a Field ACL (`incident.short_description`) but FAILS the Table ACL (`incident`), they still get DENIED. Both Table-level and Field-level must pass!'
    },
    {
      num: '06',
      title: 'Data Migration, Integration & Controlled Customization',
      weight: '13% of CSA exam',
      level: 'Domain 6',
      mentalHook: 'Update Sets (configuration never data; Preview & Commit; Batching), Application Repository, Client vs. Server scripting boundaries, and high-level integrations (REST/SOAP, MID Server, Integration Hub).',
      body: 'Controls how changes are built without breaking upgrades, how configuration moves cleanly from Dev → Test → Prod, and how ServiceNow talks to external enterprise systems.',
      bullets: [
        'Update Sets (`All > System Update Sets > Local Update Sets`): Moves **configuration** changes (forms, scripts, UI policies, Business Rules, ACLs) between instances. NEVER captures transactional data (Users, Groups, Incidents, KB articles).',
        'Update Set 5-Stage Lifecycle: **In Progress → Complete → Retrieved → Previewed → Committed**. Always Preview and resolve collisions before Commit; use **Update Set Batching** to promote related sets together in sequence.',
        'Application Repository & Source Control: Used for publishing and deploying **scoped applications** across instances (and linking to Git repositories), separate from classic global Update Sets.',
        'Client vs. Server Automation & Debugging: Client-side = UI Policy, Client Script (`onLoad`, `onChange`, `onSubmit`, `onCellEdit`), Field Watcher. Server-side = Business Rule (`Display → Before → After → Async`), Data Policy, ACL, Flow Designer. Never put `current.update()` in a Before or After Business Rule!',
        'UI Actions: Buttons, links, or context menu entries on forms/lists that can execute client-side, server-side, or both depending on the `Client` checkbox.',
        'Integrations Overview: Inbound/outbound **REST & SOAP** web services, **Integration Hub Spokes** (reusable Flow Designer actions for Slack, Jira, AD, etc.), and the **MID Server** (Java app running inside your private network to securely connect on-prem systems/Discovery behind a firewall without opening inbound firewall ports).'
      ],
      pdiDrill: 'In your PDI: create a new Local Update Set, make a small Form Layout tweak on Incident, inspect the `Customer Updates` related list to see it captured, then create a new test Incident record and verify the Incident record is NOT captured in the Update Set.',
      tip: 'Quick debug compass: wrong value **before** clicking Save = inspect Client-side (UI Policy / Client Script / Field Watcher). Fails **after** clicking Save = inspect Server-side (Business Rule / Data Policy / ACL).'
    }
  ],

  /* ========================================================================
     05 // CLASSIC EXAM TRAPS & GOLDEN RULES
     ======================================================================== */
  traps: [
    {
      code: 'TRAP 01',
      rule: 'Never put `current.update()` in a Before or After Business Rule',
      why: 'In a Before Business Rule, ServiceNow is already about to save `current` automatically—calling `current.update()` is redundant and triggers recursive loops. In an After Business Rule, calling `current.update()` saves the same record again and can launch an infinite loop.',
      fix: 'In a Before BR, simply assign `current.field = value;` and let the platform commit it. In an After BR, only call `.update()` on **related** GlideRecords from other tables.'
    },
    {
      code: 'TRAP 02',
      rule: 'Update Sets do NOT capture transactional data',
      why: 'Users, Groups, Incidents, Problems, CIs, and Knowledge articles are **data**, not configuration—even if you create them while your Update Set is active.',
      fix: 'Use **Update Sets** for configuration (forms, scripts, rules, ACLs). Use **Import Sets** (with Transform Maps + Coalesce) or XML Export/Import to move data.'
    },
    {
      code: 'TRAP 03',
      rule: 'Check the exact Table, Field, and Audience wording in every question',
      why: 'CSA questions hinge on single words: `task` (parent) vs. `incident` (child) signals Dictionary Entry vs. Dictionary Override; “all users” vs. “my view” signals Configure vs. Personalize.',
      fix: 'Underline three nouns mentally before picking an answer: (1) Which table? (2) Who is affected? (3) Does data arrive only via browser form or also via API/Import?'
    },
    {
      code: 'TRAP 04',
      rule: 'Wrong before saving = Client-side · Fails after saving = Server-side',
      why: 'Candidates waste time debugging Business Rules when a form field flips immediately on load, or debugging UI Policies when an import fails validation.',
      fix: 'Before save → debug **UI Policy, Client Script, Field Watcher**. After save / across imports → debug **Business Rule, Data Policy, ACL**.'
    },
    {
      code: 'TRAP 05',
      rule: 'Every record has a unique 32-character `sys_id` (not `number`)',
      why: 'Human-readable numbers (`INC0010001`) are display identifiers and can theoretically be configured or duplicated across tables, whereas `sys_id` is the globally unique 32-character GUID primary key.',
      fix: 'Reference fields actually store the target record’s 32-character `sys_id` in the database while showing its **Display Value** on screen.'
    },
    {
      code: 'TRAP 06',
      rule: 'Role inheritance flows down through Groups — never assign directly to Users',
      why: 'Assigning roles directly to individual user records creates audit nightmares and leaves orphaned permissions when people change teams.',
      fix: 'Grant **Roles to Groups**, add **Users to Groups**. Removing a user from a group automatically revokes every inherited role cleanly.'
    },
    {
      code: 'TRAP 07',
      rule: 'Three-step Service Catalog hierarchy: 1 REQ → many RITMs → many SCTASKs',
      why: 'Exam questions frequently swap RITM and SCTASK or confuse a Record Producer with a Catalog Item.',
      fix: '`REQ` = overall order; `RITM` = each requested item; `SCTASK` = fulfillment task. Remember: a **Record Producer** skips REQ/RITM/SCTASK and creates a target record (like an Incident) directly.'
    },
    {
      code: 'TRAP 08',
      rule: 'Hiding a field with a UI Policy is NOT security',
      why: 'UI Policies only run in the browser form; data is still accessible via list view, reports, exports, and REST APIs unless blocked on the server.',
      fix: 'Always choose **ACLs** (`Table → Field`, `Roles → Condition → Script`) for data protection, and remember you must elevate to `security_admin` to edit them.'
    },
    {
      code: 'TRAP 09',
      rule: 'No Coalesce field on a Transform Map = guaranteed duplicates on re-run',
      why: 'Without at least one Coalesce field, ServiceNow has no match key to check target records and inserts every staged row as a brand-new record.',
      fix: 'Set `Coalesce = true` on a stable unique identifier (e.g., `email`, `user_name`, `serial_number`, or `asset_tag`).'
    },
    {
      code: 'TRAP 10',
      rule: 'No partial credit on multi-select items & cut score is not always 70%',
      why: 'Rushing “Select 2” or “Select 3” questions loses the entire point if even one checkbox is off, and assuming a fixed 70% pass mark can cause under-preparation.',
      fix: 'Count how many answers the prompt asks for, eliminate look-alikes using exact constraints, and aim for 85%+ across all 6 domains in practice.'
    }
  ],

  /* ========================================================================
     06A // DAILY 60-SECOND SELF-CHECK (MENTAL FLASHCARDS)
     (Cards 1–7 match the Daily Recall Sheet verbatim + 11 expounded high-yield cards)
     ======================================================================== */
  flashcards: [
    {
      id: 'fc-01',
      tag: 'DAILY CORE · EXECUTION',
      q: 'What are the four Business Rule timings in order, and which one uses g_scratchpad?',
      a: 'Display → Before → After → Async. Display runs before the form loads and uses g_scratchpad to hand server data to Client Scripts without extra server calls.'
    },
    {
      id: 'fc-02',
      tag: 'DAILY CORE · SECURITY',
      q: 'What are the three ACL evaluation gates, and which two levels are checked?',
      a: 'Gates: Roles → Condition → Script (answer = true). Levels: Table-level first (incident → task → *), then Field-level (incident.short_description → incident.* → *.*). You must pass BOTH levels.'
    },
    {
      id: 'fc-03',
      tag: 'DAILY CORE · IMPORTS',
      q: 'What happens during an Import Set transform when no Coalesce field is set?',
      a: 'ServiceNow has no unique match key to check, so it always inserts a brand-new record—creating duplicates every time the import is re-run.'
    },
    {
      id: 'fc-04',
      tag: 'DAILY CORE · COLLABORATION',
      q: 'What are the three required tabs on an Email Notification record?',
      a: 'When to send (the trigger/condition), Who will receive (the audience), and What it will contain (subject + message body).'
    },
    {
      id: 'fc-05',
      tag: 'DAILY CORE · TOOL BOUNDARY',
      q: 'How do you tell the difference between a UI Policy and a Data Policy in one sentence?',
      a: 'A UI Policy only rules the screen (browser form—Mandatory, Read-only, Visible), while a Data Policy rules the data everywhere it enters (forms, imports, APIs, mobile—Mandatory & Read-only).'
    },
    {
      id: 'fc-06',
      tag: 'DAILY CORE · CATALOG',
      q: 'What is the difference between Order Guide, Record Producer, and Catalog Item?',
      a: 'Catalog Item = one product/service you order (REQ → RITM → SCTASK); Order Guide = a bundle of multiple items in one request (like onboarding); Record Producer = a friendly form that creates a task record directly (like an Incident).'
    },
    {
      id: 'fc-07',
      tag: 'DAILY CORE · MIGRATION',
      q: 'What are the five stages of an Update Set moving from Dev to Prod?',
      a: 'In Progress → Complete → Retrieved → Previewed → Committed.'
    },
    {
      id: 'fc-08',
      tag: 'EXPOUNDED · SCHEMA',
      q: 'When do you use a Dictionary Override instead of editing a Dictionary Entry?',
      a: 'Use a Dictionary Override when a child/extended table (like Incident) needs to change an inherited field’s behavior (mandatory, default, read-only, ref qualifier) WITHOUT altering the parent (Task) or sibling tables.'
    },
    {
      id: 'fc-09',
      tag: 'EXPOUNDED · CONFIG',
      q: 'What is the difference between Personalize, Configure, and Customize?',
      a: 'Personalize = affects only you (gear icon, NOT in Update Set). Configure = affects all users using platform tools (captured in Update Set). Customize = altering out-of-the-box scripts/code (upgrade skip risk).'
    },
    {
      id: 'fc-10',
      tag: 'EXPOUNDED · VTB',
      q: 'What are the three Visual Task Board (VTB) types?',
      a: 'Freeform (manual lanes not tied to table fields), Data-Driven (lanes stay synced directly to a table field like State), and Flexible (guided/mixed).'
    },
    {
      id: 'fc-11',
      tag: 'EXPOUNDED · CMDB',
      q: 'What are the two core CMDB base tables, and what does CSDM stand for?',
      a: 'Base tables: cmdb_ci (Configuration Items) and cmdb_rel_ci (CI relationships). CSDM = Common Service Data Model, the standard data model blueprint for organizing service data.'
    },
    {
      id: 'fc-12',
      tag: 'EXPOUNDED · NAVIGATION',
      q: 'What do .list, .LIST, .form, and .config do in the Filter Navigator?',
      a: '.list opens the table list in the current tab; .LIST opens it in a NEW tab; .form opens a new record form; .config opens all Business Rules, Client Scripts, UI Policies, Dictionary Entries, and ACLs for that table in one view.'
    },
    {
      id: 'fc-13',
      tag: 'EXPOUNDED · SECURITY',
      q: 'What elevated role is required to create or edit ACLs, and what is the Group best practice?',
      a: 'Elevate to security_admin (User Menu > Elevate Role) to edit ACLs. Best practice: Assign Roles to Groups, and add Users to Groups—never assign roles directly to individual users.'
    },
    {
      id: 'fc-14',
      tag: 'EXPOUNDED · KNOWLEDGE & CATALOG',
      q: 'How do User Criteria labels differ between Knowledge Management and Service Catalog?',
      a: 'Knowledge Management uses Can Read / Can Contribute on Knowledge Bases. Service Catalog uses Available For / Not Available For on Catalog Items.'
    },
    {
      id: 'fc-15',
      tag: 'EXPOUNDED · TRAPS',
      q: 'Why must you NEVER put current.update() inside a Before or After Business Rule?',
      a: 'In a Before BR, ServiceNow already commits current automatically; in either Before or After, calling current.update() re-triggers the save pipeline and can cause infinite recursive loops.'
    },
    {
      id: 'fc-16',
      tag: 'EXPOUNDED · AUTOMATION',
      q: 'What are the core building blocks of Workflow Studio / Flow Designer, and how are variables passed?',
      a: 'Core building blocks: Trigger + Actions (plus reusable Subflows and Integration Hub Spokes). Dynamic values are passed between steps via Data Pills.'
    },
    {
      id: 'fc-17',
      tag: 'EXPOUNDED · DEBUGGING',
      q: 'How do you quickly decide whether to debug client-side vs. server-side?',
      a: 'If a field value or state is wrong BEFORE saving, debug client-side (UI Policy, Client Script, Field Watcher). If it fails AFTER saving or during an import/API call, debug server-side (Business Rule, Data Policy, ACL).'
    },
    {
      id: 'fc-18',
      tag: 'EXPOUNDED · DATA MODEL',
      q: 'What is a sys_id, and why isn’t the Number field the primary key?',
      a: 'sys_id is a 32-character globally unique ID (GUID) assigned to every record that never repeats anywhere on the platform. Number (e.g., INC0010001) is just a human-readable display field.'
    }
  ],

  /* ========================================================================
     06B // INTERACTIVE CSA SCENARIO PRACTICE QUIZ (18 EXAM-STYLE QUESTIONS)
     ======================================================================== */
  practice: [
    {
      domain: 'Domain 6 · Tool Selection',
      q: 'An administrator must require the “Resolution code” field whenever an Incident is closed—whether closed in the web form, mobile app, Import Set, or inbound REST API. Which feature meets this constraint?',
      options: ['UI Policy', 'Client Script (onSubmit)', 'Data Policy', 'Form Layout'],
      answer: 2,
      why: 'Data Policies enforce Mandatory and Read-only rules on the server everywhere data enters (forms, mobile, Import Sets, APIs). UI Policies and Client Scripts only run in the browser form.'
    },
    {
      domain: 'Domain 5 · Dictionary',
      q: 'You need to make the inherited “Assignment group” field mandatory on Incident records ONLY, without making it mandatory on Problem or Change Request records. What should you configure?',
      options: [
        'Edit the Dictionary Entry on the Task table',
        'Create a Dictionary Override on the Incident table',
        'Personalize the Incident form layout',
        'Create an Import Set Transform Map'
      ],
      answer: 1,
      why: 'A Dictionary Override lets a child table (Incident) override an inherited parent (Task) field’s behavior without altering Task or sibling tables.'
    },
    {
      domain: 'Domain 6 · Execution Order',
      q: 'Which Business Rule timing executes BEFORE the form finishes loading in the browser and is used to pass server values to Client Scripts via g_scratchpad?',
      options: ['Before', 'After', 'Async', 'Display'],
      answer: 3,
      why: 'Display Business Rules run right before the form renders and populate g_scratchpad so Client Scripts have server data without extra server roundtrips.'
    },
    {
      domain: 'Domain 5 · ACL Security',
      q: 'A user passes the Field-level Read ACL for `incident.short_description`, but fails the Table-level Read ACL for `incident`. What happens when they open the Incident record?',
      options: [
        'They can read short_description only because the field rule is more specific',
        'Access is denied because a user must pass BOTH Table-level AND Field-level ACL checks',
        'Access is granted if they have a UI Policy making the field visible',
        'Access is granted automatically for read-only fields'
      ],
      answer: 1,
      why: 'ACLs follow a strict two-axis evaluation: you must pass Table-level AND Field-level checks, and inside a matching ACL you must pass Roles → Condition → Script.'
    },
    {
      domain: 'Domain 5 · Import Sets',
      q: 'An admin imports a CSV of 100 assets using an Import Set and Transform Map, then fixes a typo in the CSV and runs the exact same import again. Now there are 200 asset records instead of 100. What was missed?',
      options: [
        'An Update Set was not marked Complete',
        'No Coalesce field was set on the Transform Map',
        'The Data Policy was inactive',
        'The Import Set table was not extended from Task'
      ],
      answer: 1,
      why: 'Without a Coalesce field, ServiceNow has no unique match key and always inserts every row as a brand-new record—creating duplicates on every re-run.'
    },
    {
      domain: 'Domain 2 · Config vs. Personalize',
      q: 'A service desk agent clicks the gear icon on the Incident list to add the “Updated by” column to their view. Who sees this change, and is it captured in the active Update Set?',
      options: [
        'All ITIL users see it; captured in the active Update Set',
        'Only that agent sees it; NOT captured in an Update Set',
        'All users in the agent’s group see it; captured in the Default Update Set',
        'Only admins see it; captured in an Import Set'
      ],
      answer: 1,
      why: 'Using the list gear icon is Personalization—it affects only that individual user and is never recorded in an Update Set. Configure > List Layout affects all users and IS captured.'
    },
    {
      domain: 'Domain 4 · Service Catalog',
      q: 'HR wants a single self-service request for New Hire Onboarding that bundles a laptop, building badge, email account, and VPN access into one submission. Which catalog tool fits best?',
      options: ['Record Producer', 'Order Guide', 'Single Catalog Item', 'Visual Task Board'],
      answer: 1,
      why: 'An Order Guide bundles multiple catalog items into one cohesive request (1 REQ with multiple RITMs). A Record Producer creates a direct task record (like Incident), and a Catalog Item requests one item.'
    },
    {
      domain: 'Domain 4 · Service Catalog',
      q: 'An employee uses the Service Portal to submit a simplified “Report a Broken Printer” form that directly creates an Incident record (`INC0010512`). What catalog feature was used?',
      options: ['Catalog Item', 'Order Guide', 'Record Producer', 'Variable Set'],
      answer: 2,
      why: 'A Record Producer presents a catalog-style self-service form that creates a record directly on a target table (such as `incident`) instead of generating a REQ/RITM/SCTASK chain.'
    },
    {
      domain: 'Domain 3 · Notifications',
      q: 'Which three tabs define an Email Notification record in `All > System Notification > Email > Notifications`?',
      options: [
        'Trigger, Conditions, Actions',
        'When to send, Who will receive, What it will contain',
        'Roles, Condition, Script',
        'Source, Staging, Target'
      ],
      answer: 1,
      why: 'Every Email Notification is structured around three required tabs: When to send (trigger), Who will receive (audience), and What it will contain (subject/message).'
    },
    {
      domain: 'Domain 6 · Update Sets',
      q: 'Which sequence accurately represents the five-stage lifecycle of an Update Set moving from Dev to Production?',
      options: [
        'Draft → Tested → Exported → Imported → Live',
        'In Progress → Complete → Retrieved → Previewed → Committed',
        'New → Active → Staged → Transformed → Closed',
        'Open → Ready → Previewed → Retrieved → Committed'
      ],
      answer: 1,
      why: 'Update Sets move strictly through: In Progress → Complete → Retrieved → Previewed → Committed. Always Preview and resolve collisions before Commit.'
    },
    {
      domain: 'Domain 6 · Traps',
      q: 'While developing a custom feature in an active Local Update Set, an admin creates 2 UI Policies, 1 Business Rule, 3 test Users, and 5 test Incidents. Which artifacts are captured in the Update Set?',
      options: [
        'All 11 records (UI Policies, Business Rule, Users, and Incidents)',
        'Only the 2 UI Policies and 1 Business Rule',
        'Only the 3 Users and 5 Incidents',
        'Only the Business Rule because UI Policies are client-side'
      ],
      answer: 1,
      why: 'Update Sets capture configuration changes (UI Policies, Business Rules, forms, ACLs) and NEVER capture transactional data (Users, Groups, Incidents, Knowledge articles).'
    },
    {
      domain: 'Domain 6 · Scripting Trap',
      q: 'A developer writes `current.priority = 1; current.update();` inside a Before Update Business Rule on Incident. Why is this flagged during code review?',
      options: [
        'Before Business Rules cannot read or write fields on `current`',
        'Calling `current.update()` in a Before BR is unnecessary and can cause infinite recursive loops',
        'Priority can only be changed by an ACL script',
        'Before Business Rules only run in the browser'
      ],
      answer: 1,
      why: 'ServiceNow automatically commits `current` right after a Before Business Rule finishes. Putting `current.update()` inside a Before or After BR triggers redundant saves and recursive loops.'
    },
    {
      domain: 'Domain 1 · Navigation Shortcuts',
      q: 'You want to inspect every Business Rule, Client Script, UI Policy, Dictionary Entry, and ACL associated with the Incident table in one unified view. What should you type into the Filter Navigator?',
      options: ['incident.list', 'incident.LIST', 'incident.config', 'incident.form'],
      answer: 2,
      why: '`<table>.config` opens the full table configuration view showing all scripts, policies, dictionary entries, and ACLs attached to that table.'
    },
    {
      domain: 'Domain 3 · Visual Task Boards',
      q: 'A team wants a Visual Task Board whose lanes automatically mirror the Incident `State` field so dragging a card from “In Progress” to “Resolved” updates the actual Incident record. Which VTB type should they use?',
      options: ['Freeform', 'Data-Driven', 'Static', 'Catalog'],
      answer: 1,
      why: 'Data-Driven Visual Task Boards stay synchronized directly to a chosen table field (like State or Priority). Freeform uses manual lanes unconnected to table field updates.'
    },
    {
      domain: 'Domain 5 · Roles & Groups',
      q: 'What is ServiceNow’s best practice for granting the `itil` role to 15 new support analysts so permissions stay easy to revoke when someone leaves the team?',
      options: [
        'Assign the `itil` role directly to each of the 15 user records',
        'Assign the `itil` role to a Group and add the 15 Users to that Group',
        'Create 15 separate ACL scripts checking each user’s email address',
        'Use a UI Policy to enable ITIL modules on login'
      ],
      answer: 1,
      why: 'Role inheritance flows down through Groups: assign Roles to Groups and add Users to Groups. Removing a user from the group automatically removes those inherited roles.'
    },
    {
      domain: 'Domain 5 · CMDB & CSDM',
      q: 'Which two base tables store Configuration Items and the relationships connecting them in the ServiceNow CMDB?',
      options: [
        '`task` and `task_rel`',
        '`cmdb_ci` and `cmdb_rel_ci`',
        '`sys_asset` and `sys_ci_link`',
        '`alm_hardware` and `sc_task`'
      ],
      answer: 1,
      why: '`cmdb_ci` is the base table for Configuration Items and `cmdb_rel_ci` stores CI-to-CI relationships, structured following the Common Service Data Model (CSDM).'
    },
    {
      domain: 'Domain 4 · Knowledge Management',
      q: 'How do administrators restrict which users can view articles vs. author new articles inside a specific Knowledge Base?',
      options: [
        'Using Data Lookup Definitions',
        'Using User Criteria (Can Read / Can Contribute)',
        'Using Before Query Client Scripts',
        'Using Update Set Batching'
      ],
      answer: 1,
      why: 'Knowledge Bases control access through User Criteria using Can Read and Can Contribute (whereas Service Catalog items use Available For / Not Available For).'
    },
    {
      domain: 'Domain 6 · Debugging Split',
      q: 'When an agent selects Category = “Hardware” on an Incident form, the Priority field unexpectedly clears BEFORE they click Save. Where should you look first?',
      options: [
        'Async Business Rules and Scheduled Jobs',
        'Client-side logic: UI Policies, Client Scripts, and Field Watcher',
        'Import Set Transform Maps',
        'Outbound REST Messages'
      ],
      answer: 1,
      why: 'Anything happening immediately on screen BEFORE saving is client-side (UI Policy, Client Script, Field Watcher). Failures happening AFTER saving are server-side (Business Rule, Data Policy, ACL).'
    }
  ],

  /* ========================================================================
     QUICK SIDEBAR GLOSSARY & OFFICIAL LINKS
     ======================================================================== */
  glossary: [
    ['sys_id', '32-character globally unique ID (GUID) assigned to every record on the platform.'],
    ['g_scratchpad', 'Object populated by a Display Business Rule to pass server data to Client Scripts before form load.'],
    ['g_form / g_user', 'Core client-side JavaScript APIs used inside Client Scripts to manipulate form fields and check user roles.'],
    ['current / previous', 'Server-side GlideRecord objects available in Business Rules representing new vs. prior record values.'],
    ['UI Policy', 'No-code client-side rule setting Mandatory, Read-only, Visible, or clearing a value on a form.'],
    ['Data Policy', 'Server-enforced Mandatory & Read-only rule applied across forms, Import Sets, mobile, and APIs.'],
    ['Dictionary Override', 'Changes inherited parent-field behavior on a specific child table (e.g., Incident) without altering Task.'],
    ['ACL', 'Server-side CRUD rule evaluated Table → Field, requiring Roles → Condition → Script (answer = true).'],
    ['security_admin', 'Elevated role required before an admin can create, modify, or delete Access Control (ACL) rules.'],
    ['Import Set', 'Temporary staging table holding raw external rows before a Transform Map moves them to a target table.'],
    ['Coalesce', 'Transform Map unique match key: Match = UPDATE, No Match = INSERT, No Coalesce = duplicates.'],
    ['Update Set', 'Container moving configuration changes (Dev → Test → Prod); never captures transactional data.'],
    ['REQ / RITM / SCTASK', 'Service Catalog fulfillment chain: Request → Requested Item → Catalog Task (1 → many → many).'],
    ['Record Producer', 'Catalog-style simplified form that creates a task/record directly (e.g., Incident) without REQ/RITM.'],
    ['Order Guide', 'Bundles multiple related Catalog Items into one unified request (e.g., New Hire Onboarding).'],
    ['User Criteria', 'Defines audience eligibility: Can Read / Can Contribute (Knowledge) or Available For / Not Available For (Catalog).'],
    ['Data Pills', 'Visual variable tokens in Workflow Studio / Flow Designer that pass outputs from triggers/actions to later steps.'],
    ['CMDB / CSDM', 'CMDB stores CIs (`cmdb_ci`) & relationships (`cmdb_rel_ci`); CSDM is the standard service data model blueprint.'],
    ['IRE', 'Identification and Reconciliation Engine — prevents duplicate CIs and arbitrates multi-source CMDB updates.'],
    ['MID Server', 'Java agent running inside a private network for secure communication with on-prem systems behind a firewall.'],
    ['Dot-walking', 'Traversing a reference field to pull attributes from the referenced record (e.g., `caller_id.department`).'],
    ['PDI', 'Personal Developer Instance — free non-production ServiceNow sandbox for hands-on CSA exam practice.']
  ],
  official: [
    ['CSA Mainline Exam Blueprint (January 2026)', 'https://learning.servicenow.com/kb?id=kb_article_view&sysparm_article=KB0011554'],
    ['CSA Learning Path — ServiceNow University', 'https://learning.servicenow.com/lxp/en/now-platform/certified-system-administrator-csa-learning-path?id=learning_path_prev&path_id=cc4919c6dbdeb700760a710439961966&spa=1'],
    ['ServiceNow Developer Program (Free PDI)', 'https://developer.servicenow.com/'],
    ['ServiceNow Product Documentation', 'https://www.servicenow.com/docs/']
  ]
};
