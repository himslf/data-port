/**
 * ServiceNow CSA study curriculum aligned to the January 2026 official mainline blueprint.
 * Educational companion, not a substitute for current ServiceNow University course materials.
 */
export const SERVICENOW_CURRICULUM = {
  eyebrow: 'MODULE 04 · SERVICENOW ADMINISTRATION',
  title: 'ServiceNow platform & CSA preparation',
  intro: 'A substantial beginner-to-exam-prep curriculum covering the platform, administration, collaboration, self-service, automation, data, security, integrations, and controlled customization. Learn the concept, understand the administrator’s decision, then practice it in a Personal Developer Instance (PDI).',
  stats: [
    ['6', 'official exam domains'],
    ['100%', 'blueprint coverage'],
    ['60 / 90', 'questions / minutes']
  ],
  notice: 'Blueprint alignment: ServiceNow’s January 2026 CSA Mainline Exam Blueprint. Domain weights and objectives can change; always compare this guide with the latest official blueprint and your enrolled ServiceNow University learning path before scheduling an exam.',
  sections: [
    {
      title: '01 · Platform overview & navigation',
      weight: '7% of CSA exam',
      level: 'Domain 1',
      body: 'ServiceNow is a cloud platform for digitizing and automating work. It combines a shared data model, configurable applications, workflow automation, user experiences, security controls, and integrations. An instance is a customer-specific environment with its own data, configuration, users, and applications.',
      bullets: [
        'Platform capabilities: workflow, service management, automation, reporting, integration, application development, and AI-enabled experiences (availability depends on product, licensing, and release).',
        'Instance: an environment with a unique URL and its own configuration/data. Common environment strategy: development → test → production; organizations may add staging or other environments.',
        'Next Experience: the modern user experience. Unified Navigation provides access to applications, modules, favorites, history, and search; exact labels can vary by release and configuration.',
        'Application: a collection of capabilities for a business purpose. Module: a navigable entry within an application. Do not confuse an application with a module.',
        'All menu: browse applications/modules available to the user. Favorites: save frequently used destinations. History: revisit recently opened records.',
        'Lists show multiple records; forms show one record. A record is a row in a table; a field is a column/attribute.',
        'Personalization changes an individual user’s experience; configuration changes platform behavior or shared experience. Know the difference before changing a system.',
        'Use search to locate records and navigation destinations. Access is still governed by roles, ACLs, and application configuration.'
      ],
      example: 'A support analyst opens All → Service Desk → Incidents, filters the list to their assignment group, opens INC record, updates work notes, and assigns it to a technician. The incident is a record in the Incident table; the navigation path is a module.',
      tip: 'CSA questions often test the distinction between application, module, table, record, field, list, and form. Learn the vocabulary precisely.'
    },
    {
      title: '02 · Instance configuration',
      weight: '10% of CSA exam',
      level: 'Domain 2',
      body: 'Instance configuration is the controlled setup of applications, plugins, user interfaces, and shared behavior. Administrators should understand what a change affects, who it affects, and how it moves safely between environments.',
      bullets: [
        'Applications and plugins extend platform capability. Check dependencies, licensing/entitlements, compatibility, and impact before activation. A plugin can add tables, modules, roles, flows, and other artifacts.',
        'Personalization is usually user-specific: list columns, filters, favorites, and preferences. Configuration is broader: form layouts, dictionary settings, UI policies, application menus, and shared platform behavior.',
        'Common UI components: application navigator/unified navigation, lists, forms, related lists, activity stream, workspaces, dashboards, and contextual menus.',
        'Form layout controls field placement and sections. Form design/configuration can add fields, related lists, annotations, and formatting. Avoid changing production forms without testing.',
        'Dictionary entries define field metadata such as label, type, length, default value, reference table, mandatory/read-only behavior, and attributes.',
        'System properties centralize configurable values. Change only when the behavior is understood and the change is documented.',
        'Branding and theming can shape the experience, but visual customization should not impair accessibility or usability.',
        'Application scope separates application artifacts and controls cross-scope access. Know global scope versus a scoped application and why scope boundaries matter.',
        'Plugin installation and upgrades should follow change governance; do not assume activating a plugin is a reversible cosmetic action.'
      ],
      example: 'A team wants the Incident form to show “Business service” near the top. An administrator evaluates the form layout/configuration, tests in a development instance, checks role visibility and impact, then promotes the approved configuration.',
      tip: 'Ask: is this user personalization, shared configuration, application installation, or data change? The answer determines the right tool and change process.'
    },
    {
      title: '03 · Configuring applications for collaboration',
      weight: '20% of CSA exam',
      level: 'Domain 3',
      body: 'Collaboration features help users create, route, work, communicate about, and report on records. The CSA expects familiarity with list/form anatomy, task behavior, visual work tools, notifications, and reporting.',
      bullets: [
        'List anatomy: column headers, rows, list controls, filter builder, breadcrumbs, search, pagination, personalization, and context menus. A list displays records from one table.',
        'Filter conditions use field / operator / value. Combine conditions with AND/OR carefully. Breadcrumbs summarize an applied filter and can help remove individual conditions.',
        'Dot-walking follows a reference field to a field on the referenced record, such as Incident → Caller → Department. It does not create a new database column.',
        'Form anatomy: header, form fields, sections, related lists, activity stream, buttons/actions, and contextual menus. A related list displays records related to the current record.',
        'Form templates apply predefined field values. Save options differ: Save typically commits and returns to the record/list; Update saves the record. Exact UI wording can vary.',
        'Task is a foundational table pattern. Incident, Problem, Change Request, and many other work records extend Task and inherit common fields such as number, state, assignment group, assigned_to, priority, and description.',
        'Task management: assignment group is the team responsible; assigned_to is the individual owner. A task can be assigned to a group before an individual is selected.',
        'Visual Task Boards (VTBs) organize work as cards and lanes. They are a visual work-management layer, not a replacement for the underlying records.',
        'Notifications can be triggered by record events or configured conditions. Recipients may be users, groups, roles, or email addresses depending on configuration. Understand when to send, who receives, and what content is included.',
        'Reports summarize records using filters, grouping, aggregation, and visualization. Dashboards collect visualizations for a role or audience. Platform Analytics capabilities depend on entitlement and release.',
        'Tags help categorize or find records; they are not a replacement for structured fields or governed taxonomy.',
        'SLA definitions attach service commitments to task records and track elapsed business time against conditions, schedules, and pause/stop behavior. Distinguish SLA definition, SLA record/instance, and breach.'
      ],
      example: 'An incident list filtered to Assignment group is Network Support AND State is not Closed. The administrator adds Priority and Caller columns, saves a reusable filter, and creates a report counting open incidents by priority.',
      tip: 'Do not mix up Assignment group (team) and Assigned to (person). Also know that dot-walking traverses a reference; it is not a SQL join you manually write.'
    },
    {
      title: '04 · Self-service & automation',
      weight: '20% of CSA exam',
      level: 'Domain 4',
      body: 'Self-service lets users resolve needs or request help without relying entirely on an agent. Automation connects triggers, conditions, actions, approvals, and records into repeatable processes.',
      bullets: [
        'Knowledge Management: knowledge bases contain articles; articles have ownership, workflow/state, visibility criteria, and feedback. Knowledge can support self-help and agent resolution.',
        'Knowledge article lifecycle commonly includes drafting, review/approval, publishing, retirement, and periodic review. Access may depend on user criteria and knowledge-base permissions.',
        'Service Catalog is a user-facing request experience. Catalogs contain categories and catalog items; items collect information through variables and can launch fulfillment.',
        'Catalog variables capture request details. Common types include single-line text, multi-line text, select box, multiple choice, checkbox, reference, date/time, and other release-dependent types.',
        'Variable Sets group reusable variables. UI policies and catalog client scripts can control variable visibility, mandatory state, and read-only behavior.',
        'Request hierarchy: REQ (Request) groups the overall request; RITM (Requested Item) represents a requested catalog item; SCTASK (Catalog Task) is fulfillment work. One REQ can contain multiple RITMs; a RITM can generate multiple tasks.',
        'Record Producer creates a record in a target table through a catalog-style form; it is not the same as a standard catalog item that fulfills a request.',
        'Order Guide helps users order multiple related catalog items together. Distinguish it from a single catalog item.',
        'Workflow Studio / Flow Designer builds automation with a trigger, conditions, actions, and flow logic. A flow can run from a record event, schedule, or other supported trigger.',
        'Actions are reusable units of work; subflows package reusable process logic. Test flows with representative data and inspect execution details.',
        'Approvals can be generated as part of a flow. Understand approver, approval record, approval state, rejection path, and what happens after approval.',
        'Virtual Agent provides conversational self-service. Topics, utterances, conversation flow, and integrations can guide users through common tasks; capabilities depend on product configuration.'
      ],
      example: 'Employee requests a laptop: catalog item collects model, location, and justification → manager approval → procurement task → fulfillment task → requester notification. The overall request, requested item, and fulfillment tasks are distinct records.',
      tip: 'Know the REQ → RITM → SCTASK relationship cold. It is one of the most useful ways to reason about catalog fulfillment.'
    },
    {
      title: '05 · Database management & platform security',
      weight: '30% of CSA exam',
      level: 'Domain 5 · Largest exam domain',
      body: 'ServiceNow stores platform data in relational tables. Administrators must understand schema, references, inheritance, imports, CMDB quality, and access controls. This is the largest domain in the January 2026 blueprint.',
      bullets: [
        'Table: collection of records. Field: attribute/column. Record: one row. Dictionary: metadata that defines fields and table behavior.',
        'Primary key: unique record identifier (commonly sys_id). Display value: human-readable value shown for a referenced record. Number fields may be readable identifiers but are not the underlying sys_id.',
        'Reference field stores a relationship to another record. Reference qualifiers constrain which records can be selected. Dot-walking accesses fields on the referenced record.',
        'Table extension: child tables inherit fields/behavior from parent tables. Task is a major base table; Incident, Problem, and Change Request extend Task. Understand inherited versus table-specific fields.',
        'Schema Map visualizes tables and relationships. Use it to understand references and inheritance before designing a new table.',
        'Application Access Controls (ACLs) govern who can perform operations such as create, read, write, and delete on tables/records and fields. Security is not simply hiding a field on a form.',
        'ACL evaluation considers operation, table/record, and field context. Matching rules, roles, conditions, and scripts determine access. A user must satisfy the applicable access requirements; do not assume a UI policy is security.',
        'Roles are assigned to users or groups and grant capabilities. Groups organize users and often receive roles; group membership can affect task assignment and access.',
        'Least privilege: grant only the access required. Avoid broad admin roles for convenience. Test as a representative non-admin user.',
        'Import Sets stage incoming data in import-set tables. A Transform Map maps source fields to target fields and controls how rows become target records.',
        'Coalesce identifies a matching target record using one or more fields; when a match is found the transform updates it, otherwise it inserts (subject to transform configuration). Choose a stable unique key.',
        'Field maps connect source fields to target fields. Transform scripts can adjust data during import. Transform events include onStart, onBefore, onAfter, and onComplete; use only when needed.',
        'Import troubleshooting: verify source headers, data types, reference values, coalesce key, transform map, rejected rows, and transform history. A successful import does not automatically mean the data is correct.',
        'CMDB stores Configuration Items (CIs) and relationships. A CI represents a component or service relevant to delivering/operating technology; examples include servers, applications, databases, network devices, and business services.',
        'CSDM (Common Service Data Model) provides a standard model and guidance for organizing service-related data and relationships. It helps align CMDB records with business/application/technical services.',
        'CMDB quality depends on completeness, correctness, compliance, and relationship health. Duplicate, stale, orphaned, or misclassified CIs reduce trust.',
        'Identification and Reconciliation Engine (IRE) helps identify CIs and reconcile incoming data to reduce duplicates and control which sources can update attributes. Do not treat every import as a simple insert.',
        'Security Center and platform security capabilities provide visibility and controls; available features depend on product and licensing. Shared responsibility means the provider secures the cloud service while customers remain responsible for their data, identities, access, configuration, and usage.'
      ],
      example: 'A CSV contains asset_tag, serial_number, model, and assigned_user. Load into an Import Set table, map fields through a Transform Map, coalesce on a governed unique identifier, validate reference fields, then verify the resulting CI records and relationships in the CMDB.',
      tip: 'This domain is 30% of the published exam weighting. Prioritize table inheritance, reference fields, ACLs, Import Sets/Transform Maps/coalesce, CMDB, and CSDM.'
    },
    {
      title: '06 · Data migration, integration & controlled customization',
      weight: '13% of CSA exam',
      level: 'Domain 6',
      body: 'This domain covers the mechanisms administrators use to control behavior, migrate configuration, and connect ServiceNow with other systems. The exam expects you to distinguish declarative configuration from scripts and understand safe promotion of changes.',
      bullets: [
        'UI Policy: client-side form behavior based on conditions; can make fields visible, mandatory, or read-only. It is primarily about the user interface.',
        'Data Policy: enforces data rules more broadly, including non-form contexts depending on configuration, such as imports or web services. It is not merely a visual form rule.',
        'Client Script: browser-side JavaScript that responds to form events such as onLoad, onChange, or onSubmit. Use for client interaction; do not rely on it as the only security/data-integrity control.',
        'Business Rule: server-side logic that runs around database operations. Common timings include before, after, async, and display. Conditions determine when it runs.',
        'Before Business Rule can modify the current record before it is saved. After runs after the database operation. Async runs in the background. Display runs before a form is presented and can populate g_scratchpad for client use.',
        'Avoid recursive Business Rules and unnecessary database queries. Use conditions and guard clauses; understand current, previous, and changes in the context of the rule.',
        'UI Action adds a button, link, or context menu action and may execute client-side, server-side, or both depending on configuration.',
        'Flow Designer is generally preferred for many declarative process automations; Business Rules are suited to server-side record logic. Avoid using scripts when a supported configuration meets the need.',
        'Scripting uses JavaScript. Common platform APIs include GlideRecord for querying/updating records, GlideSystem (gs) for system utilities, and GlideDateTime for date/time operations. API availability and behavior vary by execution context.',
        'GlideRecord basics: instantiate for a table, addQuery conditions, query, iterate with next(), read fields, and update/insert deliberately. Never run broad updates without a tested filter and clear rollback plan.',
        'Update Sets capture supported configuration changes for movement between instances. They are not a general data migration tool and do not capture every kind of record or artifact.',
        'Typical Update Set process: create/select a set → make configuration changes → mark complete → retrieve on target → preview → resolve problems → commit. Preview before commit.',
        'Do not make unrelated changes in one Update Set. Keep scope clear, use naming conventions, and validate dependencies and order of promotion.',
        'Application Repository / source control and application deployment mechanisms may be used for scoped application development; know the difference from classic Update Sets.',
        'Integrations connect ServiceNow to external systems using supported APIs and integration capabilities. REST is common; authentication, authorization, data mapping, error handling, rate limits, and monitoring matter.',
        'Data migration is not just copying rows: map fields, preserve references, handle duplicates, transform formats, validate counts, and reconcile source-to-target results.'
      ],
      example: 'Requirement: when a high-priority incident is created, notify the on-call group and create a follow-up task. Consider a Flow Designer trigger and actions for orchestration. Use a Business Rule only if server-side record logic is specifically required. A UI Policy would not be the correct tool to enforce the server-side process.',
      tip: 'A common exam trap is confusing UI Policy, Data Policy, Client Script, Business Rule, and Flow Designer. Memorize where each runs and what problem it solves.'
    },
    {
      title: '07 · Core ITSM process knowledge',
      weight: 'Supporting platform knowledge',
      level: 'Operational foundation',
      body: 'The CSA is a platform administration exam, not a specialist ITIL exam, but you should understand the work objects and why organizations use them.',
      bullets: [
        'Incident Management restores normal service as quickly as possible after an unplanned interruption or reduction in service quality. Focus: restore service, communicate, record resolution.',
        'Problem Management investigates underlying causes of incidents and reduces recurrence. A known error is a problem with a documented root cause/workaround.',
        'Change Enablement/Change Management assesses, authorizes, schedules, and coordinates changes to reduce risk. Common change types include standard, normal, and emergency; exact process is configured.',
        'Request Fulfillment handles user requests for services or information, often through the Service Catalog.',
        'Knowledge Management captures reusable information to support self-service and agents.',
        'Service Level Management defines service expectations. SLAs measure performance against commitments; schedules, conditions, pause conditions, and stop conditions matter.',
        'Major Incident is a high-impact incident requiring coordinated response and communication. Priority is commonly derived from impact and urgency, but exact matrix is configurable.',
        'Assignment group owns work as a team; assigned_to identifies the individual currently responsible. Work notes are internal; additional comments are generally customer-visible, subject to configuration.'
      ],
      example: 'A VPN outage generates many incidents. Incident Management restores access; Problem Management investigates the common cause; Change Enablement controls the permanent fix; Knowledge Management documents the workaround.',
      tip: 'Incident = restore. Problem = understand/prevent recurrence. Change = control modification. Request = fulfill a user ask.'
    },
    {
      title: '08 · Administrator practice lab sequence',
      weight: 'Hands-on readiness',
      level: 'Build in a PDI',
      body: 'The best preparation is to perform the tasks in a non-production Personal Developer Instance. Practice the action, inspect the record/table it creates, and verify the result using a second user or role where possible.',
      bullets: [
        'Lab A · Navigation: locate Incidents, open a record, personalize list columns, build a filter, save it, and add a favorite.',
        'Lab B · Forms: configure a form layout, add a related list, create a template, and compare user personalization with shared configuration.',
        'Lab C · Users/security: create a user, group, and role assignment; inspect role inheritance; configure a simple ACL in a safe test scope; test access as a non-admin.',
        'Lab D · Data model: inspect Task → Incident inheritance, create a small scoped table, add fields and a reference, and view the Schema Map.',
        'Lab E · Import: upload a small CSV, inspect the Import Set, create a Transform Map, map fields, configure coalesce, run the transform, and reconcile counts.',
        'Lab F · Collaboration: create a report, add it to a dashboard, configure a notification, and inspect who receives it.',
        'Lab G · Catalog: create a catalog item with variables, add a variable set, configure visibility/mandatory behavior, submit a request, and inspect REQ/RITM/SCTASK records.',
        'Lab H · Automation: build a Flow Designer flow with a trigger, condition, approval, action, and notification; test it with sample records.',
        'Lab I · Data quality: inspect CMDB CIs, relationships, duplicates, stale records, and identification/reconciliation behavior.',
        'Lab J · Change promotion: create an Update Set, make a small configuration change, complete it, retrieve it in another instance if available, preview, resolve, and commit.'
      ],
      example: 'Use a repeatable lab note: objective → setup → exact clicks/configuration → expected result → evidence → what could go wrong → cleanup/reset.',
      tip: 'Do not practice destructive changes in a production instance. Use a PDI or authorized development environment, and follow current platform instructions.'
    }
    ,
    {
      title: '09 · CSA exam blueprint, format, and readiness strategy',
      weight: 'Exam preparation',
      level: 'Put the domains together',
      body: 'Use the official blueprint as the source of truth. The January 2026 mainline specification lists six domains and gives Database Management and Platform Security the largest share. This guide follows those published weights, but the blueprint explicitly says its listed sub-skills are not an exhaustive list.',
      bullets: [
        'Domain 1 · Platform Overview and Navigation — 7%.',
        'Domain 2 · Instance Configuration — 10%.',
        'Domain 3 · Configuring Applications for Collaboration — 20%.',
        'Domain 4 · Self Service & Automation — 20%.',
        'Domain 5 · Database Management and Platform Security — 30%.',
        'Domain 6 · Data Migration and Integration — 13%.',
        'Published exam format: 60 questions in 90 minutes. The blueprint describes single-answer multiple-choice and multiple-select questions; for multiple-select, select all required correct responses. The published specification states partial credit is not provided for those items.',
        'Do not assume a universal 70% passing score. ServiceNow states that the cut score is not publicly shared and is not always 70%.',
        'ServiceNow recommends its official Welcome to ServiceNow and ServiceNow Administration Fundamentals preparation. Hands-on instance experience and the current enrolled learning path matter.',
        'Study proportionally to the published weights, but do not ignore small domains: a 7% domain still contributes questions and can distinguish a prepared candidate.',
        'Use active recall: explain the purpose of each feature, where it runs (client/server/platform), what record/table it affects, and which alternative tool is commonly confused with it.',
        'For every topic, pair a definition with a hands-on example. Build, inspect the resulting record, test permissions, and explain what would happen when the condition is false.',
        'Before registering, verify exam availability, fees, retake rules, delivery options, and current blueprint in ServiceNow University. Exam logistics and pricing can change.'
      ],
      example: 'A good revision loop: 1) read one blueprint objective; 2) explain it without notes; 3) perform it in a PDI; 4) inspect the resulting record/configuration; 5) answer a scenario question; 6) write down the distinction you initially missed.',
      tip: 'Do not memorize isolated definitions only. CSA questions often describe a situation and ask which platform feature is the best fit. Know the “why”, “where”, and “when” for each tool.'
    }
  ],
  comparisons: [
    ['UI Policy', 'Client-side form behavior', 'Show/hide, mandatory, or read-only fields for a form condition.'],
    ['Data Policy', 'Data integrity across supported entry paths', 'Enforce mandatory/read-only rules beyond only the visible form, depending on configuration.'],
    ['Client Script', 'Browser-side JavaScript', 'React to onLoad, onChange, or onSubmit in the user interface.'],
    ['Business Rule', 'Server-side record logic', 'Run before/after/async/display around record operations.'],
    ['Flow Designer', 'Declarative workflow automation', 'Connect triggers, conditions, approvals, actions, and reusable subflows.'],
    ['ACL', 'Authorization/security', 'Control who can create/read/write/delete a table or field. Not a cosmetic UI setting.'],
    ['Transform Map', 'Import transformation', 'Map staged import-set fields to target table fields and determine insert/update behavior.'],
    ['Update Set', 'Configuration migration', 'Move supported configuration changes between instances; not general bulk data migration.']
  ],
  glossary: [
    ['Instance', 'A ServiceNow environment with its own URL, data, configuration, and applications.'],
    ['Application', 'A collection of platform capabilities for a business purpose.'],
    ['Module', 'A navigable entry within an application.'],
    ['Table', 'A structured collection of records.'],
    ['Record', 'One row in a table.'],
    ['Field', 'A data attribute/column on a table.'],
    ['sys_id', 'The unique 32-character identifier commonly used to identify a record.'],
    ['Reference field', 'A field that points to a record in another table.'],
    ['Dot-walking', 'Accessing fields through a reference, such as caller.department.'],
    ['ACL', 'Access Control rule that governs an operation on a table/record/field.'],
    ['Import Set', 'A staging area/table for data being imported.'],
    ['Transform Map', 'Rules that map import-set data into a target table.'],
    ['Coalesce', 'A matching rule used to decide whether an import updates an existing record or inserts a new one.'],
    ['CI', 'Configuration Item: a component or service tracked in the CMDB.'],
    ['CMDB', 'Configuration Management Database containing CIs and their relationships.'],
    ['CSDM', 'Common Service Data Model: standard guidance for organizing service-related data.'],
    ['REQ / RITM / SCTASK', 'Request / Requested Item / Catalog Task in catalog fulfillment.'],
    ['PDI', 'Personal Developer Instance for learning and non-production experimentation.'],
    ['Update Set', 'A container for supported configuration changes moved between instances.'],
    ['Scope', 'An application boundary that helps isolate application artifacts and access.'],
    ['SLA', 'Service Level Agreement measurement against a defined service commitment.'],
    ['Business Rule', 'Server-side script/logic that runs around record database operations.']
  ],
  practice: [
    { q: 'Which statement best describes a ServiceNow module?', options: ['A database row', 'A navigable entry within an application', 'A field on a form', 'A unique instance URL'], answer: 1, why: 'An application groups capabilities; modules provide navigable entry points.' },
    { q: 'Which table is the common parent for Incident, Problem, and Change Request?', options: ['User', 'Task', 'CMDB', 'Knowledge'], answer: 1, why: 'These task records extend the Task table and inherit common task fields.' },
    { q: 'Which feature is primarily used to control whether a user can read or write a table or field?', options: ['UI Policy', 'ACL', 'Form Layout', 'Template'], answer: 1, why: 'ACLs are the platform authorization mechanism. Hiding a field is not security.' },
    { q: 'What is the purpose of a Transform Map?', options: ['Create a dashboard', 'Map import-set fields to target-table fields', 'Assign a role to a group', 'Create a notification'], answer: 1, why: 'Transform Maps define how staged import data becomes target records.' },
    { q: 'What does coalesce do in an import?', options: ['Formats a date', 'Matches source rows to existing target records', 'Creates a catalog variable', 'Schedules a report'], answer: 1, why: 'Coalesce fields identify a matching target record so the transform can update rather than insert a duplicate.' },
    { q: 'Which record represents the requested catalog item?', options: ['REQ', 'RITM', 'SCTASK', 'INC'], answer: 1, why: 'REQ is the overall request, RITM is the requested item, and SCTASK is fulfillment work.' },
    { q: 'Which is the best fit for browser-side behavior when a field changes on a form?', options: ['Client Script onChange', 'Import Set', 'Update Set', 'ACL only'], answer: 0, why: 'An onChange Client Script responds to a field change in the browser. Use server-side controls for data integrity/security.' },
    { q: 'Which tool is designed for declarative automation using triggers and actions?', options: ['Schema Map', 'Flow Designer', 'Dictionary', 'List Layout'], answer: 1, why: 'Flow Designer builds automation using triggers, conditions, actions, approvals, and reusable logic.' },
    { q: 'What is the main purpose of Problem Management?', options: ['Restore service as fast as possible', 'Investigate causes and reduce recurrence', 'Approve all catalog requests', 'Manage user passwords'], answer: 1, why: 'Incident Management restores service; Problem Management investigates underlying causes.' },
    { q: 'Which statement about Update Sets is most accurate?', options: ['They migrate every record in the database', 'They are intended for supported configuration changes between instances', 'They replace Import Sets', 'They are a user personalization feature'], answer: 1, why: 'Update Sets move supported configuration, not arbitrary business data.' },
    { q: 'What is the CMDB primarily used to store?', options: ['Only incidents', 'Configuration Items and their relationships', 'Only user passwords', 'Only catalog requests'], answer: 1, why: 'The CMDB tracks CIs and relationships that support technology/service operations.' },
    { q: 'Which domain has the largest weighting in the January 2026 CSA blueprint?', options: ['Platform Overview and Navigation', 'Instance Configuration', 'Database Management and Platform Security', 'Data Migration and Integration'], answer: 2, why: 'Database Management and Platform Security is weighted at 30%.' }
  ],
  official: [
    ['CSA Mainline Exam Blueprint (January 2026)', 'https://learning.servicenow.com/kb?id=kb_article_view&sysparm_article=KB0011554'],
    ['CSA Learning Path — ServiceNow University', 'https://learning.servicenow.com/lxp/en/now-platform/certified-system-administrator-csa-learning-path?id=learning_path_prev&path_id=cc4919c6dbdeb700760a710439961966&spa=1'],
    ['ServiceNow Developer Program', 'https://developer.servicenow.com/'],
    ['ServiceNow Product Documentation', 'https://www.servicenow.com/docs/']
  ]
};
