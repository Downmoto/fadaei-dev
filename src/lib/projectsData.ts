interface Project {
  slug: string;
  title: string;
  description: string;
  links: string[];
  content: string;
}

interface MlProject {
  slug: string;
  title: string;
  description: string;
  link: string;
  content: string;
}

export const projects: Project[] = [
  {
    slug: 'ethos',
    title: 'Ethos · Local agent automation harness',
    description:
      'A Rust-based Linux service and CLI laying the groundwork for local agent automation and workflows.',
    links: ['https://github.com/Downmoto/ethos'],
    content: `
<section>
  <p>
    Ethos is an automation harness for agents that I’m rebuilding in Rust. Version 0.1.0 focuses on running
    and managing a local instance: the CLI can initialize it, check its status, validate configuration, and
    request a graceful shutdown.
  </p>

  <p>
    I wanted the service to distinguish a clean shutdown from an interrupted run. It records run state in
    SQLite and marks a run clean only after shutdown is confirmed. If the process exits unexpectedly, that
    record tells the next run to attempt recovery before reporting itself ready.
  </p>

  <p>
    An earlier Python prototype explored model integrations, tool execution, and a FastAPI interface. Those
    features are separate from the current Rust release.
  </p>
</section>
    `
  },
  {
    slug: 'aethellib',
    title: 'aethellib',
    description: "Composable text generation primitives over target-specific TOML corpora with provenance tracking.",
    links: ["https://github.com/Downmoto/aethellib", "https://crates.io/crates/aethellib"],
    content: `
<section>
  <p>
    aethellib is a Rust library for composable text generation from target-specific TOML corpora,
    with built-in source provenance tracking. The library focuses on loading and validating attributed
    documents into a single-target corpus, then pooling values by section and field so generation rules
    can operate predictably and transparently.
  </p>

  <p>
    The generation engine is built around composable rules rather than a rigid DSL. You can combine
    primitives like literals, picks, and concatenation to construct outputs step by step, while the
    engine stores prior results in context for reuse across rules. This makes complex generation flows
    easier to reason about and extend.
  </p>

  <p>
    A core differentiator is provenance as a first-class concept. Generated values preserve traceable
    source metadata, so outputs can be inspected and explained back to the originating corpus values.
    That traceability is especially useful when generation quality, data lineage, or debugging clarity
    matters.
  </p>

  <p>
    The project is currently at version <strong>0.8.4</strong> and under active development. It is
    published on crates.io and can be installed with <code>cargo add aethellib</code>. For a complete
    reference workflow, the repository includes a runnable example that demonstrate corpus loading,
    rule composition, and context-based output retrieval in practice.
  </p>
</section>
    `
  },
  {
    slug: 'pubsie',
    title: 'Pubsie',
    description: 'A JavaScript package for parsing EPUB files and extracting their contents.',
    links: ['https://github.com/Downmoto/pubsie', 'https://www.npmjs.com/package/pubsie'],
    content: `
<section>
  <p>
    Pubsie is an open-source Node.js library I developed to simplify the process of parsing EPUB files.
    It allows developers to efficiently extract essential components such as metadata, chapters,
    and other resources from EPUB files within JavaScript applications.
  </p>

  <p>
    The library features an event-driven architecture, providing robust error handling and facilitating
    asynchronous operations during the parsing process. To enhance performance, Pubsie includes a
    caching mechanism that stores parsed data, reducing the need for repeated parsing and improving
    data retrieval speed.
  </p>

  <p>
    In building Pubsie, I focused on compliance with EPUB specifications to ensure broad compatibility
    with standard-compliant files. The project is available on npm, complete with detailed documentation
    and usage examples to assist developers in integrating it into their applications.
  </p>
</section>
    `
  },
  {
    slug: 'moneymap',
    title: 'MoneyMap',
    description: 'Budgeting application with AI financial assistant',
    links: ['https://github.com/PRJ666Group1/MoneyMap'],
    content: `
<section>
  <p><em>Capstone Project | Team Lead & Scrum Master</em></p>

  <p>
    Moneymap is a full-stack personal finance tracking application developed as part of a capstone project.
    As the team lead and Scrum Master, I directed a team of developers and designers through the full Agile
    development process, from planning and architecture to final delivery.
  </p>

  <p>
    The core of Moneymap is an AI-powered assistant designed to help users make sense of their finances.
    Users can interact with the assistant to ask questions, get personalized insights, and receive
    context-aware summaries based on their spending habits, budgets, and trends. This conversational layer
    made financial data more accessible and actionable.
  </p>

  <p>
    In addition to leading sprints and team coordination, I contributed to both front-end and back-end development.
    The application features automated expense categorization, budget tracking, and data visualizations to give
    users a clear picture of their financial health. We conducted multiple rounds of usability testing to refine
    the interface and improve the user experience.
  </p>

  <p>
    Moneymap demonstrated our team's ability to integrate AI with financial tools to create a modern,
    responsive application that turns complex data into clear, useful guidance.
  </p>
</section>
    `
  }
];

export const mlProjects: MlProject[] = [
  {
    slug: 'nlp-phishguard',
    title: 'nlp-PhishGuard',
    description: 'Transformer-based phishing email classifier with token-level interpretability and CLI/web inference.',
    link: 'https://github.com/Downmoto/nlp-PhishGuard',
    content: `
<section>
  <p>
    NLP-PhishGuard is a supervised natural language processing project focused on phishing email detection.
    The core challenge addressed in this work is that many modern phishing messages are professionally written
    and semantically similar to legitimate business communication, making rule-based filtering alone
    unreliable in real-world settings.
  </p>

  <p>
    The pipeline was designed end-to-end to be reproducible and practical, covering ingestion of labeled
    corpora, preprocessing, stratified train-validation-test splitting, transformer fine-tuning,
    checkpointing, and final evaluation. This structure made it possible to measure generalization on held-out
    data while maintaining a clear engineering workflow for retraining and iteration.
  </p>

  <p>
    Beyond predictive performance, the project emphasizes interpretability and usability. Token-level
    attribution helps inspect why a message was flagged, and the final model is packaged for both command-line
    usage and lightweight web-based inference, making it easier to integrate into practical security workflows.
  </p>
</section>
    `
  },
  {
    slug: 'cv-spac',
    title: 'CV_SPAC',
    description: 'End-to-end ALPR system for parking access control with plate detection, OCR, and resident matching.',
    link: 'https://github.com/Downmoto/CV_SPAC',
    content: `
<section>
  <p>
    CV_SPAC is an end-to-end computer vision project for automated parking access control using license plate
    recognition. The system is motivated by the limitations of manual checkpoints, keypad-based entry,
    and card-based access methods, which add recurring operational overhead and can still fail in routine
    use because of process friction or human error.
  </p>

  <p>
    The implementation combines a lightweight plate detector, OCR with preprocessing, text normalization,
    and resident-database matching with both exact and fuzzy strategies. This integration focus is central to
    the project, since robust access-control behavior depends on pipeline quality across stages rather than
    any single model metric.
  </p>

  <p>
    The final output produces grant-or-deny decisions with confidence scores and supports reproducible
    evaluation against labeled ground truth. The project is packaged as a configurable CLI pipeline so it can
    be tested, tuned, and deployed with predictable behavior in real access-control scenarios.
  </p>
</section>
    `
  }
];
