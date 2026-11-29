/**
 * Authentic Portfolio Data for Syed Saifuddin
 * Extracted directly from existing project repository & credentials.
 * ZERO AI slop, zero fabricated statistics, zero invented employers.
 */

export const profileData = {
    name: "Syed Saifuddin",
    title: "AI/ML Engineer",
    subtitle: "Python Developer",
    location: "Nagpur, India (Open to Relocate)",
    email: "ssaifssyed17@gmail.com",
    github: "https://github.com/coder6919",
    githubUsername: "coder6919",
    linkedin: "https://www.linkedin.com/in/syed-saifuddin-a56564217",
    leetcode: "https://leetcode.com/u/saif619",
    leetcodeUsername: "saif619",
    resumeUrl: "/Syed_Saifuddin_ResuMe.pdf",
    // Professional summary from the current resume.
    bio: "Python developer focused on AI/ML and agentic systems — building Retrieval-Augmented Generation (RAG) pipelines, LLM orchestration, and semantic search applications using Python, LangChain, vector databases, and the Claude API. Comfortable owning an AI system end-to-end: data ingestion, retrieval and ranking logic, grounded generation, and evaluation. Backed by a software engineering foundation (full-stack development, REST APIs, production deployment) that supports building and shipping complete, working systems rather than isolated notebooks. Actively deepening machine learning fundamentals, NLP, and deep learning (TensorFlow, Scikit-learn) through a structured AI/ML certification program.",
};

export const projectsData = [
    {
        id: "rag-support-agent",
        title: "RAG-Based Knowledge & Support Agent",
        category: "AI / RAG Agent",
        description: "Retrieval-Augmented Generation agent that answers questions from a real, messy document set (PDFs, tables, scanned files) with cited sources, addressing how support and knowledge teams waste time searching scattered internal docs.",
        highlights: [
            "Designed a hybrid retrieval pipeline (vector + keyword search) with cross-encoder reranking to improve retrieval precision over naive top-k vector search.",
            "Implemented grounded generation with explicit refusal behavior for out-of-scope questions to reduce hallucination; evaluated with the Ragas framework across a 21-question set — 0.97 faithfulness, 0.90 context precision, 0.95 context recall, and 10/12 passed on adversarial, refusal, and conflicting-source checks — versus a naive top-k-only baseline that scored 0% on context precision and recall.",
        ],
        stack: ["Python", "LangChain", "Claude API", "Qdrant", "Hybrid Search"],
        live: "https://ground-work-ashen.vercel.app/",
        github: "https://github.com/coder6919/GroundWork",
    },
    {
        id: "fraud-ring-detection",
        title: "Graph-Based Fraud Ring Detection",
        category: "Graph ML / Full Stack",
        description: "A graph investigation tool that models 590,540 transactions as 43,071 derived accounts and surfaces 86 candidate rings with Louvain community detection.",
        highlights: [
            "Downweighted common shared identifiers and recalibrated ring scoring after the full run showed that graph density alone offered little separation between candidates.",
            "At 76 alerts per method, ring detection captured 0.16% of labeled fraud on the full dataset. The Random Forest baseline recorded 0.93% recall on its held-out split. The two methods report precision at different units.",
            "Built a React and D3 graph explorer with ring and account drill-downs and a separate transaction-scoring view.",
        ],
        stack: ["Python", "NetworkX", "FastAPI", "React", "D3", "Scikit-learn"],
        live: "https://fraud-detection-ten-beryl.vercel.app/",
        github: "https://github.com/coder6919/fraud-detection",
    },
    {
        id: "video-streaming",
        title: "Video Streaming Platform",
        category: "Full Stack / Cloud",
        date: "Jan 2026",
        description: "A full-stack video library with search, channel management, Cloudinary uploads, and Plyr playback.",
        stack: ["React", "Node.js", "Express", "MongoDB", "Cloudinary", "Plyr"],
        thumbnail: "/yt1.webp",
        screenshots: ["/yt2.webp", "/yt3.webp"],
        github: "https://github.com/coder6919/youtube-clone",
    },
    {
        id: "patient-mgmt",
        title: "Patient Management System",
        category: "Microservices / Java",
        date: "Jan 2026",
        description: "Microservices architecture utilizing Spring Boot and Docker. Integrated gRPC for high-throughput, low-latency inter-service communication with PostgreSQL persistence.",
        stack: ["Java", "Spring Boot", "Docker", "PostgreSQL", "gRPC"],
        thumbnail: "/ptm1.webp",
        screenshots: ["/ptm1.webp", "/ptm2.webp"],
        github: "https://github.com/coder6919",
    },
    {
        id: "ai-lifesaver",
        title: "AI LifeSaver",
        category: "Real-time AI / Viz",
        date: "May 2025",
        description: "Real-time data visualization engine processing streaming inputs with sub-100ms update frequency over WebSockets and Apache Kafka pipelines.",
        stack: ["Next.js", "Kafka", "Python", "WebSockets"],
        thumbnail: "/ailivesaverhome.webp",
        screenshots: ["/lifesaverusage1.webp", "/lifesaverusage2.webp"],
        github: "https://github.com/coder6919",
    },
    {
        id: "movieflix",
        title: "MovieFlix SPA",
        category: "Frontend Architecture",
        date: "Nov 2025",
        description: "Engineered a multi-page Single Page Application using React Router v6, dynamic nested routing, and Appwrite Cloud Database for media indexing and search.",
        stack: ["React", "Tailwind CSS", "Appwrite", "React Router"],
        thumbnail: "/movieflx1.webp",
        screenshots: ["/movieflx2.webp", "/movieflx3.webp"],
        github: "https://github.com/coder6919",
    },
];

function findWorkspaceProject(id) {
    return projectsData.find((project) => project.id === id);
}

export const featuredProjects = [
    {
        id: "elan",
        title: "Elan",
        category: "Voice AI / Full Stack",
        description: "An AI interview coach for practicing technical interviews aloud, getting feedback, and tracking progress across sessions.",
        stack: ["Deepgram", "Claude", "ElevenLabs", "PostgreSQL"],
        live: "https://tryelan.com/",
        caseStudy: {
            role: "Independent software engineer",
            headline: "Practicing a technical interview out loud",
            heroCapture: {
                src: "elan/interview",
                compact: "elan/interview-mobile",
                compactSize: [600, 480],
                width: 1430,
                height: 671,
                alt: "Elan’s verbal interview ready for a spoken response.",
                caption: "Elan’s timed verbal interview",
            },
            progress: {
                src: "elan/progress",
                width: 761,
                height: 420,
                alt: "Elan’s analytics chart with example practice scores over time.",
                caption: "Example score history in the progress view",
            },
            problem: "Reading interview questions and explaining a solution aloud are different skills. I built Elan to give candidates a place to rehearse spoken answers, work through coding problems, and use feedback to guide their next practice session.",
            workflow: [
                { title: "Set the context", detail: "Choose an interview format or use a job description to guide practice." },
                { title: "Work through questions", detail: "Answer aloud in a timed verbal round. The coding lab supports practice in three languages." },
                { title: "Review and repeat", detail: "Review feedback and revisit session history to decide what to practice next." },
            ],
            pipeline: [
                { title: "Deepgram", detail: "Transcribes the candidate’s spoken answer." },
                { title: "Claude", detail: "Processes the transcript and generates the interviewer’s response." },
                { title: "ElevenLabs", detail: "Turns the interviewer’s response into audio." },
            ],
            architecture: {
                title: "Voice architecture",
                label: "Voice pipeline",
                intro: "A single voice turn takes the candidate’s speech and returns the interviewer’s response as audio.",
                detail: "REST APIs handle application operations, with PostgreSQL on Neon storing session data.",
            },
            decisions: [
                { title: "Separate the voice stages", detail: "Use dedicated services for transcription, language generation, and speech. Each stage has a clear input and output. The application still has to coordinate three services within a single interview turn." },
                { title: "Use a dedicated code runner", detail: "Send coding submissions to Judge0. That gives the coding lab a common execution interface across its supported languages and adds a separate service to coordinate." },
                { title: "Move application data to PostgreSQL", detail: "Migrate from MongoDB to PostgreSQL on Neon. A relational schema fits the links between users, sessions, and results that the history and analytics views need to query." },
            ],
            result: "Elan is live with timed verbal rounds, job-description-based practice, a coding lab, and session history and analytics. The progress view gives candidates a way to compare practice sessions over time.",
        },
    },
    {
        ...findWorkspaceProject("patient-mgmt"),
        description: "A Java microservices system that separates patient records, billing, and analytics. Services use gRPC for synchronous calls and Kafka for events.",
        stack: ["Java", "Spring Boot", "gRPC", "Kafka", "PostgreSQL", "Docker"],
        github: "https://github.com/coder6919/patient-management-system",
        caseStudy: {
            role: "Backend and microservices engineering",
            workflowTitle: "How a patient event moves",
            problem: "I split the patient management backend into three services so record management, billing, and analytics could each have a clear responsibility. The design uses a different communication pattern for handling a patient event and for making a call that needs a response.",
            workflow: [
                { title: "Manage a patient record", detail: "The patient service exposes CRUD REST APIs. The backend persists records in a normalized PostgreSQL schema." },
                { title: "Hand off to billing", detail: "The patient service publishes events to Apache Kafka. Billing consumes those events and processes them asynchronously." },
                { title: "Make a direct service call", detail: "Billing and analytics communicate over gRPC when the calling service needs a response." },
            ],
            architecture: {
                title: "Service architecture",
                label: "Service responsibilities",
                intro: "Java and Spring Boot implement the service boundaries. Kafka carries patient events to billing, while gRPC provides a request–response interface between billing and analytics.",
                detail: "PostgreSQL handles persistence, and Docker packages the services for the containerized setup.",
            },
            pipeline: [
                { title: "Patient service", detail: "Manages patient records and publishes events for billing." },
                { title: "Billing service", detail: "Processes patient events asynchronously and communicates with analytics over gRPC." },
                { title: "Analytics service", detail: "Separates analytics from patient records and billing." },
            ],
            decisions: [
                { title: "Use Kafka for the billing handoff", detail: "Billing can process patient events on its own schedule. The trade-off is that patient and billing state can reflect a change at different times." },
                { title: "Use gRPC for request–response calls", detail: "A direct call gives the caller a response in the same operation. It also makes that operation depend on the remote service responding." },
                { title: "Keep service and data boundaries explicit", detail: "The services separate related but distinct responsibilities. A normalized PostgreSQL schema structures the persisted records, and Docker gives each service a consistent environment." },
            ],
            outcomeTitle: "What the project demonstrates",
            result: "The project brings together a Spring Boot REST API, Kafka event consumption, gRPC service communication, PostgreSQL persistence, and Docker packaging in one backend. It shows how synchronous calls and asynchronous events can serve different parts of the same workflow.",
        },
    },
    {
        ...findWorkspaceProject("rag-support-agent"),
        title: "Groundwork",
        description: "Document Q&A that traces answers to their sources. Hybrid retrieval and reranking find relevant passages, with a confidence gate for questions the documents can’t support.",
        caseStudy: {
            role: "AI and retrieval engineering",
            headline: "Document answers with a source trail",
            heroCapture: {
                src: "groundwork/demo",
                compact: "groundwork/demo-mobile",
                compactSize: [592, 493],
                width: 1222,
                height: 570,
                alt: "Groundwork’s landing page introducing document Q&A with citations.",
                caption: "Groundwork’s demo landing page",
            },
            heroTone: "cool",
            workflowTitle: "From a question to its source",
            problem: "Internal policies, handbooks, and support notes often live in several places and formats. I built Groundwork to search those documents, show exactly where an answer came from, and decline when the retrieved evidence is too weak.",
            workflow: [
                { title: "Ask a question", detail: "Query the demo’s sample corpus or add a Markdown, text, or PDF document to the current session." },
                { title: "Get a grounded response", detail: "The system searches the corpus for relevant passages. When the evidence clears the confidence check, it streams an answer based on those passages." },
                { title: "Inspect the citation", detail: "Open a citation to see the source file, heading, and exact excerpt. If the evidence is weak, the demo returns a refusal." },
            ],
            architecture: {
                title: "Retrieval and generation",
                label: "Document-to-answer pipeline",
                intro: "The Python retrieval service separates document ingestion from answering. A question only reaches the generation stage after retrieval and a relevance check.",
                detail: "Generation receives the selected chunks as separate document blocks. Claude’s native citations map back to each block’s source metadata, and the citation data arrives with the final stream event.",
            },
            pipeline: [
                { title: "Ingest", detail: "Split documents by structure and index passages in Qdrant." },
                { title: "Retrieve and rerank", detail: "Fuse Voyage embeddings and BM25 results with reciprocal rank fusion. Cohere reranks the candidates." },
                { title: "Check relevance", detail: "Compare the top rerank score with a configured minimum. Skip generation when evidence is too weak." },
                { title: "Answer and cite", detail: "Ask Claude to answer from the selected passages and return native citations." },
            ],
            decisions: [
                { title: "Combine keyword and semantic retrieval", detail: "Keyword search helps preserve exact terms. Semantic search can surface relevant passages written in different words. Reranking adds a provider call but narrows the set sent to generation." },
                { title: "Gate before generation", detail: "A low top rerank score triggers refusal before the model call. A stricter threshold can also decline some questions the corpus could answer." },
                { title: "Map citations to document chunks", detail: "Use native citations with source metadata attached to each chunk. This keeps cited passages traceable and lets the interface show the original excerpt." },
            ],
            outcomeTitle: "Evaluation results",
            result: "I evaluated the improved pipeline with Ragas on 21 factual questions. Twelve separate checks covered refusals, adversarial inputs, and conflicting or superseded sources.",
            evaluation: {
                scores: [
                    { label: "Faithfulness", value: "0.97" },
                    { label: "Context precision", value: "0.90" },
                    { label: "Context recall", value: "0.95" },
                    { label: "Additional checks passed", value: "10 of 12" },
                ],
                note: "The basic search-only baseline recorded 0.00 context precision and recall on this evaluation. These scores apply to this test set.",
            },
        },
    },
];

export const additionalClassicProjects = [
    {
        id: "vaultbank",
        title: "VaultBank",
        category: "Full Stack / Java",
        description: "A banking simulation with savings and current accounts, transaction history, and a confirmation step for flagged transfers and withdrawals.",
        stack: ["Java", "Spring Boot", "Spring Security", "PostgreSQL", "React", "Docker"],
        github: "https://github.com/coder6919/valut-Bank",
        caseStudy: {
            role: "Java full-stack engineering",
            headline: "Account transfers and scheduled savings interest",
            heroCapture: {
                src: "vaultbank/sign-in",
                width: 580,
                height: 620,
                alt: "VaultBank’s public sign-in screen with blank email and password fields.",
                caption: "VaultBank’s sign-in screen captured from the local application",
            },
            heroTone: "navy",
            heroDetails: [
                { label: "Accounts", value: "Savings and current" },
                { label: "Money movements", value: "Deposits, withdrawals, and transfers" },
                { label: "Review", value: "Simulated confirmation for flagged transactions" },
            ],
            workflowTitle: "How a transfer works",
            problem: "I built VaultBank to explore how an account balance and its transaction history stay aligned when an operation completes immediately, waits for confirmation, or runs on a schedule.",
            workflow: [
                { title: "Start from an account", detail: "Sign in to the React app to open a savings or current account, view its transaction history, or submit a deposit, withdrawal, or transfer." },
                { title: "Validate and assess the transfer", detail: "The backend verifies account ownership and available funds. It then evaluates risk signals such as amount, repeated activity, or a new recipient." },
                { title: "Post or ask for confirmation", detail: "A transfer that clears the checks updates both balances and records the transaction. A flagged transfer waits for simulated confirmation, and the service checks the balance again before posting it." },
            ],
            architecture: {
                title: "Application architecture",
                label: "Request and persistence path",
                intro: "The React client calls a Spring Boot REST API. Spring Security authenticates requests using JWTs, and the application services enforce account ownership for protected account operations.",
                detail: "PostgreSQL stores accounts, transactions, risk flags, and interest rates. A Spring scheduler runs eligible savings-interest credits outside the interactive request flow.",
            },
            pipeline: [
                { title: "React interface", detail: "Account views, transaction forms, and transaction history." },
                { title: "Spring Boot services", detail: "Request authorization, transaction rules, and scheduled interest." },
                { title: "PostgreSQL", detail: "Account balances and transaction history, including flagged operations and interest credits." },
            ],
            decisions: [
                { title: "Post balance changes together", detail: "Update both accounts and the transfer record in one database transaction. This gives the transfer a single commit boundary." },
                { title: "Pause transactions that need confirmation", detail: "Keep a flagged operation in a separate state before moving funds. The rules are inspectable, and the simulation adds a confirmation step when they flag a transaction." },
                { title: "Check for a prior daily interest credit", detail: "Before posting savings interest, the scheduled job looks for a credit that day. Each interest credit is also recorded in transaction history." },
            ],
            outcomeTitle: "What the project demonstrates",
            result: "VaultBank connects the account UI, authorization, and money-movement rules to a persistent transaction history. The repository includes the React client and the Dockerized Spring Boot backend. The confirmation step is simulated for the portfolio project.",
        },
    },
    {
        ...findWorkspaceProject("fraud-ring-detection"),
        title: "Fraud Ring Detection",
        description: "A graph-based investigation tool that groups accounts by shared identifiers and visualizes candidate fraud rings.",
        stack: ["Python", "NetworkX", "FastAPI", "React"],
        caseStudy: {
            role: "Graph ML and full-stack engineering",
            heroCapture: {
                src: "fraud/ring-graph",
                width: 720,
                height: 480,
                alt: "Force-directed graph from the project showing small clusters of interconnected account nodes.",
                caption: "Graph view of candidate rings from the IEEE-CIS dataset",
            },
            heroTone: "cool",
            heroDetails: [
                { label: "Transactions processed", value: "590,540" },
                { label: "Derived account nodes", value: "43,071" },
                { label: "Candidate rings", value: "86" },
            ],
            workflowTitle: "Investigating a candidate ring",
            problem: "Transactions can look ordinary in isolation. I built this project to surface clusters of related accounts and give investigators a view of the relationships that put those clusters on the list.",
            workflow: [
                { title: "Open a candidate cluster", detail: "Start with the ranked ring list. The force-directed graph shows which accounts are connected." },
                { title: "Inspect a connection", detail: "Drill down into a ring or an account to review its neighbors and supporting transaction context." },
                { title: "Review the candidate", detail: "Use the shared identifiers and fraud-label mix as evidence for further review. A graph connection alone can also reflect a common identifier." },
            ],
            architecture: {
                title: "Building the graph",
                label: "Transactions to investigation view",
                intro: "The offline pipeline builds a weighted NetworkX graph from IEEE-CIS data. Its nodes are derived account keys, and shared identifiers form edges between them.",
                detail: "FastAPI serves the precomputed graph and ranked rings to a React interface. D3 positions nodes for the overview, ring detail, and account drill-down.",
            },
            pipeline: [
                { title: "Derive account keys", detail: "Group transactions by a composite of card and address fields." },
                { title: "Weight shared identifiers", detail: "Reduce the influence of frequent identifiers and exclude very common ones that would connect unrelated accounts." },
                { title: "Find communities", detail: "Use Louvain community detection, then rank candidate clusters for review." },
            ],
            decisions: [
                { title: "Discount common identifiers", detail: "A rare shared value makes a more useful connection than one used by many accounts. The trade-off is that filtering common values can also drop some meaningful links." },
                { title: "Rebalance the ranking after the full run", detail: "Many small clusters had similar density, and timing alone surfaced some clusters with no labeled fraud. I reduced those weights and gave fraud-label concentration more influence." },
                { title: "Keep graph review and transaction scoring distinct", detail: "The graph helps explain connections within a cluster. A per-transaction classifier can still score activity that has no useful link to another account." },
            ],
            outcomeTitle: "Evaluation at 76 alerts per method",
            result: "At the reported threshold, four rings contained 76 transactions. Two rings had a majority of fraud-labeled transactions. The Random Forest baseline was evaluated at the same alert count on a held-out split.",
            evaluation: {
                scores: [
                    { label: "Flagged rings with a majority-fraud mix", value: "2 of 4" },
                    { label: "Random Forest transaction precision", value: "63%" },
                    { label: "Graph transaction recall (full dataset)", value: "0.16%" },
                    { label: "Random Forest transaction recall (held-out split)", value: "0.93%" },
                ],
                note: "The ring results use the same labels that helped rank candidate rings, so they describe this dataset. The Random Forest results come from a held-out split, and its precision counts individual transactions. The graph’s role is to help reviewers investigate connections, including ones a transaction score cannot explain.",
            },
        },
    },
    {
        ...findWorkspaceProject("video-streaming"),
        caseStudy: {
            role: "Full-stack engineering",
            compactTitle: true,
            heroCapture: {
                src: "video-streaming/library",
                compact: "video-streaming/library-mobile",
                compactSize: [640, 240],
                width: 1264,
                height: 240,
                alt: "The video library’s category filters and a row of sample video thumbnails.",
                caption: "Video library and category filters, cropped to the thumbnails",
            },
            heroTone: "navy",
            progress: {
                src: "video-streaming/sign-in",
                width: 494,
                height: 415,
                alt: "The application’s sign-in form with blank email and password fields.",
                caption: "Sign-in screen for the video platform",
            },
            workflowTitle: "From upload to playback",
            problem: "I built this MERN capstone to connect three parts of a video platform: publishing a video, making it discoverable, and opening it in a player that can keep playing as the rest of the page changes.",
            workflow: [
                { title: "Publish from a channel", detail: "A signed-in creator uploads the video and thumbnail. The app uses the media URLs when it saves the video’s title, category, and channel information." },
                { title: "Discover a video", detail: "Viewers can browse the library, search by title, or filter by category. The React app reflects search and category filters in the URL." },
                { title: "Open the watch page", detail: "The watch page loads the video’s metadata from the API and passes its media source to Plyr. Viewers can adjust playback speed from the player." },
            ],
            architecture: {
                title: "Application and media architecture",
                label: "Upload, metadata, and playback",
                intro: "The React client uses an Express API for application data. MongoDB holds the video and channel records. Cloudinary stores media and returns URLs the player can use.",
                detail: "The API issues a JWT in an HttpOnly cookie at login and verifies it on protected requests. Channel and video permissions are enforced by the backend.",
            },
            pipeline: [
                { title: "Express upload handler", detail: "Accept multipart uploads and pass media to Cloudinary through Multer." },
                { title: "MongoDB catalog", detail: "Persist video metadata, channel relationships, and links to hosted media." },
                { title: "React and Plyr", detail: "Fetch catalog and watch-page data, then play the hosted video in the browser." },
            ],
            decisions: [
                { title: "Separate media from the catalog", detail: "Store media in Cloudinary and keep its URLs with application records in MongoDB. This keeps the catalog focused on searchable metadata and makes playback depend on the media host." },
                { title: "Keep the player configuration stable", detail: "Memoize Plyr’s source and options so a change elsewhere on the watch page can leave playback in place." },
                { title: "Load routes on demand", detail: "The React router lazy-loads the library, watch page, channel tools, and authentication views. Visitors download a route’s code when they use it." },
            ],
            outcomeTitle: "What the project demonstrates",
            result: "The capstone connects a browsable catalog, channel publishing, authenticated actions, and video playback. It exercises the application and media paths from upload to viewing.",
        },
    },
    {
        id: "sitecare",
        title: "SiteCare",
        category: "B2B SaaS",
        description: "A reporting tool for web developers to record site maintenance and share a report by link or PDF.",
        stack: ["React", "FastAPI", "PostgreSQL"],
        live: "https://sitecare-nine.vercel.app/",
        caseStudy: {
            role: "Full-stack product engineering",
            headline: "From maintenance records to client reports",
            heroCapture: {
                src: "sitecare/sample-report",
                compact: "sitecare/sample-report-mobile",
                compactSize: [444, 175],
                width: 806,
                height: 620,
                alt: "SiteCare’s built-in sample report and maintenance checklist with illustrative data.",
                caption: "Built-in sample report with illustrative maintenance data",
            },
            heroTone: "paper",
            heroDetails: [
                { label: "Draft", value: "Editable work record" },
                { label: "Publish", value: "Versioned snapshot" },
                { label: "Deliver", value: "Private link or PDF" },
            ],
            workflowTitle: "From draft to client delivery",
            problem: "Maintenance work can be hard for clients to see. I built SiteCare so developers and small agencies can record what they did for each website, note which metrics they verified, and send a readable monthly report.",
            workflow: [
                { title: "Record the work", detail: "Create a report for a website and reporting period. Capture checklist items, completed work, issues, and any metrics you verified." },
                { title: "Publish a version", detail: "Preview the working draft, then publish a snapshot. Subsequent edits stay in the draft until you publish another version." },
                { title: "Share the report", detail: "Give a client a private link to the published version or download its PDF. Share links can expire or be revoked." },
            ],
            architecture: {
                title: "Report and workspace architecture",
                label: "From the workspace to the published report",
                intro: "The React client uses Supabase Auth and a FastAPI backend. The API resolves each user’s workspace from their membership and scopes report data to that workspace.",
                detail: "The published web report and the PDF both use the same snapshot. The public report renders client-facing fields and leaves internal notes and contact records in the workspace.",
            },
            pipeline: [
                { title: "Working draft", detail: "FastAPI validates edits and saves the report and checklist in PostgreSQL." },
                { title: "Published version", detail: "Publishing saves a separate, immutable snapshot of the client-facing document." },
                { title: "Link and PDF", detail: "The share link opens the published version. WeasyPrint renders the same version as a PDF." },
            ],
            decisions: [
                { title: "Separate drafts from published records", detail: "Store each published version as a snapshot so routine edits cannot change a report already sent to a client. Use optimistic locking to prevent a stale draft from overwriting a more recent edit." },
                { title: "Enforce workspace isolation twice", detail: "Scope queries in the API and apply PostgreSQL row-level security under a restricted application role. Both layers enforce the workspace boundary." },
                { title: "Make sharing revocable", detail: "Store a hash of each share token and track its expiration and revocation. This lets the workspace revoke access to the shared version without changing the report." },
            ],
            outcomeTitle: "What the project delivers",
            result: "SiteCare connects client and website records to a publishable maintenance report in one workflow. Its test suite covers draft edits, snapshot stability, workspace isolation, and PDF export from the published version.",
        },
    },
    {
        id: "saffron-and-sage",
        title: "Saffron & Sage",
        category: "Frontend",
        description: "A single-page restaurant concept with seasonal menu browsing, editorial photography, and a reservation handoff.",
        stack: ["React", "Vite", "Tailwind CSS"],
        live: "https://saffron-saga.vercel.app/",
        github: "https://github.com/coder6919/saffron-saga",
        caseStudy: {
            role: "Frontend design and engineering",
            compactTitle: true,
            headline: "A restaurant menu you can browse by course",
            heroCapture: {
                src: "saffron-and-sage/homepage",
                compact: "saffron-and-sage/homepage-mobile",
                compactSize: [584, 403],
                width: 1392,
                height: 437,
                alt: "The Saffron & Sage homepage with large editorial type and a photograph of a dish.",
                caption: "Restaurant concept homepage with sample photography",
            },
            heroTone: "olive",
            progress: {
                src: "saffron-and-sage/menu",
                width: 675,
                height: 477,
                alt: "Seasonal menu with course tabs, example dishes, and illustrative prices.",
                caption: "Seasonal menu with illustrative dishes and prices",
            },
            workflowTitle: "How visitors browse the site",
            problem: "I designed Saffron & Sage as a restaurant concept that makes the menu easy to find and gives visitors a sense of the dining room. The same page brings together the seasonal menu, the restaurant story, visit information, and a reservation call to action.",
            workflow: [
                { title: "Find the seasonal menu", detail: "Jump to the menu and browse one course at a time, or switch to the full list." },
                { title: "Explore the restaurant concept", detail: "The story, signature dishes, and room photography sit between the menu and visit information." },
                { title: "Follow the reservation handoff", detail: "Reservation buttons open a prefilled WhatsApp message using one shared destination. The concept uses placeholder contact details." },
            ],
            architecture: {
                title: "Frontend structure",
                label: "Content, components, and navigation",
                intro: "The site is built with React, Vite, and Tailwind CSS. The page is composed from individual sections, with menu entries, image configuration, and contact details stored separately.",
                detail: "Shared components handle the header, photography, and reservation links. Design tokens keep typography, spacing, and colors consistent across the page.",
            },
            pipeline: [
                { title: "Menu data", detail: "Each course groups its own dish names, descriptions, vegetarian labels, and sample prices." },
                { title: "Menu component", detail: "The same entries feed the course tabs and the expanded full menu." },
                { title: "Reservation configuration", detail: "One setting supplies the destination used by every reservation button." },
            ],
            decisions: [
                { title: "Support both quick browsing and a full read", detail: "Course tabs keep the menu compact. Arrow keys, Home, and End move between courses, while a toggle expands the full list." },
                { title: "Give photography a predictable layout", detail: "Responsive image sources and fixed-ratio frames keep the page layout stable as images load. A text fallback preserves context if an image fails." },
                { title: "Centralize booking and contact details", detail: "Keep the reservation destination and contact fields in a configuration file. A production handoff can replace the sample details without editing each section." },
            ],
            outcomeTitle: "What the concept demonstrates",
            result: "Saffron & Sage brings editorial typography, a keyboard-operable menu, and a configurable reservation handoff into a responsive single page. The sample menu and contact details illustrate the concept.",
        },
    },
];

export const classicProjects = [...featuredProjects, ...additionalClassicProjects];

export function findProject(id) {
    return classicProjects.find((project) => project.id === id)
        ?? findWorkspaceProject(id);
}

export const experienceData = [
    {
        company: "Eduladdr Solutions",
        role: "Software Engineer Intern",
        date: "02/2025 – 05/2025",
        location: "Nagpur, India",
        points: [
            "Refactored legacy React code into reusable components and improved consistency across desktop and mobile layouts.",
            "Shipped UI updates and bug fixes as part of the engineering team.",
        ],
        tech: ["Refactoring", "Agile", "Bug Fixing", "Feature Delivery"],
    },
    {
        company: "DocTunes AudioTech Pvt. Ltd",
        role: "Software Engineer Intern",
        date: "06/2024 – 01/2025",
        location: "Remote",
        points: [
            "Built reusable React components and custom hooks.",
            "Turned Figma designs into responsive screens connected to backend REST APIs.",
        ],
        tech: ["Reusable Components", "REST APIs", "Git"],
    },
];

export const professionalExperience = [
    {
        company: "Elan",
        role: "Independent Software Engineer (AI)",
        date: "09/2025 – Present",
        points: [
            "Built and launched a full-stack interview coach with spoken practice and feedback.",
            "Designed the voice pipeline, REST APIs, and PostgreSQL data model, and integrated the Judge0 coding lab.",
        ],
        projectId: "elan",
    },
    ...experienceData,
];

export const expertiseGroups = [
    { title: "Backend systems", skills: ["Java", "Spring Boot", "Spring Security", "Kafka", "gRPC", "REST APIs"] },
    { title: "Applied AI and retrieval", skills: ["Python", "FastAPI", "Hybrid search", "Qdrant", "LLM evaluation", "Voice AI"] },
    { title: "Frontend", skills: ["React", "JavaScript", "TypeScript", "Tailwind CSS", "D3"] },
    { title: "Data and infrastructure", skills: ["PostgreSQL", "MongoDB", "Docker", "Git", "Vercel", "Railway"] },
    { title: "Foundations", skills: ["Data structures and algorithms", "Object-oriented design", "SOLID principles"] },
];

export const certifications = [
    "AI/ML Engineering",
    "Full Stack Development",
    "Cracking the Code: Data Structures and Algorithms (DSA)",
    "Mastering Node.js, Express.js and MongoDB",
];

export const serviceOffers = [
    {
        title: "Backend APIs and integrations",
        description: "Build a service around an existing workflow or connect systems that need to exchange data.",
        deliverables: ["REST APIs and data models", "Service or third-party integrations", "API documentation"],
        projectId: "patient-mgmt",
    },
    {
        title: "Applied AI",
        description: "Add document Q&A, voice features, or an AI workflow to an application.",
        deliverables: ["Document retrieval with citations", "Model or voice integration", "Evaluation on representative inputs"],
        projectId: "rag-support-agent",
    },
    {
        title: "Full-stack applications",
        description: "Build a focused web application around a workflow your team needs to run.",
        deliverables: ["Responsive React interface", "Authentication and role-based access", "Deployment and handoff"],
        projectId: "sitecare",
    },
];

export const educationData = {
    degree: "Bachelor of Technology (B.Tech)",
    major: "Computer Science & Engineering",
    institution: "Anjuman College of Engineering & Technology",
    university: "Rashtrasant Tukadoji Maharaj Nagpur University (RTMNU)",
    location: "Nagpur, Maharashtra, India",
    period: "2021 – 2025",
    status: "Graduated",
};

export const skillsCategories = {
    dsa: {
        title: "Data Structures & Algorithms",
        subtitle: "Problem Solving",
        platform: "LeetCode: saif619",
        awards: ["YoungTurks 2025 (Naukri)", "Codequezt #23 (Naukri)", "Hackathon (CodingNinjas)"],
        skills: ["Arrays & Hashing", "Two Pointers", "Sliding Window", "Trees & Graphs", "Dynamic Programming", "Recursion & Backtracking"],
    },
    systemDesign: {
        title: "System Design & Backend",
        subtitle: "Scalable Architecture",
        skills: ["Microservices Architecture", "Spring Boot", "gRPC Comms", "AWS Lambda Serverless", "Docker Containerization", "Kafka Streaming"],
    },
    cleanCode: {
        title: "Engineering Best Practices",
        subtitle: "Maintainability & Testing",
        skills: ["Modular Component Architecture", "Custom React Hooks", "Git Version Control", "Lighthouse & CWV Optimization", "Load Testing (k6)"],
    },
    aiMl: {
        title: "AI / ML & LLM Engineering",
        subtitle: "Production Intelligence",
        skills: ["LangChain", "RAG Pipelines", "Vector Embeddings", "Prompt Engineering", "FastAPI Serving", "PyTorch / scikit-learn"],
    },
    webDev: {
        title: "Web Development",
        subtitle: "Full-Stack Web",
        skills: ["React 19", "Next.js", "Tailwind CSS v4", "Node.js & Express", "Redux Toolkit", "PostgreSQL & MongoDB"],
    },
};
