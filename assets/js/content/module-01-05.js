(function () {
  function paragraphs(...items) {
    return { paragraphs: items };
  }

  function bullets(...items) {
    return { bullets: items };
  }

  function steps(...items) {
    return { steps: items };
  }

  function terms(...items) {
    return {
      terms: items.map(([term, definition]) => ({ term, definition }))
    };
  }

  function code(language, content, ...copy) {
    return {
      paragraphs: copy,
      code: { language, content }
    };
  }

  function codes(copy, snippets, bulletsList) {
    return {
      paragraphs: Array.isArray(copy) ? copy : [copy],
      codes: snippets,
      bullets: bulletsList || []
    };
  }

  function table(headers, rows, copy) {
    return {
      paragraphs: copy ? [copy] : [],
      table: { headers, rows }
    };
  }

  function visual(copy, ascii) {
    return {
      paragraphs: [copy],
      visual: ascii
    };
  }

  function topic(config) {
    const defaultSummary = `You should leave ${config.title.toLowerCase()} knowing what it is, why it exists, how it behaves, and how to use it without guessing.`;

    return {
      id: config.id,
      module: config.module,
      title: config.title,
      category: config.category || "Fundamental",
      difficulty: config.difficulty || "Beginner",
      prerequisites: config.prerequisites || [],
      transcriptRefs: config.transcriptRefs || [],
      sections: {
        whyThisMatters:
          config.sections?.whyThisMatters ||
          paragraphs(
            `${config.title} matters because it appears in real web-development work, not just in tutorials.`,
            "If you do not understand this concept, later CSS, JavaScript, accessibility, and backend concepts start feeling random instead of connected."
          ),
        eli5:
          config.sections?.eli5 ||
          paragraphs(
            config.eli5 ||
              `Imagine ${config.title.toLowerCase()} as one labeled tool in a toolbox. The label tells you when to reach for it and what job it is supposed to do.`
          ),
        formalDefinition:
          config.sections?.formalDefinition ||
          paragraphs(
            config.formalDefinition ||
              `${config.title} is a web-development concept used to structure content, behavior, meaning, or workflow in a predictable way.`
          ),
        underTheHood:
          config.sections?.underTheHood ||
          steps(
            `The browser or developer encounters ${config.title.toLowerCase()} in the code or workflow.`,
            "Rules associated with the concept determine how content is interpreted or displayed.",
            "The result becomes visible to the user or helpful to the developer."
          ),
        terminology:
          config.sections?.terminology ||
          terms(
            ["browser", "The program that downloads and interprets web files."],
            ["markup", "Text that describes structure rather than final appearance."],
            ["semantic meaning", "The purpose or role a piece of content communicates."]
          ),
        foundationalExplanation:
          config.sections?.foundationalExplanation ||
          paragraphs(
            config.foundation ||
              `The beginner-safe way to understand ${config.title.toLowerCase()} is to ask three questions: what problem does it solve, what does the browser do with it, and how do I know I used it correctly?`
          ),
        syntax:
          config.sections?.syntax ||
          paragraphs("This topic is mostly conceptual, so there is no single syntax pattern to memorize."),
        examples:
          config.sections?.examples ||
          paragraphs(
            "Example 1: identify the smallest possible use case.",
            "Example 2: apply it in a realistic page or workflow.",
            "Example 3: compare a correct use with a common mistake."
          ),
        commonMistakes:
          config.sections?.commonMistakes ||
          bullets(
            "Memorizing the term without understanding the problem it solves.",
            "Copying code that appears to work without checking whether the structure or meaning is correct."
          ),
        debuggingMindset:
          config.sections?.debuggingMindset ||
          bullets(
            "Ask what you expected to happen and what actually happened.",
            "Check the smallest possible example before changing lots of code."
          ),
        comparison:
          config.sections?.comparison ||
          paragraphs("Compare this concept to the nearest look-alike so you do not use two different tools as if they are interchangeable."),
        connections:
          config.sections?.connections ||
          bullets(
            "This topic connects to HTML structure, CSS styling, accessibility, and later JavaScript behavior.",
            "It also builds the mental model needed for debugging in DevTools."
          ),
        bestPractices:
          config.sections?.bestPractices ||
          bullets(
            "Prefer clarity over cleverness.",
            "Verify behavior in the browser instead of assuming.",
            "Use documentation when memory is fuzzy."
          ),
        memoryHook:
          config.sections?.memoryHook ||
          paragraphs(config.memoryHook || `${config.title}: know the job before you know the code.`),
        usageScenarios:
          config.sections?.usageScenarios ||
          bullets(
            "Professionals use it while building pages, reading code, reviewing markup, and debugging layout or behavior.",
            "You will reuse it any time you create or inspect a web page."
          ),
        miniSummary:
          config.sections?.miniSummary || paragraphs(defaultSummary)
      },
      quickChecks:
        config.quickChecks || [
          `What problem does ${config.title.toLowerCase()} solve?`,
          `How would you explain ${config.title.toLowerCase()} in simple language?`,
          `What is one mistake a beginner might make with ${config.title.toLowerCase()}?`
        ],
      practice: config.practice || [],
      recap: config.recap || []
    };
  }

  const phase0Blocks = [
    {
      id: "phase0-overview",
      title: "Module Overview",
      content: paragraphs(
        "This transcript bundle is not one lecture. It is a five-section ramp from orientation into core web mental models and then into practical HTML building.",
        "Section 01 is the learning-system layer: what the course is, how to approach it, where code and slides live, and how to use exercises. Sections 02 through 05 are the technical foundation layer: internet concepts, the web, browser/server thinking, core HTML, semantics, tables, and forms."
      )
    },
    {
      id: "phase0-syllabus",
      title: "Hierarchical Syllabus",
      content: visual(
        "The bundle naturally splits into five learning blocks.",
        `1. Orientation, Workflow, and Success Strategy
  1.1 Course scope and learning goals
  1.2 Curriculum walkthrough
  1.3 Job expectations and growth mindset
  1.4 Accessing course code and slides
  1.5 Interactive exercise workflow
2. Internet and Web Foundations
  2.1 The internet
  2.2 The web
  2.3 Request/response cycle
  2.4 Browser, client, server, page lifecycle
  2.5 Front-end vs back-end vs full-stack
  2.6 HTML, CSS, JavaScript roles
  2.7 Developer environment
3. HTML Essentials
  3.1 Tags, elements, attributes, nesting
  3.2 First HTML page
  3.3 Paragraphs and headings
  3.4 Boilerplate
  3.5 Lists
  3.6 Links
  3.7 Images
  3.8 Comments
  3.9 Inspector usage
4. HTML Next Steps and Semantics
  4.1 HTML5
  4.2 Block vs inline
  4.3 div and span
  4.4 Miscellaneous text elements
  4.5 Entities
  4.6 Semantic HTML
  4.7 Accessibility meaning
  4.8 Emmet
5. HTML Tables and Forms
  5.1 Tables
  5.2 Forms
  5.3 Inputs, labels, buttons, validation
  5.4 Marathon registration build`
      )
    },
    {
      id: "phase0-dependency",
      title: "Dependency Map",
      content: visual(
        "These concepts depend on one another in a strict beginner-friendly order.",
        `[Learning Workflow]
       |
       v
[Internet Basics] --> [Web + HTTP] --> [Request/Response]
                                         |
                                         v
                             [Browser / Client / Server]
                                         |
                                         v
                             [HTML / CSS / JavaScript Roles]
                                         |
                                         v
                             [HTML Syntax + Structure]
                                         |
               +-------------------------+-------------------------+
               |                                                   |
               v                                                   v
      [Core Content Elements]                            [DevTools + MDN Habits]
               |
               v
      [Block / Inline + div / span]
               |
               v
      [Semantic HTML + Accessibility]
               |
         +-----+------+
         |            |
         v            v
      [Tables]      [Forms] --> [Labels + Validation + Submission Data]`
      )
    },
    {
      id: "phase0-gaps",
      title: "Knowledge Gap Detection",
      content: bullets(
        "The transcript mentions the internet and the web quickly, but beginners usually also need DNS, IP addresses, URL anatomy, HTTP methods, status codes, and HTTPS.",
        "The transcript teaches HTML elements, but beginners still need an explicit explanation of tags vs elements vs attributes vs text nodes.",
        "The transcript shows forms, but learners often still confuse `id`, `for`, `name`, and `value`.",
        "The transcript introduces semantic markup, but many learners need accessibility context before semantic HTML really clicks.",
        "The transcript shows Chrome Inspector, but beginners often need a clearer debugging workflow for broken links, missing images, and malformed HTML."
      )
    },
    {
      id: "phase0-roadmap",
      title: "Mastery Roadmap",
      content: steps(
        "First, learn how the course expects you to work: attempt exercises, inspect failures, and use reference docs.",
        "Next, build the internet and request/response mental model so later full-stack ideas have a foundation.",
        "Then, learn HTML structure and the core elements used on almost every page.",
        "After that, deepen your markup by learning semantic structure and accessibility meaning.",
        "Finally, practice tables and forms until you can build a structured page and a real registration flow without guesswork."
      )
    },
    {
      id: "phase0-mapping",
      title: "Transcript-to-Topic Mapping",
      content: table(
        ["Transcript section", "Primary goals", "What we expand beyond the course"],
        [
          ["01 - Course Orientation", "Mindset, expectations, resources", "How to self-study like a developer"],
          ["02 - An Introduction to Web Development", "Internet, web, request/response, front-end vs back-end", "DNS, URL parts, status codes, HTTPS, richer browser/server thinking"],
          ["03 - HTML The Essentials", "HTML basics and common elements", "Attributes, nesting rules, path mental models, debugging broken markup"],
          ["04 - HTML Next Steps / Semantics", "Block/inline, div/span, semantic meaning", "Accessibility-first reasoning and better mental models for semantics"],
          ["05 - HTML Forms / Tables", "Data tables, forms, inputs, labels, validation", "Submission data, GET vs POST groundwork, accessible forms, real project application"]
        ]
      )
    }
  ];

  const module01Topics = [
    topic({
      id: "m01-scope",
      module: "1.1",
      title: "Course Scope and Learning Goals",
      transcriptRefs: ["01:001", "01:003"],
      prerequisites: ["None"],
      sections: {
        whyThisMatters: paragraphs(
          "Beginners often think a course should teach every tool in the industry. This topic fixes that expectation early.",
          "In real work, strong developers are not the ones who memorized everything. They are the ones who understand fundamentals well enough to learn new tools quickly."
        ),
        eli5: paragraphs(
          "Think of the course like teaching you how to cook, not forcing you to memorize every recipe on earth. Once you understand ingredients, heat, tools, and timing, new dishes stop being scary."
        ),
        formalDefinition: paragraphs(
          "Course scope is the boundary of what a curriculum intentionally includes and excludes.",
          "A learning goal is a measurable ability the learner should gain, such as building pages, understanding browser/server flow, or using documentation independently."
        ),
        underTheHood: steps(
          "The instructor chooses a sequence of ideas that build on each other.",
          "Each section gives you a new mental model or skill.",
          "The real goal is transfer: you should be able to solve new problems after the course, not only repeat recorded steps."
        ),
        terminology: terms(
          ["curriculum", "The planned order of topics and exercises in a course."],
          ["fundamental", "A core idea that later knowledge depends on."],
          ["transfer", "Using what you learned in a new situation."]
        ),
        foundationalExplanation: paragraphs(
          "Web development changes too fast for any one course to be the final word forever.",
          "That is why this course is strongest when you use it as a fundamentals engine. HTML, browser thinking, request/response, debugging habits, and form structure outlast tools and trends."
        ),
        comparison: table(
          ["Approach", "What it creates", "Weakness"],
          [
            ["Tool-first learning", "Fast shallow familiarity", "Breaks when the tool changes"],
            ["Fundamentals-first learning", "Adaptable skill", "Feels slower at the start but wins long-term"]
          ]
        ),
        bestPractices: bullets(
          "Judge the course by whether it increases your independence.",
          "Track what problems you can solve now that you could not solve before.",
          "Treat unfamiliar vocabulary as normal, not as evidence you are behind."
        ),
        memoryHook: paragraphs("Goal of the course: not 'know everything', but 'become the kind of person who can learn anything next.'")
      },
      quickChecks: [
        "Why is a fundamentals-first course more durable than a tool-first course?",
        "What is the difference between completing lessons and developing transferable skill?",
        "How would you know this course is actually working for you?"
      ]
    }),
    topic({
      id: "m01-jobs",
      module: "1.2",
      title: "Realistic Job Expectations and Skill Growth",
      transcriptRefs: ["01:006"],
      prerequisites: ["Course scope and learning goals"],
      sections: {
        whyThisMatters: paragraphs(
          "Beginners often ask, 'Will this course get me a job?' That question matters, but it is incomplete.",
          "A healthier question is, 'Will this course help me build the skills, portfolio, and learning habits that employers actually pay for?'"
        ),
        eli5: paragraphs(
          "A course is like a gym membership. The membership gives you access and structure. Your results still come from consistent training, recovery, and repetition."
        ),
        foundationalExplanation: paragraphs(
          "No course can guarantee a job because hiring depends on location, communication, portfolio quality, interview skill, market timing, and consistency.",
          "What a strong course can do is reduce confusion, give you a correct order of topics, and help you create proof of ability."
        ),
        commonMistakes: bullets(
          "Treating course progress as proof of employability.",
          "Watching videos passively without building anything.",
          "Ignoring communication, Git, debugging, and portfolio work because they feel less exciting than coding."
        ),
        debuggingMindset: bullets(
          "If you feel 'stuck forever,' ask whether the issue is skill gap, practice gap, or exposure gap.",
          "When job anxiety spikes, turn it into a concrete checklist: what can I build, explain, and debug today?"
        ),
        bestPractices: bullets(
          "Build small proof-of-skill projects as you go.",
          "Write short notes explaining what you learned after each section.",
          "Measure progress by competence, not by time spent enrolled."
        ),
        usageScenarios: bullets(
          "Interview prep: explain a browser/server request in plain English.",
          "Portfolio prep: turn module concepts into a small static site that looks intentional.",
          "Learning continuity: move from course examples to self-directed builds."
        )
      },
      quickChecks: [
        "Why can a good course improve your job odds without guaranteeing a job?",
        "What evidence of skill matters more than lecture completion?",
        "What three non-code factors still affect job outcomes?"
      ]
    }),
    topic({
      id: "m01-resources",
      module: "1.3",
      title: "Code, Slides, Resources, and Exercise Workflow",
      transcriptRefs: ["01:007", "01:008"],
      prerequisites: ["Course scope"],
      sections: {
        whyThisMatters: paragraphs(
          "Beginners often get stuck not because the topic is impossible, but because they do not know how to use the available resources intelligently.",
          "Learning to move between course video, code, slides, browser, and documentation is part of becoming a developer."
        ),
        eli5: paragraphs(
          "If the course is the classroom, then code files are the lab, slides are the lesson notes, and exercises are the actual training session."
        ),
        underTheHood: steps(
          "Watch the concept explanation once to understand the big picture.",
          "Attempt the exercise without looking at the solution.",
          "Inspect the result in the browser.",
          "Use slides or docs only when you can name the exact thing you do not understand.",
          "Compare your attempt with the reference solution after thinking first."
        ),
        terminology: terms(
          ["exercise", "A small task meant to test whether you can apply a concept."],
          ["reference solution", "A worked answer used after you attempt the problem yourself."],
          ["documentation", "Official or trusted written reference material for syntax and behavior."]
        ),
        syntax: code(
          "text",
          `Attempt -> Inspect -> Compare -> Refactor -> Explain`,
          "Use this loop instead of jumping straight from confusion to solution copying."
        ),
        examples: paragraphs(
          "Basic example: after learning anchor tags, build three links by memory before rewatching anything.",
          "Practical example: open DevTools and inspect why one image loads and another does not.",
          "Edge case: if you need the solution immediately, read it actively and rewrite it from scratch afterward."
        ),
        bestPractices: bullets(
          "Keep a scratch file for tiny experiments.",
          "Write one sentence after each exercise: what broke, what fixed it, what I learned.",
          "Use solutions as a mirror, not as a substitute for practice."
        ),
        memoryHook: paragraphs("Do not watch coding like sports. Touch the keyboard.")
      },
      quickChecks: [
        "What order should you use when approaching a coding exercise?",
        "Why is reading the solution first usually a bad habit?",
        "What is one sign that you used documentation well instead of using it as a crutch?"
      ]
    })
  ];

  const module02Topics = [
    topic({
      id: "m02-internet",
      module: "2.1",
      title: "Internet Basics",
      transcriptRefs: ["02:002"],
      prerequisites: ["None"],
      sections: {
        whyThisMatters: paragraphs(
          "Without an internet mental model, later ideas like APIs, servers, deployment, and full-stack apps feel like magic words.",
          "Understanding the internet tells you where your code travels, what machines are involved, and why networking bugs happen."
        ),
        eli5: paragraphs(
          "The internet is like a giant worldwide road system connecting millions of houses, offices, and warehouses. The roads are the network; the messages and packages are the data."
        ),
        formalDefinition: paragraphs(
          "The internet is a global network of interconnected networks that exchange data using agreed communication protocols.",
          "A protocol is a shared set of rules that tells machines how to send, receive, and understand information."
        ),
        underTheHood: steps(
          "Your device connects to a local network, usually through Wi-Fi or Ethernet.",
          "That network connects to an ISP, which connects to many larger networks.",
          "Data is broken into packets, routed across networks, and reassembled at the destination."
        ),
        terminology: terms(
          ["network", "A group of connected devices that can share data."],
          ["packet", "A small chunk of data sent across a network."],
          ["ISP", "Internet Service Provider, the company that connects you to the broader internet."]
        ),
        foundationalExplanation: paragraphs(
          "The internet is not the same thing as a website or browser.",
          "It is the physical and logical infrastructure that allows many services to exist, including the web, email, video calls, game servers, cloud storage, and more."
        ),
        syntax: visual(
          "This is a mental-model topic rather than a syntax topic.",
          `[Your Laptop] -> [Home Router] -> [ISP] -> [Regional Network] -> [Destination Network] -> [Server]`
        ),
        comparison: table(
          ["Thing", "What it is", "Example"],
          [
            ["Internet", "Underlying network infrastructure", "Cables, routers, data transfer"],
            ["Web", "One service running on the internet", "Web pages in a browser"]
          ]
        ),
        memoryHook: paragraphs("Internet = roads. Web = one kind of traffic on those roads.")
      },
      quickChecks: [
        "Why is the internet bigger than the web?",
        "What is a packet?",
        "What role does an ISP play?"
      ]
    }),
    topic({
      id: "m02-web",
      module: "2.2",
      title: "Web vs Internet",
      transcriptRefs: ["02:003"],
      prerequisites: ["Internet basics"],
      sections: {
        whyThisMatters: paragraphs(
          "Beginners constantly mix up 'internet' and 'web'. Clearing this up prevents confusion in almost every later networking topic."
        ),
        eli5: paragraphs(
          "If the internet is the whole city, the web is just one service in the city, like the library system."
        ),
        formalDefinition: paragraphs(
          "The web is an information system of linked resources accessed over the internet, typically through browsers using HTTP or HTTPS."
        ),
        underTheHood: steps(
          "A browser requests a resource using a URL.",
          "The server responds with HTML, CSS, JavaScript, images, or other assets.",
          "The browser interprets those files and displays a web page."
        ),
        terminology: terms(
          ["browser", "Software that requests and renders web resources."],
          ["resource", "Anything addressable on the web, such as an HTML page, image, or stylesheet."],
          ["URL", "The address used to locate a resource."]
        ),
        syntax: visual(
          "The web is one layer built on the internet.",
          `[Internet]
 ├── Web (HTTP/HTTPS)
 ├── Email
 ├── File transfer
 ├── Video calls
 └── Online games`
        ),
        bestPractices: bullets(
          "Use precise language when debugging: network issue, server issue, or browser rendering issue.",
          "When someone says 'the internet is down,' ask whether the whole connection failed or just one web service failed."
        ),
        memoryHook: paragraphs("All web traffic uses the internet, but not all internet traffic is the web.")
      },
      quickChecks: [
        "Can email exist without the web? Why?",
        "What makes a web page part of the web rather than just 'the internet' in general?",
        "What program usually gives you access to the web?"
      ]
    }),
    topic({
      id: "m02-rr",
      module: "2.3",
      title: "The Request/Response Cycle",
      transcriptRefs: ["02:004"],
      prerequisites: ["Web vs internet"],
      sections: {
        whyThisMatters: paragraphs(
          "The request/response cycle is one of the deepest core ideas in web development.",
          "Later routing, APIs, forms, authentication, databases, and frontend data fetching all build on this pattern."
        ),
        eli5: paragraphs(
          "It is like ordering food: you make a request, the kitchen prepares something, and a response comes back."
        ),
        formalDefinition: paragraphs(
          "A request/response cycle is the exchange where a client sends a request for a resource or action and a server returns a response containing data, files, or status information."
        ),
        underTheHood: steps(
          "A client builds a request with a URL, method, and optional data.",
          "The request travels to a server.",
          "The server decides what code should handle it.",
          "The server returns a response with a status code, headers, and usually a body.",
          "The browser decides what to do with the response."
        ),
        syntax: visual(
          "This flow repeats constantly during page loads and app interactions.",
          `[User action] -> [Browser sends request] -> [Server handles it] -> [Server sends response] -> [Browser updates page]`
        ),
        examples: codes(
          ["A very small HTTP example helps the pattern feel concrete."],
          [
            {
              language: "text",
              content: `GET /about HTTP/1.1
Host: example.com`
            },
            {
              language: "text",
              content: `HTTP/1.1 200 OK
Content-Type: text/html

<h1>About</h1>`
            }
          ],
          ["The first block is the request. The second block is the response."]
        ),
        commonMistakes: bullets(
          "Thinking one page load means one request. Real pages often trigger many requests for CSS, images, scripts, and fonts.",
          "Assuming the server 'pushes' pages without the browser asking first."
        ),
        debuggingMindset: bullets(
          "In DevTools Network tab, look for the request, the response status, and the response payload.",
          "If content is missing, ask whether the request failed, the server returned wrong data, or the browser rendered it unexpectedly."
        ),
        comparison: table(
          ["Part", "What it does"],
          [
            ["Request", "Asks for something"],
            ["Response", "Returns something"]
          ]
        ),
        memoryHook: paragraphs("Web development is usually conversations, not magic: request out, response back.")
      },
      quickChecks: [
        "Who starts the cycle: client or server?",
        "What three things can you inspect in a response?",
        "Why can one page load involve many requests?"
      ]
    }),
    topic({
      id: "m02-lifecycle",
      module: "2.4",
      title: "Browser, Client, Server, and Page Lifecycle",
      transcriptRefs: ["02:004", "02:005"],
      prerequisites: ["Request/response cycle"],
      sections: {
        whyThisMatters: paragraphs(
          "You need to know where code runs and where content changes. That is the only way to debug confidently."
        ),
        eli5: paragraphs(
          "The browser is the waiter and table. The server is the kitchen. The page lifecycle is everything that happens between ordering and eating."
        ),
        formalDefinition: paragraphs(
          "A client is the device or software making the request. A server is the machine and program handling the request. The browser is a specific kind of client that can render web documents."
        ),
        underTheHood: steps(
          "The browser resolves the address and sends the request.",
          "The server returns HTML first, then the browser parses it into a document tree.",
          "The browser requests linked assets like CSS and images.",
          "CSS is applied, layout is calculated, and the page is painted to the screen."
        ),
        syntax: visual(
          "A simple browser lifecycle view.",
          `[URL entered]
   -> [DNS lookup]
   -> [Request sent]
   -> [HTML returned]
   -> [DOM created]
   -> [CSS loaded]
   -> [Page painted]`
        ),
        terminology: terms(
          ["client", "The requester."],
          ["server", "The responder."],
          ["DOM", "The browser's in-memory tree representation of the page."]
        ),
        connections: bullets(
          "This topic leads directly into DevTools, DOM manipulation, and JavaScript later in the course.",
          "It also explains why bad file paths create missing CSS or broken images."
        ),
        memoryHook: paragraphs("Client asks. Server answers. Browser assembles.")
      },
      quickChecks: [
        "Is a browser the same thing as a server?",
        "What does the browser build from HTML in memory?",
        "When does the browser request CSS?"
      ]
    }),
    topic({
      id: "m02-stacks",
      module: "2.5",
      title: "Front-End vs Back-End vs Full-Stack",
      transcriptRefs: ["02:005"],
      prerequisites: ["Browser and server mental model"],
      sections: {
        whyThisMatters: paragraphs(
          "This vocabulary appears everywhere in job descriptions, tutorials, and interviews."
        ),
        eli5: paragraphs(
          "Front-end is what the customer sees and touches. Back-end is the kitchen, storage room, and staff coordination behind the scenes. Full-stack means you can work across both."
        ),
        formalDefinition: paragraphs(
          "Front-end development focuses on user-facing interfaces running in the browser. Back-end development focuses on server-side logic, data handling, security, and APIs. Full-stack work spans both."
        ),
        comparison: table(
          ["Area", "Runs where", "Typical responsibilities"],
          [
            ["Front-end", "Browser", "HTML, CSS, UI behavior, accessibility"],
            ["Back-end", "Server", "Routing, databases, auth, business logic"],
            ["Full-stack", "Both", "End-to-end feature work"]
          ]
        ),
        examples: paragraphs(
          "Example: changing button spacing is front-end.",
          "Example: checking whether a password is valid is back-end.",
          "Example: building both the sign-up form and the signup API is full-stack."
        ),
        memoryHook: paragraphs("Front = face. Back = engine room. Full-stack = both.")
      },
      quickChecks: [
        "Where does HTML run?",
        "Where does database validation usually run?",
        "What does full-stack actually mean?"
      ]
    }),
    topic({
      id: "m02-three-languages",
      module: "2.6",
      title: "HTML vs CSS vs JavaScript",
      transcriptRefs: ["02:006"],
      prerequisites: ["Front-end basics"],
      sections: {
        whyThisMatters: paragraphs(
          "Beginners often blur structure, style, and behavior together. Separating them early makes debugging much easier."
        ),
        eli5: paragraphs(
          "HTML is the skeleton, CSS is the clothes and paint, and JavaScript is the movement and interaction."
        ),
        formalDefinition: paragraphs(
          "HTML describes structure and content. CSS describes presentation and layout. JavaScript describes behavior and dynamic logic."
        ),
        syntax: codes(
          ["The smallest useful comparison is a button with text, style, and behavior."],
          [
            {
              language: "html",
              content: `<button id="helloBtn">Say hello</button>`
            },
            {
              language: "css",
              content: `#helloBtn {
  background: tomato;
  color: white;
  border: none;
}`
            },
            {
              language: "js",
              content: `document.getElementById("helloBtn").addEventListener("click", () => {
  alert("Hello!");
});`
            }
          ]
        ),
        comparison: table(
          ["Technology", "Primary job", "Question it answers"],
          [
            ["HTML", "Structure", "What is on the page?"],
            ["CSS", "Presentation", "How should it look?"],
            ["JavaScript", "Behavior", "What should it do?"]
          ]
        ),
        memoryHook: paragraphs("HTML says what it is. CSS says how it looks. JavaScript says what it does.")
      },
      quickChecks: [
        "Which language would you use to add a heading?",
        "Which language would you use to make the heading blue?",
        "Which language would you use to hide the heading when a button is clicked?"
      ]
    }),
    topic({
      id: "m02-env",
      module: "2.7",
      title: "Developer Environment, DevTools, and MDN",
      transcriptRefs: ["02:007", "02:008", "03:004", "03:008"],
      prerequisites: ["HTML vs CSS vs JavaScript"],
      sections: {
        whyThisMatters: paragraphs(
          "Professional developers are fast because their environment helps them observe, inspect, and verify instead of guessing."
        ),
        eli5: paragraphs(
          "Your editor is your workshop bench, DevTools is your microscope, and MDN is your field manual."
        ),
        formalDefinition: paragraphs(
          "A developer environment is the set of tools used to write, run, inspect, and debug code. In this module that mainly means a code editor, a browser, browser developer tools, and documentation."
        ),
        syntax: visual(
          "A healthy beginner workflow loops through these tools constantly.",
          `[VS Code] -> write code
[Browser] -> load page
[DevTools] -> inspect result
[MDN] -> verify syntax and behavior
repeat`
        ),
        bestPractices: bullets(
          "Use DevTools to inspect broken markup before editing randomly.",
          "Use MDN when you know the name of the thing you are learning or debugging.",
          "Keep the editor, browser, and docs side-by-side whenever possible."
        ),
        memoryHook: paragraphs("Write, load, inspect, verify, repeat.")
      },
      quickChecks: [
        "What is DevTools better for than video replay?",
        "When should you open MDN?",
        "Why does environment setup matter so early?"
      ]
    })
  ];

  const module03Topics = [
    topic({
      id: "m03-fundamentals",
      module: "3.1",
      title: "HTML Fundamentals: Tags, Elements, Attributes, and Nesting",
      transcriptRefs: ["03:002", "03:003"],
      prerequisites: ["HTML vs CSS vs JavaScript"],
      sections: {
        whyThisMatters: paragraphs(
          "This is the grammar of HTML. If you misunderstand tags, attributes, or nesting, everything else becomes brittle."
        ),
        eli5: paragraphs(
          "An HTML page is like stacking labeled boxes inside bigger boxes. The labels tell the browser what each box is for."
        ),
        formalDefinition: paragraphs(
          "A tag is the text inside angle brackets. An element is the full unit made from the opening tag, content, and closing tag. An attribute is extra information placed inside an opening tag. Nesting means placing one element inside another."
        ),
        terminology: terms(
          ["opening tag", "The start of an element, like `<p>`."],
          ["closing tag", "The end of an element, like `</p>`."],
          ["attribute", "Extra information inside a tag, like `href` or `src`."]
        ),
        syntax: code(
          "html",
          `<a href="https://developer.mozilla.org">Read MDN</a>`,
          "The `a` tag creates a link. The `href` attribute stores the destination URL. The text between the tags is the clickable content."
        ),
        examples: codes(
          ["Start small, then layer complexity."],
          [
            { language: "html", content: `<p>Hello, web!</p>` },
            { language: "html", content: `<h1><em>Important</em> heading</h1>` },
            {
              language: "html",
              content: `<img src="cat.jpg" alt="A sleepy orange cat">`
            }
          ],
          ["The third example is a void element: it does not wrap inner content."]
        ),
        commonMistakes: bullets(
          "Crossing tags instead of nesting them properly.",
          "Forgetting quotes around attribute values.",
          "Using an attribute name but not supplying a valid value."
        ),
        debuggingMindset: bullets(
          "If the page looks wildly wrong, first check whether you forgot a closing tag or nested elements incorrectly.",
          "Use DevTools Elements panel to see the DOM tree the browser actually built."
        ),
        comparison: table(
          ["Term", "Meaning"],
          [
            ["Tag", "Piece of markup like `<p>`"],
            ["Element", "Whole structure like `<p>Hello</p>`"]
          ]
        ),
        memoryHook: paragraphs("Tag = label. Element = complete box. Attribute = sticky note on the box.")
      },
      quickChecks: [
        "What is the difference between a tag and an element?",
        "What does an attribute do?",
        "What does proper nesting mean?"
      ]
    }),
    topic({
      id: "m03-first-page",
      module: "3.2",
      title: "Building the First HTML Page",
      transcriptRefs: ["03:003"],
      prerequisites: ["HTML fundamentals"],
      sections: {
        syntax: code(
          "html",
          `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <title>My First Page</title>
  </head>
  <body>
    <h1>Hello world</h1>
    <p>I made a real web page.</p>
  </body>
</html>`,
          "This is the smallest complete page worth practicing."
        ),
        examples: paragraphs(
          "Basic: create a page with one heading and one paragraph.",
          "Practical: replace the text with a short personal bio.",
          "Advanced edge case: open the file in a browser, then intentionally remove a closing tag and inspect how the DOM changes."
        ),
        bestPractices: bullets(
          "Type it yourself at least once.",
          "Save often and refresh the browser often.",
          "Name files clearly, such as `index.html` or `about.html`."
        )
      },
      quickChecks: [
        "What is the smallest complete page you can build from memory?",
        "What changes when you edit the file and refresh the browser?",
        "Why is typing the page yourself useful?"
      ]
    }),
    topic({
      id: "m03-text-elements",
      module: "3.3",
      title: "Paragraphs and Headings",
      transcriptRefs: ["03:005", "03:006"],
      prerequisites: ["HTML fundamentals"],
      sections: {
        whyThisMatters: paragraphs(
          "Most pages are mostly text. Learning how to structure text correctly is not optional."
        ),
        eli5: paragraphs(
          "Headings are signposts. Paragraphs are the actual road."
        ),
        syntax: codes(
          ["Use headings to show document structure, not just visual size."],
          [
            { language: "html", content: `<h1>Chicken Facts</h1>` },
            { language: "html", content: `<h2>Diet</h2>` },
            { language: "html", content: `<p>Chickens are omnivores...</p>` }
          ]
        ),
        comparison: table(
          ["Element", "Best use"],
          [
            ["Heading", "Section title or page title"],
            ["Paragraph", "Regular text block"]
          ]
        ),
        bestPractices: bullets(
          "Use one meaningful `h1` per page when possible.",
          "Do not choose heading levels for size alone.",
          "Keep paragraphs as actual prose blocks, not as a generic spacing hack."
        )
      },
      quickChecks: [
        "Why should headings represent structure instead of pure appearance?",
        "When would you use a paragraph instead of a heading?",
        "What is a common misuse of heading tags?"
      ]
    }),
    topic({
      id: "m03-boilerplate",
      module: "3.4",
      title: "HTML Boilerplate",
      transcriptRefs: ["03:009"],
      prerequisites: ["First HTML page"],
      sections: {
        whyThisMatters: paragraphs(
          "Boilerplate is the standard page wrapper that gives the browser important setup information."
        ),
        eli5: paragraphs(
          "If the visible body is the house, boilerplate is the foundation and utility wiring."
        ),
        syntax: code(
          "html",
          `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
  </head>
  <body></body>
</html>`,
          "Each part solves a setup problem: document type, language, character encoding, viewport behavior, and page title."
        ),
        terminology: terms(
          ["DOCTYPE", "Tells the browser to use modern HTML parsing mode."],
          ["charset", "Character encoding used to display text correctly."],
          ["viewport", "The visible area of the page in the browser."]
        ),
        memoryHook: paragraphs("Boilerplate = page setup before page content.")
      },
      quickChecks: [
        "Why do we include a DOCTYPE?",
        "What does the viewport meta tag help with?",
        "Which part of boilerplate controls the browser tab title?"
      ]
    }),
    topic({
      id: "m03-lists",
      module: "3.5",
      title: "Lists",
      transcriptRefs: ["03:011"],
      prerequisites: ["HTML fundamentals"],
      sections: {
        syntax: codes(
          ["HTML gives you unordered and ordered lists."],
          [
            { language: "html", content: `<ul><li>Milk</li><li>Bread</li></ul>` },
            { language: "html", content: `<ol><li>Wake up</li><li>Code</li></ol>` }
          ]
        ),
        comparison: table(
          ["List type", "When to use it"],
          [
            ["`ul`", "Order does not matter"],
            ["`ol`", "Order matters"]
          ]
        ),
        memoryHook: paragraphs("If the order changes meaning, use `ol`. If it does not, use `ul`.")
      },
      quickChecks: [
        "When should you use an ordered list?",
        "Which element always goes inside `ul` or `ol`?",
        "Why is using paragraphs instead of list items a weaker choice?"
      ]
    }),
    topic({
      id: "m03-links",
      module: "3.6",
      title: "Anchor Tags and Linking",
      transcriptRefs: ["03:013"],
      prerequisites: ["Attributes", "File paths"],
      sections: {
        syntax: codes(
          ["Links can point to full URLs or local files."],
          [
            {
              language: "html",
              content: `<a href="https://developer.mozilla.org">Visit MDN</a>`
            },
            {
              language: "html",
              content: `<a href="./about.html">About this site</a>`
            }
          ]
        ),
        foundationalExplanation: paragraphs(
          "The `href` value is the address. If the address is wrong, the link is wrong. That is why path understanding matters."
        ),
        commonMistakes: bullets(
          "Using a bad relative path.",
          "Forgetting the `href` attribute entirely.",
          "Using a generic 'click here' label instead of descriptive link text."
        ),
        bestPractices: bullets(
          "Write descriptive link text.",
          "Test every link after writing it.",
          "Use relative paths for pages inside the same project."
        )
      },
      quickChecks: [
        "What does `href` store?",
        "What is the difference between an absolute URL and a relative path?",
        "Why is descriptive link text useful?"
      ]
    }),
    topic({
      id: "m03-images",
      module: "3.7",
      title: "Images",
      transcriptRefs: ["03:014"],
      prerequisites: ["Attributes", "File paths"],
      sections: {
        syntax: code(
          "html",
          `<img src="./images/marathon-banner.jpg" alt="Runners crossing the starting line">`,
          "The `src` attribute points to the image file. The `alt` attribute describes the image when it cannot be seen."
        ),
        bestPractices: bullets(
          "Always include meaningful `alt` text unless the image is purely decorative.",
          "Check file paths carefully.",
          "Use images to support content, not replace essential text."
        ),
        memoryHook: paragraphs("`src` finds the image. `alt` explains the image.")
      },
      quickChecks: [
        "What does the `alt` attribute do?",
        "Why do broken image paths matter?",
        "When might `alt` text be empty?"
      ]
    }),
    topic({
      id: "m03-comments",
      module: "3.8",
      title: "Comments",
      transcriptRefs: ["03:015"],
      prerequisites: ["HTML fundamentals"],
      sections: {
        syntax: code(
          "html",
          `<!-- Main hero section starts here -->`,
          "Comments are notes for humans reading the code. The browser does not render them as page content."
        ),
        bestPractices: bullets(
          "Use comments sparingly and only when they add real context.",
          "Do not leave outdated comments that lie about the code.",
          "Never put secrets in comments."
        ),
        memoryHook: paragraphs("Good comment: helps future humans. Bad comment: repeats obvious code.")
      },
      quickChecks: [
        "Who are comments mainly for?",
        "Why can stale comments be harmful?",
        "Should comments contain private data?"
      ]
    }),
    topic({
      id: "m03-inspector",
      module: "3.9",
      title: "Chrome Inspector Usage",
      transcriptRefs: ["03:008"],
      prerequisites: ["HTML fundamentals"],
      sections: {
        whyThisMatters: paragraphs(
          "Inspector is one of the most useful beginner debugging tools because it shows what the browser actually built."
        ),
        syntax: visual(
          "A simple debugging sequence:",
          `[Broken link or layout]
      -> [Open DevTools]
      -> [Inspect element]
      -> [Check HTML structure]
      -> [Check attributes]
      -> [Fix code]
      -> [Refresh]`
        ),
        examples: paragraphs(
          "Basic: inspect a heading and see where it sits in the DOM.",
          "Practical: inspect a broken image and verify the `src` path.",
          "Advanced: compare the source code you wrote with the DOM tree the browser repaired."
        ),
        bestPractices: bullets(
          "Use the Elements panel before guessing.",
          "Hover elements in DevTools to see what part of the page they match.",
          "Read both markup and computed styles when debugging."
        )
      },
      quickChecks: [
        "What problem is Inspector especially good at solving?",
        "Why might the DOM tree look slightly different from the source you typed?",
        "What should you inspect first when an image is not showing?"
      ]
    })
  ];

  const module04Topics = [
    topic({
      id: "m04-html5",
      module: "4.1",
      title: "What HTML5 Means",
      transcriptRefs: ["04:002"],
      prerequisites: ["HTML basics"],
      sections: {
        whyThisMatters: paragraphs(
          "Beginners hear 'HTML5' constantly and often think it is a separate language. It is not."
        ),
        eli5: paragraphs(
          "HTML5 is like a newer edition of the same rulebook, not a completely different sport."
        ),
        formalDefinition: paragraphs(
          "HTML5 refers to the modern standard and ongoing living specification for HTML, including updated elements, APIs, and parsing behavior."
        ),
        memoryHook: paragraphs("HTML5 = modern HTML, not magical different HTML.")
      },
      quickChecks: [
        "Is HTML5 a different language from HTML?",
        "Why is the term HTML5 still used?",
        "What misunderstanding do beginners often have about it?"
      ]
    }),
    topic({
      id: "m04-block-inline",
      module: "4.2",
      title: "Block vs Inline Elements",
      transcriptRefs: ["04:003"],
      prerequisites: ["HTML elements"],
      sections: {
        syntax: visual(
          "Block and inline describe default flow behavior.",
          `[Block element]
Starts on a new line
Takes the full available width by default

[Inline element]
Flows inside a line of text
Only takes as much width as it needs`
        ),
        comparison: table(
          ["Type", "Behavior"],
          [
            ["Block", "New line, full-width by default"],
            ["Inline", "Stays inside text flow"]
          ]
        ),
        memoryHook: paragraphs("Block breaks the line. Inline lives in the line.")
      },
      quickChecks: [
        "Why do paragraphs stack vertically by default?",
        "Why can a `span` sit inside a sentence without breaking the line?",
        "Is block vs inline mainly about meaning or default layout behavior?"
      ]
    }),
    topic({
      id: "m04-div-span",
      module: "4.3",
      title: "div and span",
      transcriptRefs: ["04:003"],
      prerequisites: ["Block vs inline"],
      sections: {
        syntax: codes(
          ["`div` is generic block-level structure. `span` is generic inline structure."],
          [
            { language: "html", content: `<div class="card">Card content</div>` },
            { language: "html", content: `<p>Use a <span class="highlight">highlight</span> in a sentence.</p>` }
          ]
        ),
        foundationalExplanation: paragraphs(
          "These elements are useful when you need grouping but there is no more meaningful semantic element that fits the content."
        ),
        commonMistakes: bullets(
          "Using `div` for everything even when semantic elements like `header`, `nav`, or `main` would be better.",
          "Using `span` as if it were a block container."
        ),
        memoryHook: paragraphs("`div` = generic block box. `span` = generic inline wrapper.")
      },
      quickChecks: [
        "When is a `div` a better choice than a semantic element?",
        "Why is `span` useful inside text?",
        "What is the main risk of using `div` everywhere?"
      ]
    }),
    topic({
      id: "m04-odd-elements",
      module: "4.4",
      title: "hr, br, sup, and sub",
      transcriptRefs: ["04:004"],
      prerequisites: ["HTML basics"],
      sections: {
        syntax: codes(
          ["These are small utility elements, but they each have a specific job."],
          [
            { language: "html", content: `<hr>` },
            { language: "html", content: `Line one<br>Line two` },
            { language: "html", content: `H<sub>2</sub>O and 10<sup>2</sup>` }
          ]
        ),
        comparison: table(
          ["Element", "Use"],
          [
            ["`hr`", "Thematic break between sections"],
            ["`br`", "Line break inside text"],
            ["`sup`", "Superscript"],
            ["`sub`", "Subscript"]
          ]
        ),
        memoryHook: paragraphs("Use them for the exact job they were designed for, not as spacing hacks.")
      },
      quickChecks: [
        "Why is `br` a poor substitute for paragraph structure?",
        "When would `sub` make sense?",
        "What does `hr` communicate semantically?"
      ]
    }),
    topic({
      id: "m04-entities",
      module: "4.5",
      title: "HTML Entities",
      transcriptRefs: ["04:005"],
      prerequisites: ["HTML text content"],
      sections: {
        syntax: codes(
          ["Entities let you represent special characters safely."],
          [
            { language: "html", content: `&lt;p&gt;This shows literal angle brackets&lt;/p&gt;` },
            { language: "html", content: `Copyright &copy; 2026` }
          ]
        ),
        memoryHook: paragraphs("If the browser would treat the character as markup, use an entity instead.")
      },
      quickChecks: [
        "Why would you use `&lt;` instead of `<` in text?",
        "What problem do entities solve?",
        "Are entities only for symbols, or also for reserved markup characters?"
      ]
    }),
    topic({
      id: "m04-semantic-html",
      module: "4.6",
      title: "Semantic HTML",
      transcriptRefs: ["04:007"],
      prerequisites: ["div and span", "Headings and structure"],
      sections: {
        whyThisMatters: paragraphs(
          "Semantic HTML is where markup stops being a pile of boxes and starts becoming meaningful structure.",
          "This matters for accessibility, SEO, maintainability, and teamwork."
        ),
        eli5: paragraphs(
          "Semantic HTML is like labeling rooms in a house as kitchen, bedroom, and bathroom instead of naming every room 'box 1', 'box 2', and 'box 3'."
        ),
        syntax: codes(
          ["Semantic elements communicate purpose."],
          [
            {
              language: "html",
              content: `<header>
  <nav>...</nav>
</header>
<main>
  <article>...</article>
</main>
<footer>...</footer>`
            }
          ]
        ),
        comparison: table(
          ["Approach", "Strength"],
          [
            ["Generic containers only", "Flexible but vague"],
            ["Semantic structure", "Readable and meaningful"]
          ]
        ),
        memoryHook: paragraphs("Meaning before styling.")
      },
      quickChecks: [
        "Why is semantic HTML better than a page built only from `div` elements?",
        "Who benefits from semantic HTML besides the developer?",
        "Does semantic HTML automatically control appearance?"
      ]
    }),
    topic({
      id: "m04-semantic-elements",
      module: "4.7",
      title: "Semantic Elements in Practice",
      transcriptRefs: ["04:008"],
      prerequisites: ["Semantic HTML"],
      sections: {
        syntax: visual(
          "A common semantic page structure looks like this:",
          `html
└── body
    ├── header
    │   └── nav
    ├── main
    │   ├── section
    │   └── article
    ├── aside
    └── footer`
        ),
        examples: paragraphs(
          "Use `header` for the page or section intro.",
          "Use `nav` for navigational links.",
          "Use `main` for the central page content.",
          "Use `article` for standalone content and `section` for grouped content."
        ),
        bestPractices: bullets(
          "Pick elements based on meaning, not on default styling.",
          "If you cannot explain the role of an element, reconsider the choice."
        )
      },
      quickChecks: [
        "What is a strong use case for `main`?",
        "When is `article` stronger than a plain `section`?",
        "Should you choose `nav` because it looks a certain way? Why or why not?"
      ]
    }),
    topic({
      id: "m04-screen-readers",
      module: "4.8",
      title: "Screen Readers and Accessibility Meaning",
      transcriptRefs: ["04:009"],
      prerequisites: ["Semantic HTML"],
      sections: {
        whyThisMatters: paragraphs(
          "Accessibility is not an optional bonus. It affects whether real people can use what you build."
        ),
        eli5: paragraphs(
          "A screen reader is like a narrator reading the page out loud. Good HTML helps the narrator tell the story correctly."
        ),
        foundationalExplanation: paragraphs(
          "Screen readers rely on proper headings, landmarks, labels, and alternative text.",
          "When markup has meaning, assistive technologies can announce structure, skip navigation, move by headings, and connect labels to inputs."
        ),
        bestPractices: bullets(
          "Use semantic elements where they truly fit.",
          "Use headings in a logical order.",
          "Label form controls clearly."
        ),
        memoryHook: paragraphs("If a machine cannot understand the structure, many humans cannot use it well either.")
      },
      quickChecks: [
        "Why does semantic HTML help screen readers?",
        "What are two markup decisions that improve accessibility immediately?",
        "Is accessibility only about users who are blind?"
      ]
    }),
    topic({
      id: "m04-emmet",
      module: "4.9",
      title: "Emmet and Editor Productivity",
      transcriptRefs: ["04:010"],
      prerequisites: ["HTML basics", "Editor setup"],
      sections: {
        whyThisMatters: paragraphs(
          "Productivity shortcuts are not just about speed. They reduce friction, which gives you more focus for learning actual concepts."
        ),
        syntax: codes(
          ["Emmet abbreviations expand into HTML structures."],
          [
            { language: "text", content: `ul>li*3` },
            {
              language: "html",
              content: `<ul>
  <li></li>
  <li></li>
  <li></li>
</ul>`
            }
          ]
        ),
        memoryHook: paragraphs("Emmet is shorthand, not understanding. Learn the real HTML first, then let Emmet save keystrokes.")
      },
      quickChecks: [
        "Why should Emmet come after basic HTML understanding, not before?",
        "What does `li*3` mean in an Emmet abbreviation?",
        "How can productivity tools help beginners without replacing learning?"
      ]
    })
  ];

  const module05Topics = [
    topic({
      id: "m05-table-basics",
      module: "5.1",
      title: "Table Basics",
      transcriptRefs: ["05:003"],
      prerequisites: ["HTML structure"],
      sections: {
        whyThisMatters: paragraphs(
          "Tables are for data arranged in rows and columns. They are still common in schedules, comparison matrices, pricing breakdowns, and dashboards."
        ),
        eli5: paragraphs("A table is a spreadsheet-shaped way to display related data."),
        syntax: code(
          "html",
          `<table>
  <tr>
    <th>Runner</th>
    <th>Time</th>
  </tr>
  <tr>
    <td>Maya</td>
    <td>42:10</td>
  </tr>
</table>`
        ),
        bestPractices: bullets(
          "Use tables for data, not page layout.",
          "Think in rows and columns first before writing the markup."
        )
      },
      quickChecks: [
        "What kind of content is a table actually for?",
        "Why is using tables for overall page layout a bad habit now?",
        "What is the relationship between rows and columns in a table?"
      ]
    }),
    topic({
      id: "m05-tr-td-th",
      module: "5.2",
      title: "tr, td, and th",
      transcriptRefs: ["05:004"],
      prerequisites: ["Table basics"],
      sections: {
        syntax: codes(
          ["These are the core building blocks of a simple data table."],
          [
            { language: "html", content: `<tr><th>Name</th><th>Age</th></tr>` },
            { language: "html", content: `<tr><td>Colt</td><td>35</td></tr>` }
          ]
        ),
        comparison: table(
          ["Element", "Job"],
          [
            ["`tr`", "Table row"],
            ["`th`", "Header cell"],
            ["`td`", "Data cell"]
          ]
        ),
        memoryHook: paragraphs("`tr` = row. `th` = header. `td` = data.")
      },
      quickChecks: [
        "What does `tr` stand for?",
        "When would you use `th` instead of `td`?",
        "Why do header cells matter semantically?"
      ]
    }),
    topic({
      id: "m05-table-groups",
      module: "5.3",
      title: "thead, tbody, and tfoot",
      transcriptRefs: ["05:005"],
      prerequisites: ["tr, td, th"],
      sections: {
        syntax: code(
          "html",
          `<table>
  <thead>
    <tr><th>Division</th><th>Slots</th></tr>
  </thead>
  <tbody>
    <tr><td>10K</td><td>240</td></tr>
  </tbody>
  <tfoot>
    <tr><td>Total</td><td>240</td></tr>
  </tfoot>
</table>`
        ),
        foundationalExplanation: paragraphs(
          "These elements group different parts of the table so structure is clearer to both humans and tools."
        ),
        memoryHook: paragraphs("Head, body, foot: tables have sections too.")
      },
      quickChecks: [
        "What does `thead` contain?",
        "Why might `tfoot` be useful?",
        "Do these elements replace rows, or organize rows?"
      ]
    }),
    topic({
      id: "m05-span-cells",
      module: "5.4",
      title: "colspan and rowspan",
      transcriptRefs: ["05:006"],
      prerequisites: ["Basic tables"],
      sections: {
        syntax: codes(
          ["These let one cell cover more than one row or column."],
          [
            { language: "html", content: `<th colspan="2">Registration Summary</th>` },
            { language: "html", content: `<td rowspan="2">Weekend Pass</td>` }
          ]
        ),
        memoryHook: paragraphs("Span means stretch across table cells.")
      },
      quickChecks: [
        "What does `colspan=\"2\"` do?",
        "When could `rowspan` make a table clearer?",
        "Why can these attributes make tables harder to reason about if overused?"
      ]
    }),
    topic({
      id: "m05-form-basics",
      module: "5.5",
      title: "Form Fundamentals",
      transcriptRefs: ["05:008"],
      prerequisites: ["Request/response cycle"],
      sections: {
        whyThisMatters: paragraphs(
          "Forms are how users send information to the web: search queries, registrations, logins, reviews, checkouts, and more."
        ),
        syntax: code(
          "html",
          `<form action="/signup" method="get">
  <input type="text" name="username">
  <button>Join</button>
</form>`
        ),
        foundationalExplanation: paragraphs(
          "A form wraps controls that collect input.",
          "When the form submits, the browser packages the control values and sends them as part of a request."
        ),
        memoryHook: paragraphs("A form is an input-collection wrapper that turns user input into request data.")
      },
      quickChecks: [
        "What is the job of the `form` element?",
        "What happens when a form submits?",
        "Why do forms matter far beyond beginner exercises?"
      ]
    }),
    topic({
      id: "m05-input-types",
      module: "5.6",
      title: "Common Input Types",
      transcriptRefs: ["05:009"],
      prerequisites: ["Form fundamentals"],
      sections: {
        syntax: codes(
          ["Different input types communicate different kinds of data."],
          [
            { language: "html", content: `<input type="text" name="fullName">` },
            { language: "html", content: `<input type="email" name="email">` },
            { language: "html", content: `<input type="password" name="password">` }
          ]
        ),
        bestPractices: bullets(
          "Choose the type that matches the data.",
          "Use specialized types like `email` when you can because the browser can help validate and present better keyboards on mobile."
        )
      },
      quickChecks: [
        "Why is `type=\"email\"` better than `type=\"text\"` for an email field?",
        "What is one benefit of matching the input type to the data?",
        "Which type hides typed characters?"
      ]
    }),
    topic({
      id: "m05-labels",
      module: "5.7",
      title: "Labels",
      transcriptRefs: ["05:010"],
      prerequisites: ["Inputs", "Attributes"],
      sections: {
        whyThisMatters: paragraphs(
          "Labels are one of the biggest beginner-level accessibility wins you can make."
        ),
        syntax: code(
          "html",
          `<label for="email">Email address</label>
<input id="email" type="email" name="email">`
        ),
        foundationalExplanation: paragraphs(
          "The `for` attribute on the label should match the `id` of the input.",
          "That connection helps screen readers and also lets users click the label to focus the input."
        ),
        memoryHook: paragraphs("`for` on the label points to `id` on the input.")
      },
      quickChecks: [
        "What does a label improve besides appearance?",
        "What two attributes connect a label to an input?",
        "Why is placeholder text not a full substitute for a label?"
      ]
    }),
    topic({
      id: "m05-buttons",
      module: "5.8",
      title: "Buttons",
      transcriptRefs: ["05:011"],
      prerequisites: ["Forms"],
      sections: {
        syntax: codes(
          ["Buttons can submit forms or act as generic clickable controls."],
          [
            { language: "html", content: `<button>Submit form</button>` },
            { language: "html", content: `<button type="button">Do not submit</button>` }
          ]
        ),
        commonMistakes: bullets(
          "Forgetting that a plain button inside a form submits by default.",
          "Using unclear button text like 'Click me' instead of action-based language."
        ),
        memoryHook: paragraphs("Inside a form, a plain button usually means 'submit' unless told otherwise.")
      },
      quickChecks: [
        "What does a plain `<button>` do inside a form by default?",
        "When would `type=\"button\"` be useful?",
        "Why should button text describe the action?"
      ]
    }),
    topic({
      id: "m05-name-value",
      module: "5.9",
      title: "name, value, and Submission Data",
      transcriptRefs: ["05:012"],
      prerequisites: ["Forms", "Inputs"],
      sections: {
        whyThisMatters: paragraphs(
          "This is the hidden engine of form submission. If you miss it, forms feel random."
        ),
        syntax: code(
          "html",
          `<input type="text" name="city" value="Dhaka">`
        ),
        foundationalExplanation: paragraphs(
          "The `name` attribute is the key sent in the request. The control's current content or selected value is the value paired with that key.",
          "Without `name`, the browser usually has nothing to send for that control."
        ),
        comparison: table(
          ["Attribute", "Role"],
          [
            ["`id`", "Connects labels, CSS, JS, and unique identity"],
            ["`name`", "Defines the key sent with form data"],
            ["`value`", "The current or default value of the control"]
          ]
        ),
        memoryHook: paragraphs("`name` makes the field submit-able. `value` is what gets sent.")
      },
      quickChecks: [
        "What happens if an input has no `name`?",
        "What is the difference between `id` and `name`?",
        "What does `value` represent?"
      ]
    }),
    topic({
      id: "m05-search-forms",
      module: "5.10",
      title: "Search Form Examples",
      transcriptRefs: ["05:013"],
      prerequisites: ["name and submission data"],
      sections: {
        syntax: codes(
          ["A search form often just submits a GET request with query data."],
          [
            {
              language: "html",
              content: `<form action="https://www.google.com/search" method="get">
  <input type="text" name="q">
  <button>Search Google</button>
</form>`
            }
          ],
          ["The browser will build a URL like `...?q=marathon+training`."]
        ),
        foundationalExplanation: paragraphs(
          "This topic is a concrete way to see how form inputs become URL query parameters."
        ),
        memoryHook: paragraphs("Search boxes often mean GET + query string.")
      },
      quickChecks: [
        "Why does a search form often use GET instead of POST?",
        "What role does the `q` name play in the example?",
        "Where would you see the submitted search value?"
      ]
    }),
    topic({
      id: "m05-choice-inputs",
      module: "5.11",
      title: "Radio Buttons, Checkboxes, and Selects",
      transcriptRefs: ["05:014"],
      prerequisites: ["Input types"],
      sections: {
        syntax: codes(
          ["These controls handle choices differently."],
          [
            {
              language: "html",
              content: `<input type="radio" name="shirtSize" value="M">`
            },
            {
              language: "html",
              content: `<input type="checkbox" name="terms" value="accepted">`
            },
            {
              language: "html",
              content: `<select name="raceDistance"><option>5K</option></select>`
            }
          ]
        ),
        comparison: table(
          ["Control", "Typical behavior"],
          [
            ["Radio", "Choose one from a group"],
            ["Checkbox", "Toggle one or many choices"],
            ["Select", "Choose from a dropdown list"]
          ]
        ),
        memoryHook: paragraphs("Radio = one. Checkbox = many toggles. Select = dropdown menu.")
      },
      quickChecks: [
        "Why do related radio buttons share the same `name`?",
        "When is a checkbox better than a radio button?",
        "What user experience does `select` provide?"
      ]
    }),
    topic({
      id: "m05-range-textarea",
      module: "5.12",
      title: "Range Inputs and Textarea",
      transcriptRefs: ["05:015"],
      prerequisites: ["Input types"],
      sections: {
        syntax: codes(
          ["These controls cover sliders and longer free-form text."],
          [
            { language: "html", content: `<input type="range" min="0" max="10" name="effort">` },
            { language: "html", content: `<textarea name="notes" rows="4" cols="30"></textarea>` }
          ]
        ),
        memoryHook: paragraphs("Range = slider. Textarea = multi-line text box.")
      },
      quickChecks: [
        "Why would you choose `textarea` over a plain text input?",
        "What kind of interaction does a range input enable?",
        "What do `min` and `max` help define?"
      ]
    }),
    topic({
      id: "m05-validation",
      module: "5.13",
      title: "HTML5 Validation",
      transcriptRefs: ["05:017"],
      prerequisites: ["Forms", "Input types"],
      sections: {
        whyThisMatters: paragraphs(
          "Native validation gives you a quick first layer of feedback before any JavaScript or backend validation exists."
        ),
        syntax: codes(
          ["Validation attributes tell the browser basic rules."],
          [
            { language: "html", content: `<input type="email" required>` },
            { language: "html", content: `<input type="text" minlength="3" maxlength="20">` },
            { language: "html", content: `<input type="number" min="1" max="99">` }
          ]
        ),
        commonMistakes: bullets(
          "Thinking browser validation replaces backend validation. It does not.",
          "Using validation rules without readable labels and instructions."
        ),
        memoryHook: paragraphs("Native validation is a helpful gatekeeper, not your final security system.")
      },
      quickChecks: [
        "What does `required` do?",
        "Why is HTML validation helpful but insufficient on its own?",
        "What kind of rule can `minlength` enforce?"
      ]
    }),
    topic({
      id: "m05-marathon",
      module: "5.14",
      title: "Marathon Registration Form Build",
      transcriptRefs: ["05:018", "05:019"],
      prerequisites: ["All earlier form topics"],
      sections: {
        whyThisMatters: paragraphs(
          "This is where the form topics stop being isolated and start working together as a real page feature."
        ),
        syntax: code(
          "html",
          `<form>
  <label for="runner-name">Full name</label>
  <input id="runner-name" name="runnerName" type="text" required>

  <label for="runner-email">Email</label>
  <input id="runner-email" name="email" type="email" required>

  <fieldset>
    <legend>Race distance</legend>
    <label><input type="radio" name="distance" value="5k" required> 5K</label>
    <label><input type="radio" name="distance" value="10k"> 10K</label>
  </fieldset>

  <button>Register</button>
</form>`
        ),
        foundationalExplanation: paragraphs(
          "A real form pulls together labels, input types, names, values, grouping, and validation.",
          "This mini build is the bridge from syntax drills to actual product-building."
        ),
        bestPractices: bullets(
          "Group related fields logically.",
          "Write visible labels and helpful button text.",
          "Test the form using keyboard-only navigation."
        ),
        memoryHook: paragraphs("A real form is not one field; it is a system of coordinated fields.")
      },
      quickChecks: [
        "What concepts combine inside the registration form?",
        "Why is grouping related controls useful?",
        "What would you test manually after building the form?"
      ]
    })
  ];

  const phase1Modules = [
    {
      id: "phase1-module-01",
      label: "Module 01",
      title: "Course Orientation",
      summary: "Use the course as a skill-building system, not a passive video playlist.",
      topics: module01Topics
    },
    {
      id: "phase1-module-02",
      label: "Module 02",
      title: "An Introduction to Web Development",
      summary: "Build the browser, web, and server mental models that support everything else.",
      topics: module02Topics
    },
    {
      id: "phase1-module-03",
      label: "Module 03",
      title: "HTML The Essentials",
      summary: "Learn the actual grammar of HTML and the elements you will use constantly.",
      topics: module03Topics
    },
    {
      id: "phase1-module-04",
      label: "Module 04",
      title: "HTML Next Steps and Semantics",
      summary: "Move from raw structure to meaning, accessibility, and cleaner markup.",
      topics: module04Topics
    },
    {
      id: "phase1-module-05",
      label: "Module 05",
      title: "HTML Forms and Tables",
      summary: "Build data tables and forms that collect useful information correctly.",
      topics: module05Topics
    }
  ];

  const phase2Modules = [
    {
      id: "phase2-module-01",
      label: "Module 01 Practice",
      title: "Orientation Checkpoint",
      summary: "Lock in the learning workflow before the technical load gets heavier.",
      conceptChecks: [
        {
          prompt: "Explain the difference between 'finishing a course' and 'developing transferable skill.'",
          type: "Short answer",
          answer: "Finishing a course is completion. Transferable skill means you can solve related problems in new contexts without hand-holding."
        },
        {
          prompt: "Why is copying a solution before trying the exercise harmful?",
          type: "Misconception check",
          answer: "It replaces retrieval and problem-solving with recognition. You feel familiarity without building the ability to perform."
        }
      ],
      guidedPractice: [
        {
          prompt: "Create a learning checklist for every coding exercise you do this week.",
          type: "Easy",
          hint: "Include attempt, inspect, compare, refactor, explain.",
          answer: "A solid checklist is: try from memory, inspect result, look up the exact gap, compare with reference, rewrite cleanly, explain aloud."
        },
        {
          prompt: "Write a one-paragraph plan for how you will use code, slides, browser, and docs together.",
          type: "Medium",
          answer: "The plan should show active movement between tools rather than passive watching."
        }
      ],
      reflection: [
        "I understand that the course is a fundamentals engine rather than a guarantee machine.",
        "I have a clear workflow for attempting exercises before opening solutions."
      ],
      activeRecall: [
        "What are the three best signs that your learning is getting stronger?",
        "What should you do first when an exercise feels impossible?"
      ],
      masteryCriteria: [
        "You can describe a repeatable study loop without prompting.",
        "You stop treating confusion as failure and start treating it as input."
      ]
    },
    {
      id: "phase2-module-02",
      label: "Module 02 Practice",
      title: "Internet and Web Checkpoint",
      summary: "Make sure the network and browser/server model is actually yours now.",
      conceptChecks: [
        {
          prompt: "In plain English, explain the difference between the internet and the web.",
          type: "Explain in your own words",
          answer: "The internet is the infrastructure and network. The web is one service that runs on top of it using browsers and HTTP."
        },
        {
          prompt: "A browser asks for a page and gets HTML back. What has happened conceptually?",
          type: "Concept trace",
          answer: "A client sent a request, a server handled it, and a response came back containing a resource."
        }
      ],
      guidedPractice: [
        {
          prompt: "Draw the request/response cycle from memory.",
          type: "Easy",
          answer: "Client -> request -> server -> response -> browser render."
        },
        {
          prompt: "Name one front-end responsibility and one back-end responsibility in a login flow.",
          type: "Medium",
          answer: "Front-end collects credentials and displays feedback. Back-end verifies credentials and returns an auth result."
        },
        {
          prompt: "What changes if the CSS file path is wrong?",
          type: "Debugging",
          answer: "The HTML may load, but the CSS request will fail and the page will appear unstyled."
        }
      ],
      reflection: [
        "I can now separate browser problems from server problems more clearly.",
        "I understand why one page load often means many requests."
      ],
      activeRecall: [
        "What are the jobs of HTML, CSS, and JavaScript?",
        "What role does the browser play after receiving HTML?"
      ],
      masteryCriteria: [
        "You can explain client, server, browser, request, and response without mixing them up.",
        "You can use the Network tab conceptually when something fails to load."
      ]
    },
    {
      id: "phase2-module-03",
      label: "Module 03 Practice",
      title: "HTML Essentials Checkpoint",
      summary: "Turn raw syntax into actual page-building confidence.",
      conceptChecks: [
        {
          prompt: "What is the difference between a tag, an element, and an attribute?",
          type: "Short answer",
          answer: "A tag is the markup label, an element is the full unit, and an attribute is extra info on the opening tag."
        },
        {
          prompt: "Why is a broken image often a path problem rather than an image-tag problem?",
          type: "Misconception check",
          answer: "The image element may be correct, but the `src` value might point to the wrong location."
        }
      ],
      guidedPractice: [
        {
          prompt: "Write a tiny page with a heading, paragraph, list, link, and image from memory.",
          type: "Easy",
          answer: "A correct answer includes valid opening and closing tags, plus `href`, `src`, and `alt` where needed."
        },
        {
          prompt: "Break your markup on purpose by removing a closing tag, then inspect the DOM.",
          type: "What-if",
          answer: "The browser may auto-correct or reshape the DOM, which is why inspection matters."
        }
      ],
      reflection: [
        "I can create a small page without copying a full template.",
        "I know how to diagnose broken links and image paths."
      ],
      activeRecall: [
        "What goes inside the head vs the body?",
        "When do you need an attribute?"
      ],
      masteryCriteria: [
        "You can write basic HTML pages from memory.",
        "You can inspect and correct simple structure errors."
      ]
    },
    {
      id: "phase2-module-04",
      label: "Module 04 Practice",
      title: "Semantics Checkpoint",
      summary: "Make meaning, accessibility, and grouping choices intentionally.",
      conceptChecks: [
        {
          prompt: "Why is semantic HTML better than 'div soup'?",
          type: "Short answer",
          answer: "Semantic HTML communicates purpose to developers, browsers, assistive tech, and search engines."
        },
        {
          prompt: "What is the difference between a `div` and a `section`?",
          type: "Comparison",
          answer: "`div` is generic. `section` carries semantic meaning as grouped content."
        }
      ],
      guidedPractice: [
        {
          prompt: "Take a plain `div`-based layout and rewrite it with semantic landmarks.",
          type: "Medium",
          answer: "Use elements like `header`, `nav`, `main`, `section`, `article`, `footer` when they truly match the content."
        },
        {
          prompt: "Explain block vs inline using two examples from memory.",
          type: "Easy",
          answer: "Paragraph is block. Span is inline."
        }
      ],
      reflection: [
        "I now think about meaning separately from appearance.",
        "I understand why accessibility begins with structure."
      ],
      activeRecall: [
        "Name four semantic elements and what they are for.",
        "When is `span` appropriate?"
      ],
      masteryCriteria: [
        "You can justify why you chose a semantic element.",
        "You avoid using `div` as your first instinct every time."
      ]
    },
    {
      id: "phase2-module-05",
      label: "Module 05 Practice",
      title: "Tables and Forms Checkpoint",
      summary: "Move from isolated syntax to full data and form flows.",
      conceptChecks: [
        {
          prompt: "What is the difference between `id`, `name`, and `value` in a form?",
          type: "Short answer",
          answer: "`id` identifies the control locally, `name` defines the submitted key, and `value` is the data paired with that key."
        },
        {
          prompt: "When should you use a table?",
          type: "Misconception check",
          answer: "For structured data in rows and columns, not for full page layout."
        }
      ],
      guidedPractice: [
        {
          prompt: "Build a two-row schedule table for an event.",
          type: "Easy",
          answer: "Use `table`, `tr`, and either `th` or `td` correctly."
        },
        {
          prompt: "Build a registration form with labels, radio buttons, and validation.",
          type: "Medium",
          answer: "A strong answer includes `label`, `for`, `id`, `name`, `required`, and grouped related inputs."
        },
        {
          prompt: "Debug a form where clicking the label does nothing.",
          type: "Debugging",
          answer: "Check whether the label's `for` matches the input's `id`."
        }
      ],
      reflection: [
        "I understand how forms package and send data.",
        "I can build a small accessible form without guessing."
      ],
      activeRecall: [
        "What is the job of `th`?",
        "What makes labels powerful?"
      ],
      masteryCriteria: [
        "You can build and submit a useful form structure from memory.",
        "You can choose table elements intentionally instead of randomly."
      ]
    }
  ];

  const phase3Blocks = [
    {
      id: "phase3-network-foundations",
      title: "Missing Foundation: DNS, IP, URLs, HTTP, HTTPS, and Status Codes",
      content: [
        paragraphs(
          "DNS translates human-friendly domain names into IP addresses. IP addresses identify devices on a network. URLs tell the browser exactly which resource to request."
        ),
        visual(
          "A simplified web request path with the missing networking pieces filled in.",
          `google.com
   -> DNS lookup
   -> IP address found
   -> Browser opens connection
   -> HTTP request sent
   -> Response returned with status code`
        ),
        table(
          ["Concept", "Beginner-safe meaning"],
          [
            ["DNS", "The internet's phonebook for domain names"],
            ["IP address", "A numeric network address for a device or server"],
            ["HTTP", "Rules for web requests and responses"],
            ["HTTPS", "HTTP with encryption"],
            ["Status code", "A numeric summary of what happened"]
          ]
        )
      ]
    },
    {
      id: "phase3-paths",
      title: "Missing Foundation: File Paths and Relative vs Absolute Linking",
      content: code(
        "html",
        `<a href="./about.html">About</a>
<img src="./images/banner.jpg" alt="Banner">`,
        "A relative path starts from the current file's location. Absolute URLs start from the full web address. Broken paths are one of the most common beginner bugs."
      )
    },
    {
      id: "phase3-dom",
      title: "Missing Foundation: The DOM Tree Mental Model",
      content: visual(
        "The browser turns HTML into a tree in memory called the DOM.",
        `document
└── html
    ├── head
    │   └── title
    └── body
        ├── h1
        ├── p
        └── ul
            ├── li
            └── li`
      )
    },
    {
      id: "phase3-identity",
      title: "Missing Foundation: attributes vs elements vs text content",
      content: table(
        ["Thing", "Example", "Meaning"],
        [
          ["Element", "`<p>Hello</p>`", "Whole markup unit"],
          ["Attribute", "`href=\"...\"`", "Extra information on an opening tag"],
          ["Text content", "`Hello`", "Human-readable content inside elements"]
        ]
      )
    },
    {
      id: "phase3-semantics-style",
      title: "Missing Foundation: Semantics vs Styling",
      content: bullets(
        "Semantics answers: what is this content?",
        "Styling answers: how should this content look?",
        "A `nav` is semantic because it describes a role. `color: red` is styling because it only changes appearance."
      )
    },
    {
      id: "phase3-accessibility",
      title: "Missing Foundation: Accessibility Basics for Landmarks and Forms",
      content: bullets(
        "Use landmarks like `header`, `nav`, `main`, and `footer` so assistive technologies can move through the page intelligently.",
        "Use labels for inputs so users know what each field is for.",
        "Use headings in a logical order so page structure is easy to navigate."
      )
    },
    {
      id: "phase3-get-post",
      title: "Missing Foundation: GET vs POST Groundwork",
      content: table(
        ["Method", "Use case", "Where data commonly appears"],
        [
          ["GET", "Read or search", "Often in the URL"],
          ["POST", "Create or submit sensitive/longer data", "Usually in the request body"]
        ],
        "The course bundle mostly demonstrates GET-style form submission conceptually. Later backend work will deepen this."
      )
    }
  ];

  const phase4Blocks = [
    {
      title: "How Professionals Use These Concepts",
      content: bullets(
        "Internet and request/response thinking shows up in APIs, authentication, deployment, analytics, and debugging.",
        "Semantic HTML is used daily in production interfaces because it improves accessibility, readability, and maintainability.",
        "Tables still matter in admin panels, comparison pages, reporting dashboards, and schedule views.",
        "Forms are everywhere: sign-up, checkout, search, filters, onboarding, feedback, and support."
      )
    },
    {
      title: "Common Real-World Implementation Patterns",
      content: bullets(
        "Use `header`, `nav`, `main`, and `footer` as your semantic page spine.",
        "Use cards, sections, and lists for content grouping, not generic nested containers without purpose.",
        "Use labels, helper text, and field grouping for forms users can actually complete.",
        "Use DevTools Network and Elements panels together when a page or asset fails."
      )
    },
    {
      title: "Real Development Bugs and Thought Process",
      content: bullets(
        "Page loads but looks broken: check whether the CSS request failed.",
        "Link clicks but opens the wrong thing: inspect the `href` value and current file location.",
        "Form submits without expected data: check `name` attributes.",
        "Label click does nothing: verify `for` to `id` connection.",
        "Table looks misaligned: redraw the row and column model on paper before editing markup."
      )
    },
    {
      title: "Implementation Drills",
      content: bullets(
        "Code-reading drill: open a random article page and identify its semantic landmarks.",
        "Bug-fixing drill: intentionally break an image path and repair it using DevTools.",
        "Refactoring drill: take a `div`-heavy page and rewrite it with better semantics.",
        "Feature drill: build a search form that submits a query string."
      )
    }
  ];

  const phase5TaskLevels = [
    {
      id: "level-1",
      title: "Level 1 — Foundation Tasks",
      summary: "Very small tasks that verify your mental models are solid.",
      tasks: [
        {
          title: "Explain the Internet",
          objective: "Describe the internet and the web without using them as synonyms.",
          concepts: ["internet", "web"],
          difficulty: "Easy",
          hint: "One is infrastructure, one is a service.",
          approach: "Write 3 sentences: what the internet is, what the web is, and how they relate.",
          commonMistake: "Calling a website 'the internet.'",
          solution: bullets(
            "Internet: the global network.",
            "Web: linked resources accessed through browsers over the internet.",
            "Relationship: the web depends on the internet."
          )
        },
        {
          title: "Build a Minimum HTML Page",
          objective: "Create a valid HTML page from memory.",
          concepts: ["HTML boilerplate", "head", "body"],
          difficulty: "Easy",
          approach: "Type the boilerplate, then add one heading and one paragraph.",
          commonMistake: "Putting visible content inside the `head`."
        }
      ]
    },
    {
      id: "level-2",
      title: "Level 2 — Applied Tasks",
      summary: "Apply one idea at a time in isolated code snippets.",
      tasks: [
        {
          title: "Semantic Article Skeleton",
          objective: "Create a semantic page with header, main, article, and footer.",
          concepts: ["semantic HTML"],
          difficulty: "Beginner",
          extension: "Add a nested navigation area."
        },
        {
          title: "Build a Skills List",
          objective: "Use headings, paragraphs, and lists to present a small profile.",
          concepts: ["headings", "paragraphs", "lists"],
          difficulty: "Beginner"
        }
      ]
    },
    {
      id: "level-3",
      title: "Level 3 — Combined Tasks",
      summary: "Combine multiple concepts into cohesive mini-features.",
      tasks: [
        {
          title: "Event Info Page",
          objective: "Create a single page using semantic structure, links, images, and a table.",
          concepts: ["semantic HTML", "links", "images", "tables"],
          difficulty: "Medium",
          hint: "Think hero, details, schedule, footer."
        }
      ]
    },
    {
      id: "level-4",
      title: "Level 4 — Debugging & Repair Tasks",
      summary: "Broken examples you should repair deliberately.",
      tasks: [
        {
          title: "Find the Bug: Broken Label",
          objective: "Fix a form where the label does not focus the input.",
          concepts: ["labels", "id", "for"],
          difficulty: "Medium",
          solution: code(
            "html",
            `<label for="email">Email</label>
<input id="email" name="email" type="email">`,
            "The `for` and `id` values must match."
          )
        },
        {
          title: "Find the Bug: Missing CSS",
          objective: "Identify why a stylesheet does not load.",
          concepts: ["paths", "request/response", "DevTools"],
          difficulty: "Medium",
          approach: "Open the Network tab, inspect the CSS request, and verify the file path."
        }
      ]
    },
    {
      id: "level-5",
      title: "Level 5 — Predict the Output",
      summary: "Practice reasoning before running code.",
      tasks: [
        {
          title: "Predict the DOM Shape",
          objective: "Reason about nesting and browser repair behavior.",
          concepts: ["nesting", "DOM"],
          difficulty: "Medium",
          hint: "What happens if tags cross?",
          solution: paragraphs(
            "Browsers attempt to repair malformed HTML, but the resulting DOM may not match what you intended."
          )
        }
      ]
    },
    {
      id: "level-6",
      title: "Level 6 — Practical Feature Tasks",
      summary: "Build realistic features rather than isolated syntax samples.",
      tasks: [
        {
          title: "Search Box Feature",
          objective: "Create a search form that submits a query string.",
          concepts: ["form", "GET", "name", "input"],
          difficulty: "Medium"
        },
        {
          title: "Registration Block",
          objective: "Build a mini registration area with labels, grouped choices, and validation.",
          concepts: ["forms", "radio buttons", "validation"],
          difficulty: "Medium"
        }
      ]
    },
    {
      id: "level-7",
      title: "Level 7 — Mini Projects",
      summary: "Small projects that feel like real pages.",
      tasks: [
        {
          title: "Personal Bio Page",
          objective: "Create a semantic profile page with links, lists, and images.",
          concepts: ["HTML essentials", "semantics"],
          difficulty: "Medium"
        },
        {
          title: "Race Schedule Page",
          objective: "Create an event page with a schedule table and sign-up form.",
          concepts: ["tables", "forms"],
          difficulty: "Medium"
        }
      ]
    },
    {
      id: "level-8",
      title: "Level 8 — Explain It Back",
      summary: "If you can teach it clearly, you probably understand it.",
      tasks: [
        {
          title: "Teach Semantic HTML to a 10-year-old",
          objective: "Explain semantics without using the words 'semantic', 'landmark', or 'accessibility'.",
          concepts: ["semantic HTML"],
          difficulty: "Hard",
          solution: paragraphs(
            "A good answer would compare the page to a building with clearly named rooms instead of unlabeled boxes."
          )
        }
      ]
    },
    {
      id: "level-9",
      title: "Level 9 — Mastery Challenge",
      summary: "One larger task that proves you can combine the whole module.",
      tasks: [
        {
          title: "Community Run Event Site",
          objective: "Build a full static event site using semantic sections, lists, images, a schedule table, and a registration form.",
          concepts: ["all module concepts"],
          difficulty: "Hard",
          approach: "This challenge is the direct precursor to the companion project implemented in this deliverable."
        }
      ]
    }
  ];

  const project = {
    ideas: [
      {
        title: "Personal Portfolio Launchpad",
        whyItFits: "It uses headings, lists, links, images, and semantic structure, but it uses forms and tables less naturally.",
        mapping: table(
          ["Concept", "Use in project"],
          [
            ["Semantic HTML", "Header, main, section, footer structure"],
            ["Links", "Project and contact links"],
            ["Images", "Profile and work previews"]
          ]
        )
      },
      {
        title: "Marathon Weekend Event Site",
        whyItFits: "This is the best mastery project because it naturally uses event content, schedule tables, route details, FAQ lists, and a registration form.",
        mapping: table(
          ["Concept", "Use in project"],
          [
            ["Semantic HTML", "Event page landmarks and content sections"],
            ["Tables", "Schedule or pricing matrix"],
            ["Forms", "Runner registration form"],
            ["Links", "CTA buttons and navigation"],
            ["Lists", "Preparation checklist and FAQ items"]
          ]
        )
      },
      {
        title: "Community Workshop Signup Site",
        whyItFits: "Strong form practice and good semantic structure, but not as visually rich as the marathon site."
      }
    ],
    selected: {
      title: "Marathon Weekend Event Site",
      summary: "A polished, accessible event microsite for a fictional community race weekend. It turns the form and table lessons into something portfolio-worthy.",
      details: {
        paragraphs: [
          "Target users: runners, volunteers, sponsors, and spectators.",
          "MVP: hero, overview, event stats, schedule table, route highlights, FAQ, registration form, footer.",
          "Stretch goals: sponsor wall, training timeline, route comparison, volunteer signup variant."
        ],
        bullets: [
          "Uses semantic landmarks for the whole page.",
          "Uses lists for training and preparation content.",
          "Uses a structured table for race weekend schedule.",
          "Uses a native validated form for registration."
        ]
      }
    },
    designSystem: {
      bullets: [
        "Primary: #f76745",
        "Secondary: #ffd166",
        "Accent: #36cfc9",
        "Background: #0d1117",
        "Surface: #131a22",
        "Text: #f8f4ed",
        "Headings: Fraunces",
        "Body: Inter",
        "Code: JetBrains Mono",
        "Spacing scale: 4, 8, 12, 16, 24, 32, 48, 72",
        "Radius scale: 12px, 18px, 28px",
        "Breakpoints: 480px, 768px, 1100px"
      ]
    },
    wireframe: `HEADER / NAV
┌───────────────────────────────────────────────┐
│ Logo      Schedule  Route  FAQ  Register     │
└───────────────────────────────────────────────┘

HERO
┌───────────────────────────────────────────────┐
│ Big event name + short copy + CTA            │
│ Stats strip                                   │
└───────────────────────────────────────────────┘

MAIN
├── Overview / Why run
├── Weekend schedule table
├── Route highlights cards
├── Preparation checklist
├── FAQ accordion
└── Registration form

FOOTER
└── Contact / social / event note`,
    sections: [
      {
        title: "Project Planning and Architecture",
        content: bullets(
          "One page is enough because this module is about HTML structure, not app routing yet.",
          "Page sections will each have one job: attract, inform, clarify, convert.",
          "The registration form sits low on the page so the earlier content earns the signup."
        )
      },
      {
        title: "Implementation Steps",
        content: steps(
          "Create semantic page landmarks and main section skeleton.",
          "Add content hierarchy: hero, overview, schedule, FAQ, registration.",
          "Add table markup and accessible form markup.",
          "Apply visual system with responsive CSS.",
          "Test paths, labels, keyboard flow, and validation."
        )
      },
      {
        title: "Resume and Interview Framing",
        content: bullets(
          "Describe it as an accessible event microsite built with semantic HTML and responsive CSS.",
          "Mention that you used real information architecture, a schedule table, and a validated registration form.",
          "In interviews, emphasize markup quality, form usability, and how your browser/server mental model supports later full-stack work."
        )
      }
    ]
  };

  const phase7Files = [
    {
      title: "Mastery Hub Entry Point",
      path: "module-01-05-mastery/index.html",
      concepts: ["semantic shell", "static delivery", "script orchestration"],
      role: "Defines the app shell, sidebar, mobile bar, and script loading order for the content-driven hub."
    },
    {
      title: "Curriculum Data Schema",
      path: "module-01-05-mastery/assets/js/content/module-01-05.js",
      concepts: ["content architecture", "stable topic schema", "phase planning"],
      role: "Holds all authored content, the topic schema, project plan, cheat sheets, and assessment data."
    },
    {
      title: "Renderer and App Logic",
      path: "module-01-05-mastery/assets/js/render.js and assets/js/app.js",
      concepts: ["DOM rendering", "localStorage", "copy buttons", "accordion behavior"],
      role: "Turns structured data into UI and handles progress, navigation, completion, and question reveal behavior."
    },
    {
      title: "Companion Marathon Project",
      path: "module-01-05-mastery/projects/marathon-mastery-site/",
      concepts: ["semantic HTML", "responsive CSS", "forms", "tables"],
      role: "A finished static site that applies the module concepts in a polished, portfolio-worthy context."
    }
  ];

  const phase8CheatSheets = [
    {
      title: "Fundamentals Cheat Sheet",
      content: bullets(
        "Internet = infrastructure. Web = one service on the infrastructure.",
        "Client asks. Server answers.",
        "HTML = structure. CSS = styling. JavaScript = behavior."
      )
    },
    {
      title: "HTML Syntax Cheat Sheet",
      content: code(
        "html",
        `<tag attribute="value">content</tag>
<img src="path" alt="description">
<a href="./page.html">Link</a>
<form action="/search" method="get"></form>`
      )
    },
    {
      title: "Concept Connections Map",
      content: visual(
        "How the major ideas link up:",
        `[Request/Response] -> [HTML file arrives] -> [Browser builds DOM]
      -> [Semantic structure] -> [Accessible content]
      -> [Forms and tables] -> [Real website features]`
      )
    },
    {
      title: "Common Mistakes Cheat Sheet",
      content: bullets(
        "Using headings for size instead of structure.",
        "Forgetting `name` on form controls.",
        "Using `div` where semantic elements fit better.",
        "Using tables for layout.",
        "Breaking paths for CSS, links, or images."
      )
    },
    {
      title: "Debugging Cheat Sheet",
      content: bullets(
        "Open DevTools Elements to inspect structure.",
        "Open DevTools Network to inspect failed requests.",
        "Check paths, IDs, names, labels, and closing tags first.",
        "Reduce the problem to the smallest broken example."
      )
    },
    {
      title: "Developer Thinking Cheat Sheet",
      content: bullets(
        "Ask what layer is responsible: content, style, behavior, or network.",
        "Ask what the browser actually received.",
        "Ask whether the markup communicates meaning, not just appearance."
      )
    },
    {
      title: "Real-World Usage Summary",
      content: bullets(
        "Semantic HTML supports accessibility and SEO.",
        "Forms power signup, checkout, search, onboarding, and feedback.",
        "Tables power schedules, reporting, and structured comparisons."
      )
    }
  ];

  const phase9Assessment = {
    sections: [
      {
        title: "Conceptual Questions",
        items: [
          { prompt: "1. Explain the difference between the internet and the web.", answer: "The internet is the global network. The web is one service that uses that network." },
          { prompt: "2. What problem does the request/response cycle solve?", answer: "It provides a predictable way for clients to ask servers for resources or actions and receive results." },
          { prompt: "3. Why is semantic HTML valuable?", answer: "It improves meaning, accessibility, maintainability, and machine understanding." },
          { prompt: "4. What is the difference between `id` and `name` in forms?", answer: "`id` identifies the control locally and connects labels or JS; `name` defines the key sent in submission data." },
          { prompt: "5. Why should headings follow a logical structure?", answer: "They communicate hierarchy to users, assistive tech, and future developers." },
          { prompt: "6. Why is HTML validation not enough for security?", answer: "Users can bypass browser validation, so the server must validate too." },
          { prompt: "7. When is a table appropriate?", answer: "When content is genuinely tabular data in rows and columns." },
          { prompt: "8. What does the browser build from HTML?", answer: "The DOM tree." },
          { prompt: "9. Why are labels important?", answer: "They connect text instructions to controls and improve accessibility and usability." },
          { prompt: "10. What is a relative path?", answer: "A file path resolved from the current file's location." },
          { prompt: "11. What does `alt` text do?", answer: "It describes the image when the image cannot be seen or loaded." },
          { prompt: "12. Why can one page load create many requests?", answer: "Because the browser requests linked assets like CSS, images, and scripts separately." },
          { prompt: "13. What is the job of CSS compared to HTML?", answer: "CSS controls appearance while HTML controls structure." },
          { prompt: "14. Why should you use DevTools?", answer: "To inspect the actual DOM, network requests, and rendered behavior rather than guessing." },
          { prompt: "15. What does `thead` represent?", answer: "The header section of a table." },
          { prompt: "16. What is the risk of `div`-only markup?", answer: "It creates vague, less meaningful structure." },
          { prompt: "17. What does HTTPS add to HTTP?", answer: "Encryption and stronger connection security." },
          { prompt: "18. Why is MDN a strong resource?", answer: "It provides trustworthy reference material for web platform features." },
          { prompt: "19. Why is accessibility part of HTML, not just design?", answer: "Because markup structure and labels directly affect usability for assistive technologies." },
          { prompt: "20. What makes a course effective for long-term growth?", answer: "It builds fundamentals and learning independence rather than only step copying." }
        ]
      },
      {
        title: "Practical Coding Questions",
        items: [
          { prompt: "1. Write boilerplate for a page titled 'Race Day'.", answer: "A complete answer includes DOCTYPE, html, head, title, and body." },
          { prompt: "2. Write a link to `about.html` using relative linking.", answer: "`<a href=\"./about.html\">About</a>`" },
          { prompt: "3. Write an image with useful alt text.", answer: "Use `<img src=\"...\" alt=\"...\">` with a specific description." },
          { prompt: "4. Write a two-item unordered list.", answer: "`<ul><li>One</li><li>Two</li></ul>`" },
          { prompt: "5. Write a text input and label pair.", answer: "Use matching `for` and `id`." },
          { prompt: "6. Write a radio button group for 5K vs 10K.", answer: "Both radios should share the same `name`." },
          { prompt: "7. Write a minimal schedule table with one header row and one data row.", answer: "Use `table`, `tr`, `th`, and `td`." },
          { prompt: "8. Add `required` validation to an email field.", answer: "`<input type=\"email\" required>`" },
          { prompt: "9. Write a `textarea` for notes.", answer: "`<textarea name=\"notes\"></textarea>`" },
          { prompt: "10. Write a search form that sends `q` to Google.", answer: "Use `action=\"https://www.google.com/search\"` and input `name=\"q\"`." }
        ]
      },
      {
        title: "Debugging Challenges",
        items: [
          { prompt: "1. The stylesheet is not loading. What do you inspect first?", answer: "Check the path in the `href`, then verify the request in Network tab." },
          { prompt: "2. Clicking the label does not focus the field. What likely broke?", answer: "The `for` / `id` connection." },
          { prompt: "3. An image icon is broken. Name two likely causes.", answer: "Bad `src` path or missing file." },
          { prompt: "4. A form submits but one field is missing server-side. What is the first HTML thing to inspect?", answer: "Whether that field has a `name` attribute." },
          { prompt: "5. The page structure in Inspector is different from the source you wrote. Why might that happen?", answer: "The browser repaired malformed HTML while building the DOM." }
        ]
      },
      {
        title: "Architecture and Design Questions",
        items: [
          { prompt: "1. How would you structure an event page semantically?", answer: "Use header/nav, main, sections for overview/schedule/FAQ, and footer." },
          { prompt: "2. Where would a schedule belong: list or table? Why?", answer: "Usually a table if it is row/column data." },
          { prompt: "3. What is the client/server boundary in a registration feature?", answer: "Client collects and sends data; server validates, stores, and responds." },
          { prompt: "4. Why might a one-page site be enough for this module's project?", answer: "The module focuses on foundational HTML structure more than routing or app architecture." },
          { prompt: "5. What makes a form feel trustworthy to users?", answer: "Clear labels, logical grouping, validation feedback, and accessible flow." }
        ]
      },
      {
        title: "Explain the Difference Questions",
        items: [
          { prompt: "1. internet vs web", answer: "Infrastructure vs service." },
          { prompt: "2. tag vs element", answer: "Markup label vs whole unit." },
          { prompt: "3. id vs name", answer: "Local identity vs submission key." },
          { prompt: "4. block vs inline", answer: "New-line layout behavior vs in-line text flow." },
          { prompt: "5. div vs section", answer: "Generic container vs semantic grouped content." }
        ]
      },
      {
        title: "Scenario-Based Questions",
        items: [
          { prompt: "1. A signup form is accessible visually but unusable with a screen reader. What HTML decisions might be missing?", answer: "Labels, landmarks, logical headings, or proper semantic structure." },
          { prompt: "2. A comparison chart is built with dozens of paragraphs. What would improve it?", answer: "A proper table if the content is tabular." },
          { prompt: "3. A page looks unstyled only on mobile. What might you inspect in the head?", answer: "The viewport meta tag." },
          { prompt: "4. A search box should create shareable URLs. Which submission style fits better?", answer: "GET with query parameters." },
          { prompt: "5. A beginner says, 'I used semantic HTML because it looked better.' What correction would you give?", answer: "Semantic HTML is primarily about meaning and structure, not default beauty." }
        ]
      },
      {
        title: "Optimization and Performance Prompts",
        items: [
          { prompt: "1. Why should image paths and file naming be managed carefully in a static site?", answer: "Broken assets hurt usability and cause failed requests." },
          { prompt: "2. Why is unnecessary nesting worth reducing?", answer: "Cleaner structure improves readability and maintainability." },
          { prompt: "3. How does semantic structure indirectly help performance and quality work?", answer: "It reduces confusion, improves maintainability, and makes later styling and scripting easier." }
        ]
      },
      {
        title: "Final Project Challenge",
        items: [
          {
            prompt: "Build a polished event microsite with semantic landmarks, links, schedule table, FAQ list, and a validated registration form. Be ready to explain every structural decision.",
            answer: "A master-level answer should demonstrate correct semantics, accessible forms, clean hierarchy, responsive layout, and the ability to justify the markup choices."
          }
        ]
      }
    ]
  };

  const phase10Blocks = [
    {
      title: "Professional-Level Insights",
      content: bullets(
        "Performance starts with clean structure and sensible assets, not only with advanced frameworks.",
        "Accessibility is easiest when baked into the markup from the beginning.",
        "SEO benefits from proper headings, landmarks, descriptive links, and meaningful alt text.",
        "Testing static pages still matters: click links, tab through forms, inspect requests, and verify validation behavior."
      )
    },
    {
      title: "What the Original Videos Do Not Explain Enough",
      content: bullets(
        "The request/response cycle becomes far more useful once you add DNS, status codes, and browser lifecycle context.",
        "Form submission becomes much clearer once you explicitly understand `name`, `value`, GET, and URL query strings.",
        "Semantic HTML becomes much more compelling once you see its relationship to accessibility and maintainability.",
        "DevTools is not just a curiosity. It should be part of your everyday debugging loop."
      )
    },
    {
      title: "Recommended Next Steps After Module 01-05",
      content: steps(
        "Move into CSS layout and visual styling so your pages stop being raw structure only.",
        "Build two or three tiny static websites to make the HTML patterns automatic.",
        "Learn how JavaScript reads and changes the DOM so structure and behavior finally connect.",
        "Later, revisit forms again once you learn servers so submission data becomes fully end-to-end."
      )
    }
  ];

  window.WDB015_CONTENT = {
    meta: {
      title: "Web Developer Bootcamp 01-05 Mastery System",
      sourceTranscript: "Bundled transcript: 1. MD(1-5).md",
      sectionsCovered: ["01", "02", "03", "04", "05"]
    },
    syllabus: phase0Blocks,
    dependencyMap: phase0Blocks[2].content.visual,
    glossary: [
      { term: "internet", definition: "Global network of networks." },
      { term: "web", definition: "Linked resources accessed in browsers over the internet." },
      { term: "DOM", definition: "The browser's in-memory document tree." },
      { term: "semantic HTML", definition: "Markup that communicates meaning and role." },
      { term: "form data", definition: "User input packaged into a request." }
    ],
    phases: [
      {
        id: "phase-0",
        navTitle: "Analysis",
        navDescription: "Map the transcript, gaps, and teaching order.",
        badge: "Phase 0 · Analysis",
        title: "Transcript Analysis and Curriculum Extraction",
        summary: "A complete map of what this transcript bundle contains, what it assumes, and how we should teach it better than the source course.",
        meta: ["Bundle: 01-05", "Difficulty: Beginner", "Mode: Analysis"],
        blocks: phase0Blocks,
        footer: [{ label: "Jump to deep teaching", href: "#phase-1", accent: true }]
      },
      {
        id: "phase-1",
        navTitle: "Deep Teaching",
        navDescription: "Learn every topic in expanded detail.",
        badge: "Phase 1 · Deep Teaching",
        title: "Deep Teaching Mode",
        summary: "Every required topic cluster from modules 01-05, expanded with why, mental models, syntax, examples, mistakes, debugging, and real-world usage.",
        meta: ["42 topic clusters", "Template complete", "Code examples included"],
        kind: "topicModules",
        modules: phase1Modules
      },
      {
        id: "phase-2",
        navTitle: "Interactive Learning",
        navDescription: "Use questions, drills, and recall prompts.",
        badge: "Phase 2 · Interactive Learning",
        title: "Interactive Learning Mode",
        summary: "After each module, check understanding with concept questions, practice prompts, reflection, recall, and mastery criteria.",
        meta: ["5 module checkpoints", "Prompt-driven", "Self-test friendly"],
        kind: "practiceModules",
        modules: phase2Modules
      },
      {
        id: "phase-3",
        navTitle: "Fundamentals",
        navDescription: "Backfill the basics the videos assume.",
        badge: "Phase 3 · Foundations",
        title: "Absolute Fundamentals Reinforcement",
        summary: "Backfilled basics the transcript assumes but beginners still need in order to really understand the rest of the course.",
        meta: ["Missing foundations", "Network to forms", "Gap repair"],
        blocks: phase3Blocks
      },
      {
        id: "phase-4",
        navTitle: "Real-World",
        navDescription: "Connect concepts to real developer work.",
        badge: "Phase 4 · Real-World Application",
        title: "Real-World Practical Application",
        summary: "See how these concepts are used in professional work and how to think like a developer while applying them.",
        meta: ["Professional context", "Patterns", "Bug drills"],
        blocks: phase4Blocks
      },
      {
        id: "phase-5",
        navTitle: "Mastery Tasks",
        navDescription: "Practice from drills to capstone challenges.",
        badge: "Phase 5 · Mastery Tasks",
        title: "Mastery Task System",
        summary: "A full progression from tiny drills to a capstone static site challenge.",
        meta: ["9 task levels", "Debugging included", "Reference solutions"],
        taskLevels: phase5TaskLevels
      },
      {
        id: "phase-6",
        navTitle: "Project Design",
        navDescription: "Plan the best project and feature map.",
        badge: "Phase 6 · Project Architect",
        title: "Modern Website Project Planning",
        summary: "Choose the right project for the module, plan it like a real build, and map every concept to a visible feature.",
        meta: ["3 project ideas", "Best-fit recommendation", "Design system"],
        project
      },
      {
        id: "phase-7",
        navTitle: "Project Build",
        navDescription: "Review the finished build and testing flow.",
        badge: "Phase 7 · Build Execution",
        title: "Companion Project Build Walkthrough",
        summary: "The deliverable includes a finished companion project that applies the module concepts in a polished static site.",
        meta: ["Implemented", "Responsive", "Accessible"],
        blocks: [
          {
            title: "Build Summary",
            content: bullets(
              "Created a complete companion project at `projects/marathon-mastery-site/`.",
              "Used semantic landmarks, a schedule table, FAQ list, content hierarchy, and a native validated registration form.",
              "Kept the project HTML/CSS-first so it aligns with the course stage."
            )
          },
          {
            title: "How to Test the Companion Project",
            content: steps(
              "Open the project page in a browser.",
              "Resize to mobile and desktop widths.",
              "Tab through the navigation and form controls.",
              "Submit the form with missing required fields to verify native validation.",
              "Inspect the table and landmarks in DevTools."
            )
          }
        ],
        files: phase7Files,
        footer: [{ label: "Open project", href: "./projects/marathon-mastery-site/index.html", accent: true }]
      },
      {
        id: "phase-8",
        navTitle: "Cheat Sheets",
        navDescription: "Revisit recap notes, syntax, and debugging.",
        badge: "Phase 8 · Ultra Recap",
        title: "Ultra-Recap and Cheat Sheets",
        summary: "Dense review material for revisiting the module fast without losing the bigger picture.",
        meta: ["Recap", "Syntax reference", "Debugging notes"],
        cheatSheets: phase8CheatSheets
      },
      {
        id: "phase-9",
        navTitle: "Assessment",
        navDescription: "Test concepts, coding, and scenarios.",
        badge: "Phase 9 · Mastery Assessment",
        title: "Final Mastery Assessment",
        summary: "Test understanding across concepts, coding, debugging, architecture, scenarios, and the final project challenge.",
        meta: ["20+ conceptual", "10 coding", "Debug + architecture"],
        assessment: phase9Assessment
      },
      {
        id: "phase-10",
        navTitle: "Expert Insights",
        navDescription: "Use pro tips and choose what to learn next.",
        badge: "Phase 10 · Expert Insights",
        title: "Expert Insights and Next Steps",
        summary: "Professional notes on performance, accessibility, quality, and where this module should lead you next.",
        meta: ["Professional guidance", "Hidden curriculum", "Next moves"],
        blocks: phase10Blocks,
        footer: [
          { label: "Revisit Phase 1", href: "#phase-1" },
          { label: "Open companion project", href: "./projects/marathon-mastery-site/index.html", accent: true }
        ]
      }
    ],
    project,
    assessment: phase9Assessment,
    cheatSheets: phase8CheatSheets
  };
})();
