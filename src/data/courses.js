// RIS NextGen - Official Courses, Hiring Partners & Platform Dataset
// Pure ES module (shared safely between React client, Vite prerender, Express server, and Vercel API routes).

import { DISCOUNT_PERCENT, getDiscountedPrice } from './pricingConfig.js';

export const COURSE_CATEGORIES = [
  'All',
  'Systems & OS',
  'Programming',
  'Database',
  'Cybersecurity',
  'AI & Data',
  'Cloud & DevOps',
  'Business',
  'Design',
];

const RAW_COURSES = [
  {
    id: 'cyber-defense-01',
    slug: 'cybersecurity-ethical-hacking-cloud-defense',
    title: 'Cybersecurity, Ethical Hacking & Cloud Defense Fellowship',
    category: 'Cybersecurity',
    description:
      'Master threat modeling, penetration testing, SIEM operations, zero-trust architectures, and incident response simulations with hands-on lab environments.',
    duration: '18 Weeks',
    mode: '100% Online Live (6:00 PM IST)',
    originalPrice: 55999,
    enrolledCount: '120+ Enrolled',
    badge: 'Flagship Program',
    isFeatured: true,
    isUpcoming: true,
    launchDate: 'Admissions Open',
    registrationStatus: 'Registration Open',
    level: 'Intermediate',
    nextBatch: 'Live Sessions at 6:00 PM IST',
    scheduleType: 'Weekday Evening & Weekend Labs',
    toolsCovered: ['Network Security', 'Kali Linux', 'Wireshark', 'Metasploit', 'Cloud Security', 'SIEM'],
    curriculum: [
      {
        levelTag: 'Core',
        title: 'Module 1: Security Foundations, Networking & Threat Modeling',
        topics: [
          'TCP/IP internals, OSI security boundaries, and packet inspection',
          'STRIDE & DREAD threat modeling for modern web and cloud apps',
          'Linux hardening, identity hygiene, and zero-trust basics',
        ],
      },
      {
        levelTag: 'Intermediate',
        title: 'Module 2: Ethical Hacking & Penetration Testing Labs',
        topics: [
          'Reconnaissance, OSINT, and vulnerability scanning in Kali Linux',
          'OWASP Top 10 exploitation & remediation workshops',
          'Metasploit, Burp Suite, and Wireshark PCAP forensics',
        ],
      },
      {
        levelTag: 'Advanced',
        title: 'Module 3: Cloud Defense, SIEM Operations & Incident Response',
        topics: [
          'SIEM log correlation, detection rules, and SOC triage playbooks',
          'IAM least-privilege defense across AWS & containerized workloads',
          'Live red-team vs blue-team capstone simulation',
        ],
      },
    ],
    demoPreview: {
      lessonTitle: 'Live Lab Preview: Network Packet Inspection & Threat Triage',
      lessonDuration: '18 Mins Demo',
      lessonSummary:
        'See how mentors dissect suspicious TCP traffic using Wireshark and write a live SIEM detection rule step by step.',
      highlights: [
        'Inspect a captured malicious HTTP/TCP handshake live',
        'Identify lateral movement indicators in security logs',
        'Q&A walkthrough of SOC & Cloud Security career paths',
      ],
      codeSample: `tshark -r incident_capture.pcap -Y "tcp.flags.syn==1 && tcp.flags.ack==0" -T fields -e ip.src -e tcp.dstport`,
    },
    image:
      'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'ai-ml-02',
    slug: 'artificial-intelligence-machine-learning',
    title: 'Artificial Intelligence & Machine Learning (AI/ML) Master Fellowship',
    category: 'AI & Data',
    description:
      'Build autonomous multi-agent pipelines, RAG architectures, neural networks, fine-tune foundation models, and deploy production AI microservices.',
    duration: '16 Weeks',
    mode: '100% Online Live (6:00 PM IST)',
    originalPrice: 69999,
    enrolledCount: '140+ Enrolled',
    badge: 'Master Fellowship',
    isFeatured: true,
    isUpcoming: true,
    launchDate: 'Admissions Open',
    registrationStatus: 'Registration Open',
    level: 'Intermediate',
    nextBatch: 'Live Sessions at 6:00 PM IST',
    scheduleType: 'Weekday Evening & Weekend Labs',
    toolsCovered: ['Python', 'PyTorch', 'LangChain', 'Vector DBs', 'RAG Systems', 'MLOps'],
    curriculum: [
      {
        levelTag: 'Core',
        title: 'Module 1: Python for ML, Linear Algebra & Supervised Models',
        topics: [
          'Vectorized NumPy pipelines, feature engineering, and model evaluation',
          'Gradient descent, regularization, and ensemble methods',
          'Deep learning foundations and PyTorch autograd',
        ],
      },
      {
        levelTag: 'Intermediate',
        title: 'Module 2: Transformers, Embeddings & Production RAG Systems',
        topics: [
          'Self-attention mechanics and modern LLM architectures',
          'Hybrid retrieval, chunking strategies, and Vector Databases',
          'Evaluation harnesses and hallucination mitigation',
        ],
      },
      {
        levelTag: 'Advanced',
        title: 'Module 3: Agentic Workflows, Fine-Tuning & MLOps Deployment',
        topics: [
          'Tool-calling autonomous agents and stateful orchestration',
          'LoRA/QLoRA fine-tuning and inference latency optimization',
          'Dockerized FastAPI AI microservices capstone',
        ],
      },
    ],
    demoPreview: {
      lessonTitle: 'Demo Lesson: Building a Grounded RAG Pipeline from Scratch',
      lessonDuration: '22 Mins Demo',
      lessonSummary:
        'Watch a live architecture walkthrough converting enterprise PDFs into chunked vector embeddings with citation-backed answers.',
      highlights: [
        'Chunking & semantic similarity trade-offs explained visually',
        'Live Python + Vector Store query demo',
        'How non-ML developers transition into Applied AI roles',
      ],
      codeSample: `docs = splitter.split_documents(raw_pdf)\nvectorstore = FAISS.from_documents(docs, embeddings)\nretriever = vectorstore.as_retriever(search_kwargs={"k": 4})`,
    },
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'java-core-adv-13',
    slug: 'java-core-to-advanced',
    title: 'Java – Core to Advanced',
    category: 'Programming',
    description:
      'Build enterprise-grade backend systems starting from Core Java OOP, Collections, and Multithreading to Spring Boot, Hibernate/JPA, and REST microservices.',
    duration: '16 Weeks',
    mode: '100% Online Live (6:00 PM IST)',
    originalPrice: 34999,
    enrolledCount: '110+ Enrolled',
    badge: 'Core → Advanced',
    isFeatured: true,
    isUpcoming: false,
    launchDate: 'Ongoing Admissions',
    registrationStatus: 'Registration Open',
    level: 'Beginner to Advanced',
    nextBatch: 'Live Sessions at 6:00 PM IST',
    scheduleType: 'Weekday Evening & Weekend Labs',
    toolsCovered: ['Java 21', 'Spring Boot', 'Hibernate / JPA', 'Maven', 'JUnit 5', 'MySQL', 'Git', 'Postman'],
    curriculum: [
      {
        levelTag: 'Core',
        title: 'Module 1: Core Java Fundamentals, JVM & Object-Oriented Design',
        topics: [
          'JVM memory model (Stack, Heap, GC), data types, and control flow',
          'Encapsulation, inheritance, polymorphism, interfaces, and SOLID principles',
          'Exception handling, File I/O, and clean package organization',
        ],
      },
      {
        levelTag: 'Core → Intermediate',
        title: 'Module 2: Collections Framework, Generics, Lambdas & Streams',
        topics: [
          'HashMap, TreeMap, ArrayList, LinkedList internal mechanics & complexity',
          'Functional interfaces, Lambda expressions, and Stream API pipelines',
          'Multithreading, ExecutorService, synchronization, and CompletableFuture',
        ],
      },
      {
        levelTag: 'Intermediate → Advanced',
        title: 'Module 3: JDBC, Maven, JUnit 5 & Spring Boot REST Services',
        topics: [
          'Relational persistence with JDBC and Spring Data JPA / Hibernate',
          'Dependency Injection, Spring MVC controllers, DTOs, and validation',
          'Unit & integration testing with JUnit 5 and Mockito',
        ],
      },
      {
        levelTag: 'Advanced',
        title: 'Module 4: Microservices Security, Caching & Production Capstone',
        topics: [
          'Spring Security with JWT authentication & role-based access',
          'Global exception handling, Swagger/OpenAPI docs, and MySQL tuning',
          'End-to-end backend capstone deployed to cloud containers',
        ],
      },
    ],
    demoPreview: {
      lessonTitle: 'Demo Lesson: From Core Java Objects to a Live Spring Boot API',
      lessonDuration: '20 Mins Demo',
      lessonSummary:
        'Start from zero boilerplate and see how Core Java classes evolve into a layered Spring Boot REST controller connected to MySQL.',
      highlights: [
        'Understand JVM execution and object references clearly',
        'Live Stream API refactoring of imperative loops',
        'REST endpoint test live inside Postman',
      ],
      codeSample: `@GetMapping("/api/courses/{id}")\npublic ResponseEntity<CourseDto> getCourse(@PathVariable Long id) {\n  return ResponseEntity.ok(courseService.findById(id));\n}`,
    },
    image:
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'linux-admin-12',
    slug: 'linux-fundamentals-to-administration',
    title: 'Linux (Fundamentals to Administration)',
    category: 'Systems & OS',
    description:
      'Go from Linux command-line fundamentals to production server administration: systemd services, permissions, LVM storage, networking, and security hardening.',
    duration: '12 Weeks',
    mode: '100% Online Live (6:00 PM IST)',
    originalPrice: 26999,
    enrolledCount: '95+ Enrolled',
    badge: 'Core → Advanced',
    isFeatured: true,
    isUpcoming: false,
    launchDate: 'Ongoing Admissions',
    registrationStatus: 'Registration Open',
    level: 'Beginner to Advanced',
    nextBatch: 'Live Sessions at 6:00 PM IST',
    scheduleType: 'Weekday Evening & Weekend Labs',
    toolsCovered: ['Ubuntu / RHEL', 'Bash Shell', 'systemd', 'LVM', 'SSH & OpenSSL', 'ufw / iptables', 'journalctl'],
    curriculum: [
      {
        levelTag: 'Core',
        title: 'Module 1: Linux Fundamentals, Filesystem & CLI Mastery',
        topics: [
          'Linux kernel vs distributions (Ubuntu, RHEL), FHS directory layout',
          'Navigation, pipes, redirection, grep/sed/awk text processing',
          'Users, groups, sudoers, chmod/chown, and ACL permissions',
        ],
      },
      {
        levelTag: 'Intermediate',
        title: 'Module 2: Process Management, systemd & Package Ecosystems',
        topics: [
          'Process signals, top/htop, nice/renice, and cron/systemd timers',
          'Writing custom systemd service units and reading journalctl logs',
          'APT / DNF repositories, Snap/Flatpak, and dependency troubleshooting',
        ],
      },
      {
        levelTag: 'Intermediate → Advanced',
        title: 'Module 3: Storage, LVM, Networking & SSH Hardening',
        topics: [
          'Disk partitioning, mkfs, fstab mounts, and Logical Volume Manager (LVM)',
          'IP routing, ss/netstat, DNS troubleshooting, and nmcli/Netplan',
          'SSH key-based auth, fail2ban, and ufw/nftables firewall rules',
        ],
      },
      {
        levelTag: 'Advanced',
        title: 'Module 4: Bash Automation, SELinux & Production Troubleshooting',
        topics: [
          'Production Bash scripting with functions, traps, and log rotation',
          'SELinux/AppArmor contexts and kernel sysctl tuning',
          'Simulated server outage & boot recovery capstone lab',
        ],
      },
    ],
    demoPreview: {
      lessonTitle: 'Demo Lesson: Diagnosing a Failing Linux Service with systemd & journalctl',
      lessonDuration: '16 Mins Demo',
      lessonSummary:
        'Follow a real Linux admin workflow to inspect ports, check permissions, trace logs, and restore a crashed production daemon.',
      highlights: [
        'Essential CLI commands every sysadmin & DevOps engineer uses daily',
        'Permission bitmask & ownership troubleshooting made intuitive',
        'Live systemd unit inspection and automated health check script',
      ],
      codeSample: `sudo systemctl status nginx --no-pager\nsudo journalctl -u nginx -n 50 --since "15 min ago"\nss -tulnp | grep :443`,
    },
    image:
      'https://images.unsplash.com/photo-1629654297299-c8506221ca97?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'mysql-db-15',
    slug: 'mysql-database',
    title: 'MySQL Database',
    category: 'Database',
    description:
      'Learn relational database design, complex SQL querying, stored procedures, indexing, InnoDB performance tuning, and production backup/replication in MySQL.',
    duration: '10 Weeks',
    mode: '100% Online Live (6:00 PM IST)',
    originalPrice: 22999,
    enrolledCount: '90+ Enrolled',
    badge: 'Core → Advanced',
    isFeatured: true,
    isUpcoming: false,
    launchDate: 'Ongoing Admissions',
    registrationStatus: 'Registration Open',
    level: 'Beginner to Advanced',
    nextBatch: 'Live Sessions at 6:00 PM IST',
    scheduleType: 'Weekday Evening & Weekend Labs',
    toolsCovered: ['MySQL 8.0', 'MySQL Workbench', 'InnoDB', 'EXPLAIN ANALYZE', 'mysqldump', 'SQL CLI'],
    curriculum: [
      {
        levelTag: 'Core',
        title: 'Module 1: Relational Modeling, DDL/DML & Core Queries',
        topics: [
          'ER diagrams, data types, Primary/Foreign keys, and constraints',
          'SELECT, WHERE, ORDER BY, LIMIT, INSERT, UPDATE, and DELETE',
          'Normalization (1NF, 2NF, 3NF) for clean enterprise schemas',
        ],
      },
      {
        levelTag: 'Intermediate',
        title: 'Module 2: Joins, Aggregations, Subqueries & Window Functions',
        topics: [
          'INNER, LEFT, RIGHT, and SELF JOINs across normalized tables',
          'GROUP BY, HAVING, CTEs (WITH), and analytical Window Functions',
          'Views, derived tables, and reporting queries on real datasets',
        ],
      },
      {
        levelTag: 'Intermediate → Advanced',
        title: 'Module 3: Stored Procedures, Triggers & ACID Transactions',
        topics: [
          'Writing reusable Stored Procedures, Functions, and Events',
          'Row-level Triggers for audit trails and business validation',
          'Transaction isolation levels, row locking, and deadlock prevention',
        ],
      },
      {
        levelTag: 'Advanced',
        title: 'Module 4: InnoDB Indexing, EXPLAIN Tuning & High Availability',
        topics: [
          'Clustered vs secondary B-Tree indexes and composite index design',
          'Reading EXPLAIN / EXPLAIN ANALYZE plans to eliminate slow queries',
          'mysqldump, binary log point-in-time recovery, and primary-replica setup',
        ],
      },
    ],
    demoPreview: {
      lessonTitle: 'Demo Lesson: Turning a 4-Second Slow Query into 8ms with MySQL Indexes',
      lessonDuration: '17 Mins Demo',
      lessonSummary:
        'See how MySQL InnoDB executes joins under the hood and watch EXPLAIN ANALYZE transform slow queries into instant lookups.',
      highlights: [
        'Relational table design from plain business requirements',
        'Live EXPLAIN plan comparison before and after indexing',
        'Common SQL interview query patterns solved step by step',
      ],
      codeSample: `EXPLAIN ANALYZE\nSELECT c.title, COUNT(e.id) AS enrollments\nFROM courses c\nLEFT JOIN enrollments e ON e.course_id = c.id\nGROUP BY c.id, c.title;`,
    },
    image:
      'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'windows-admin-11',
    slug: 'windows-administration-troubleshooting',
    title: 'Windows (Administration & Troubleshooting)',
    category: 'Systems & OS',
    description:
      'Master Windows 11 and Windows Server administration, Active Directory, Group Policy, Registry diagnostics, and real-world enterprise system troubleshooting.',
    duration: '10 Weeks',
    mode: '100% Online Live (6:00 PM IST)',
    originalPrice: 24999,
    enrolledCount: '85+ Enrolled',
    badge: 'Core → Advanced',
    isFeatured: true,
    isUpcoming: false,
    launchDate: 'Ongoing Admissions',
    registrationStatus: 'Registration Open',
    level: 'Beginner to Advanced',
    nextBatch: 'Live Sessions at 6:00 PM IST',
    scheduleType: 'Weekday Evening & Weekend Labs',
    toolsCovered: [
      'Windows 11 / Server',
      'Active Directory',
      'Group Policy (GPO)',
      'Sysinternals Suite',
      'Event Viewer',
      'WinDbg',
      'PowerShell',
    ],
    curriculum: [
      {
        levelTag: 'Core',
        title: 'Module 1: Windows OS Architecture, NTFS & Local Administration',
        topics: [
          'Windows boot sequence, kernel/user mode, and NTFS vs ReFS storage',
          'Local Users & Groups, NTFS vs Share permissions, and UAC controls',
          'Windows Registry structure, backup, and safe configuration',
        ],
      },
      {
        levelTag: 'Core → Intermediate',
        title: 'Module 2: Active Directory, DNS, DHCP & Group Policy (GPO)',
        topics: [
          'Active Directory Domain Services (AD DS), OUs, users, and security groups',
          'Enterprise DNS, DHCP scopes, and domain join troubleshooting',
          'Designing, linking, and verifying Group Policy Objects (gpresult / rsop)',
        ],
      },
      {
        levelTag: 'Intermediate → Advanced',
        title: 'Module 3: Windows Networking, BitLocker, Patching & Services',
        topics: [
          'Windows Defender Firewall, SMB shares, and RDP security',
          'BitLocker encryption, WSUS / Windows Update remediation',
          'Disk Management, Storage Spaces, and Volume Shadow Copy recovery',
        ],
      },
      {
        levelTag: 'Advanced',
        title: 'Module 4: Sysinternals, Event Viewer & Crash Troubleshooting Lab',
        topics: [
          'Process Explorer, Process Monitor (ProcMon), and Autoruns diagnostics',
          'Event Viewer correlation for logon, service, and Kerberos failures',
          'BSOD memory dump triage with WinDbg & enterprise ticket simulations',
        ],
      },
    ],
    demoPreview: {
      lessonTitle: 'Demo Lesson: Root-Cause Troubleshooting with Event Viewer & Sysinternals',
      lessonDuration: '18 Mins Demo',
      lessonSummary:
        'Diagnose a simulated enterprise workstation logon failure and sluggish app startup using ProcMon, Event Viewer, and GPO tools.',
      highlights: [
        'Walk through real L1/L2/L3 IT support & sysadmin tickets',
        'Active Directory & Group Policy verification live demo',
        'Clear entry pathway for non-IT & career switchers',
      ],
      codeSample: `gpresult /r /scope:computer\nGet-WinEvent -LogName System -MaxEvents 20 | Where-Object {$_.LevelDisplayName -eq "Error"}`,
    },
    image:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'cpp-core-adv-14',
    slug: 'cpp-core-to-advanced',
    title: 'C++ – Core to Advanced',
    category: 'Programming',
    description:
      'Master high-performance systems programming from Core C++ syntax and memory management to STL, Modern C++17/20, concurrency, and low-latency algorithms.',
    duration: '14 Weeks',
    mode: '100% Online Live (6:00 PM IST)',
    originalPrice: 31999,
    enrolledCount: '80+ Enrolled',
    badge: 'Core → Advanced',
    isFeatured: false,
    isUpcoming: false,
    launchDate: 'Ongoing Admissions',
    registrationStatus: 'Registration Open',
    level: 'Beginner to Advanced',
    nextBatch: 'Live Sessions at 6:00 PM IST',
    scheduleType: 'Weekday Evening & Weekend Labs',
    toolsCovered: ['C++17 / C++20', 'STL', 'GCC / Clang', 'CMake', 'GDB / Valgrind', 'GoogleTest'],
    curriculum: [
      {
        levelTag: 'Core',
        title: 'Module 1: Core C++, Pointers, References & Memory Layout',
        topics: [
          'Compilation pipeline, stack vs heap allocation, pointers & references',
          'Classes, constructors/destructors, operator overloading, and inheritance',
          'Virtual dispatch, vtable mechanics, and clean header/source separation',
        ],
      },
      {
        levelTag: 'Intermediate',
        title: 'Module 2: Templates, RAII & Standard Template Library (STL)',
        topics: [
          'Function/class templates and compile-time polymorphism',
          'STL containers (vector, map, unordered_map), iterators, and algorithms',
          'RAII resource safety and deterministic cleanup patterns',
        ],
      },
      {
        levelTag: 'Intermediate → Advanced',
        title: 'Module 3: Modern C++ (C++17/20), Smart Pointers & Move Semantics',
        topics: [
          'unique_ptr, shared_ptr, weak_ptr, and zero-leak ownership models',
          'Rvalue references, std::move, perfect forwarding, and constexpr',
          'Ranges, std::optional, std::variant, and modern error handling',
        ],
      },
      {
        levelTag: 'Advanced',
        title: 'Module 4: Concurrency, Profiling & High-Performance Capstone',
        topics: [
          'std::thread, mutexes, condition variables, atomics, and thread pools',
          'Debugging & memory leak checks with GDB, AddressSanitizer, and Valgrind',
          'CMake multi-target build + GoogleTest systems capstone',
        ],
      },
    ],
    demoPreview: {
      lessonTitle: 'Demo Lesson: Mastering Stack, Heap, RAII & Smart Pointers Visually',
      lessonDuration: '19 Mins Demo',
      lessonSummary:
        'Demystify pointers and memory lifetimes in C++ by tracing real memory allocations and eliminating leaks using Modern C++ RAII.',
      highlights: [
        'Crystal-clear visual breakdown of pointers vs references',
        'Live AddressSanitizer leak detection & smart pointer fix',
        'How C++ builds strong problem-solving & DSA foundations',
      ],
      codeSample: `auto buffer = std::make_unique<std::vector<int>>(1024);\nstd::sort(buffer->begin(), buffer->end());`,
    },
    image:
      'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'powershell-auto-16',
    slug: 'powershell',
    title: 'PowerShell',
    category: 'Systems & OS',
    description:
      'Automate Windows, Active Directory, and enterprise cloud workflows from foundational cmdlets and pipelines to reusable modules, WinRM remoting, and REST integrations.',
    duration: '8 Weeks',
    mode: '100% Online Live (6:00 PM IST)',
    originalPrice: 21999,
    enrolledCount: '75+ Enrolled',
    badge: 'Core → Advanced',
    isFeatured: false,
    isUpcoming: false,
    launchDate: 'Ongoing Admissions',
    registrationStatus: 'Registration Open',
    level: 'Beginner to Advanced',
    nextBatch: 'Live Sessions at 6:00 PM IST',
    scheduleType: 'Weekday Evening & Weekend Labs',
    toolsCovered: [
      'PowerShell 7',
      'Windows PowerShell',
      'WinRM',
      'Active Directory Module',
      'Pester',
      'Task Scheduler',
      'REST APIs',
    ],
    curriculum: [
      {
        levelTag: 'Core',
        title: 'Module 1: PowerShell Philosophy, Cmdlets & Object Pipelines',
        topics: [
          'Verb-Noun cmdlet discovery (Get-Help, Get-Command, Get-Member)',
          'Object-oriented pipelines vs plain text parsing',
          'Filtering, sorting, selecting, and exporting CSV/JSON/HTML reports',
        ],
      },
      {
        levelTag: 'Intermediate',
        title: 'Module 2: Scripting, Functions, Control Flow & Error Handling',
        topics: [
          'Variables, arrays, hashtables, loops, and conditional logic',
          'Writing parameterized advanced functions with [CmdletBinding()]',
          'Structured Try/Catch/Finally error handling and transcript logging',
        ],
      },
      {
        levelTag: 'Intermediate → Advanced',
        title: 'Module 3: PowerShell Remoting (WinRM), WMI/CIM & AD Automation',
        topics: [
          'Executing fleet commands across servers via Invoke-Command & PSSessions',
          'Bulk onboarding/offboarding users & groups in Active Directory',
          'Automating scheduled compliance checks and Windows services',
        ],
      },
      {
        levelTag: 'Advanced',
        title: 'Module 4: Custom Modules, REST APIs & Pester Testing Capstone',
        topics: [
          'Consuming REST endpoints with Invoke-RestMethod and JSON payloads',
          'Packaging reusable PowerShell modules (.psm1 / .psd1)',
          'Automated unit testing with Pester and enterprise runbook capstone',
        ],
      },
    ],
    demoPreview: {
      lessonTitle: 'Demo Lesson: Automating a 2-Hour Admin Audit in 10 Lines of PowerShell',
      lessonDuration: '15 Mins Demo',
      lessonSummary:
        'Watch how PowerShell object pipelines query disk health, stopped services, and inactive user accounts across endpoints in seconds.',
      highlights: [
        'Understand why PowerShell passes live .NET objects, not text',
        'Live script generating an automated HTML health report',
        'Real-world IT operations & sysadmin automation use cases',
      ],
      codeSample: `Get-Service | Where-Object { $_.StartType -eq 'Automatic' -and $_.Status -ne 'Running' } |\n  Select-Object Name, DisplayName, Status |\n  Export-Csv -Path "./stopped_services.csv" -NoTypeInformation`,
    },
    image:
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'fsd-cloud-03',
    slug: 'full-stack-software-engineering-cloud-native',
    title: 'Full Stack Software Engineering & Cloud Native Systems',
    category: 'Programming',
    description:
      'Master modern microservices, React 19, Node.js, Docker, Kubernetes, and AWS cloud deployment with production-grade capstone architectures.',
    duration: '24 Weeks',
    mode: '100% Online Live (6:00 PM IST)',
    originalPrice: 59999,
    enrolledCount: '150+ Enrolled',
    badge: 'Popular Cohort',
    isFeatured: false,
    isUpcoming: false,
    launchDate: 'Ongoing Admissions',
    registrationStatus: 'Registration Open',
    level: 'Beginner to Advanced',
    nextBatch: 'Live Sessions at 6:00 PM IST',
    scheduleType: 'Weekday Evening (Post 5 PM) & Weekend Flexible',
    toolsCovered: ['React', 'Node.js', 'Docker', 'AWS', 'PostgreSQL', 'Microservices'],
    curriculum: [
      {
        levelTag: 'Core',
        title: 'Module 1: Modern Web Foundations, TypeScript & React Architecture',
        topics: ['Semantic HTML/CSS, Tailwind CSS, JS internals', 'React hooks, state architecture & routing'],
      },
      {
        levelTag: 'Intermediate',
        title: 'Module 2: Backend APIs with Node.js, Express & PostgreSQL',
        topics: ['REST API design, JWT auth, RBAC & relational modeling', 'Caching, queues & automated testing'],
      },
      {
        levelTag: 'Advanced',
        title: 'Module 3: Docker, Kubernetes & AWS Cloud Deployment',
        topics: ['Multi-container services, CI/CD pipelines & observability', 'Production full-stack capstone'],
      },
    ],
    demoPreview: {
      lessonTitle: 'Demo Lesson: Designing a Full-Stack API & React Frontend Architecture',
      lessonDuration: '20 Mins Demo',
      lessonSummary:
        'Walk through clean full-stack request lifecycle from React client state to authenticated Node.js + PostgreSQL endpoints.',
      highlights: ['Production folder & API design patterns', 'Dockerized local stack overview', 'Live Q&A with Senior SDE'],
      codeSample: `app.post('/api/v1/enrollments', authenticateJwt, validateBody, createEnrollmentHandler);`,
    },
    image:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'ds-ml-04',
    slug: 'applied-data-science-big-data',
    title: 'Applied Data Science, Machine Learning & Big Data Analytics',
    category: 'AI & Data',
    description:
      'From data wrangling to predictive analytics, statistical modeling, and MLOps. Work on real enterprise datasets with mentorship from industry leads.',
    duration: '20 Weeks',
    mode: '100% Online Live (6:00 PM IST)',
    originalPrice: 54999,
    enrolledCount: '110+ Enrolled',
    badge: 'Core Track',
    isFeatured: false,
    isUpcoming: false,
    launchDate: 'Ongoing Admissions',
    registrationStatus: 'Registration Open',
    level: 'All Levels',
    nextBatch: 'Live Sessions at 6:00 PM IST',
    scheduleType: 'Weekday Evening & Weekend Labs',
    toolsCovered: ['Python', 'Pandas', 'Scikit-Learn', 'Apache Spark', 'Tableau', 'MLOps'],
    curriculum: [
      {
        levelTag: 'Core',
        title: 'Module 1: Python, SQL & Exploratory Data Analysis',
        topics: ['Pandas data cleaning, visualization, and statistical hypothesis testing'],
      },
      {
        levelTag: 'Intermediate',
        title: 'Module 2: Predictive Modeling with Scikit-Learn',
        topics: ['Regression, classification, feature pipelines, and cross-validation'],
      },
      {
        levelTag: 'Advanced',
        title: 'Module 3: Big Data with Spark & BI Storytelling',
        topics: ['Distributed Spark transformations, Tableau dashboards, and capstone'],
      },
    ],
    demoPreview: {
      lessonTitle: 'Demo Lesson: Churn Prediction on Real Enterprise Telemetry',
      lessonDuration: '18 Mins Demo',
      lessonSummary: 'See how analysts transform raw transactional CSVs into actionable churn insights and predictive scores.',
      highlights: ['Pandas cleaning pipeline', 'Feature importance explained clearly', 'Business storytelling tips'],
      codeSample: `df.groupby('segment')['churned'].mean().sort_values(ascending=False)`,
    },
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'devops-sre-05',
    slug: 'cloud-devops-cicd-sre',
    title: 'Cloud DevOps, CI/CD Pipelines & Site Reliability Engineering',
    category: 'Cloud & DevOps',
    description:
      'Automate zero-downtime deployments with Terraform, GitHub Actions, Kubernetes, Prometheus, and Grafana infrastructure monitoring.',
    duration: '16 Weeks',
    mode: '100% Online Live (6:00 PM IST)',
    originalPrice: 58999,
    enrolledCount: '95+ Enrolled',
    badge: 'Industry Certified',
    isFeatured: false,
    isUpcoming: false,
    launchDate: 'Ongoing Admissions',
    registrationStatus: 'Registration Open',
    level: 'Intermediate to Advanced',
    nextBatch: 'Live Sessions at 6:00 PM IST',
    scheduleType: 'Weekday Evening & Weekend Labs',
    toolsCovered: ['Kubernetes', 'Terraform', 'CI/CD', 'Docker', 'Prometheus', 'AWS EKS'],
    curriculum: [
      {
        levelTag: 'Core',
        title: 'Module 1: Containers, Dockerfiles & GitHub Actions CI/CD',
        topics: ['Multi-stage builds, artifact security scanning, and automated pipelines'],
      },
      {
        levelTag: 'Intermediate',
        title: 'Module 2: Infrastructure as Code with Terraform & AWS',
        topics: ['Remote state, reusable VPC/EKS modules, and drift detection'],
      },
      {
        levelTag: 'Advanced',
        title: 'Module 3: Kubernetes Operations & Prometheus/Grafana SRE',
        topics: ['Deployments, autoscaling, SLOs, alerting, and zero-downtime rollouts'],
      },
    ],
    demoPreview: {
      lessonTitle: 'Demo Lesson: Zero-Downtime Kubernetes Deployment with GitHub Actions',
      lessonDuration: '19 Mins Demo',
      lessonSummary: 'Watch an automated CI/CD workflow build, scan, and roll out a containerized service with live Grafana metrics.',
      highlights: ['Terraform + EKS blueprint', 'Canary rollout inspection', 'SRE career roadmap'],
      codeSample: `kubectl rollout status deployment/ris-api -n production --timeout=120s`,
    },
    image:
      'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'database-eng-06',
    slug: 'database-engineering-sql-nosql',
    title: 'Database Engineering & Modern Data Architecture (SQL & NoSQL)',
    category: 'Database',
    description:
      'Master structured database engines (PostgreSQL, Oracle, SQL) and unstructured NoSQL systems (MongoDB). Learn high-performance query optimization and replication.',
    duration: '14 Weeks',
    mode: '100% Online Live (6:00 PM IST)',
    originalPrice: 48999,
    enrolledCount: '80+ Enrolled',
    badge: 'Hands-on Lab',
    isFeatured: false,
    isUpcoming: false,
    launchDate: 'Ongoing Admissions',
    registrationStatus: 'Registration Open',
    level: 'Beginner to Intermediate',
    nextBatch: 'Live Sessions at 6:00 PM IST',
    scheduleType: 'Weekday Evening & Weekend Labs',
    toolsCovered: ['PostgreSQL', 'Oracle Database', 'SQL', 'MongoDB', 'Indexing', 'Query Tuning'],
    curriculum: [
      {
        levelTag: 'Core',
        title: 'Module 1: Relational Modeling, ANSI SQL & PostgreSQL',
        topics: ['Normalization, constraints, CTEs, window functions, and MVCC'],
      },
      {
        levelTag: 'Intermediate',
        title: 'Module 2: Oracle Enterprise PL/SQL & Document NoSQL (MongoDB)',
        topics: ['PL/SQL packages, triggers, BSON schemas, and aggregation pipelines'],
      },
      {
        levelTag: 'Advanced',
        title: 'Module 3: Indexing Internals, Replication & Scaling',
        topics: ['B-Tree vs GIN indexes, EXPLAIN plans, sharding, and failover drills'],
      },
    ],
    demoPreview: {
      lessonTitle: 'Demo Lesson: Polyglot Persistence — Choosing SQL vs MongoDB in Production',
      lessonDuration: '16 Mins Demo',
      lessonSummary: 'Compare relational ACID transactions in PostgreSQL with flexible BSON aggregation pipelines in MongoDB.',
      highlights: ['Schema design trade-offs', 'Live indexing benchmark', 'Interactive DB hub preview'],
      codeSample: `CREATE INDEX CONCURRENTLY idx_orders_user_status ON orders (user_id, status);`,
    },
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'pm-exec-07',
    slug: 'strategic-product-management-tech-leadership',
    title: 'Strategic Product Management & Tech Leadership',
    category: 'Business',
    description:
      'Drive product lifecycle from ideation to scale. Learn user research, PRD authoring, unit economics, data-driven prioritization, and roadmapping.',
    duration: '14 Weeks',
    mode: '100% Online Live (6:00 PM IST)',
    originalPrice: 47999,
    enrolledCount: '85+ Enrolled',
    badge: 'Executive Track',
    isFeatured: false,
    isUpcoming: false,
    launchDate: 'Ongoing Admissions',
    registrationStatus: 'Registration Open',
    level: 'Beginner to Intermediate',
    nextBatch: 'Live Sessions at 6:00 PM IST',
    scheduleType: 'Weekday Evening & Weekend Sessions',
    toolsCovered: ['Product Strategy', 'Wireframing', 'A/B Testing', 'Agile', 'Metrics & KPIs'],
    curriculum: [
      {
        levelTag: 'Core',
        title: 'Module 1: Discovery, User Research & PRD Authoring',
        topics: ['Customer interviews, Jobs-to-be-Done, and writing actionable specs'],
      },
      {
        levelTag: 'Intermediate',
        title: 'Module 2: Product Metrics, Experimentation & Roadmaps',
        topics: ['North Star metrics, funnels, A/B testing, and RICE prioritization'],
      },
      {
        levelTag: 'Advanced',
        title: 'Module 3: Go-To-Market Strategy & Portfolio Case Defense',
        topics: ['Pricing models, stakeholder alignment, and mock PM interviews'],
      },
    ],
    demoPreview: {
      lessonTitle: 'Demo Lesson: Writing an Enterprise PRD & Defining North Star Metrics',
      lessonDuration: '15 Mins Demo',
      lessonSummary: 'Break down a real product case study from user pain point to measurable KPI tree and MVP scope.',
      highlights: ['Real PRD template walkthrough', 'Metric tree exercise', 'Non-tech to PM transition roadmap'],
      codeSample: `North Star = Weekly Active Completed Labs × Cohort Retention Rate`,
    },
    image:
      'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'react-native-08',
    slug: 'mobile-app-development-react-native',
    title: 'Mobile App Development with React Native & Expo',
    category: 'Programming',
    description:
      'Build cross-platform iOS and Android apps with native device APIs, state management, offline support, and app store deployment pipelines.',
    duration: '14 Weeks',
    mode: '100% Online Live (6:00 PM IST)',
    originalPrice: 45999,
    enrolledCount: '75+ Enrolled',
    badge: 'Project Driven',
    isFeatured: false,
    isUpcoming: false,
    launchDate: 'Ongoing Admissions',
    registrationStatus: 'Registration Open',
    level: 'Intermediate',
    nextBatch: 'Live Sessions at 6:00 PM IST',
    scheduleType: 'Weekday Evening & Weekend Sessions',
    toolsCovered: ['React Native', 'Expo', 'Redux Toolkit', 'Native Modules', 'App Store CI/CD'],
    curriculum: [
      {
        levelTag: 'Core',
        title: 'Module 1: React Native Core Components & Navigation',
        topics: ['Flexbox mobile layouts, Expo Router, and responsive gestures'],
      },
      {
        levelTag: 'Intermediate',
        title: 'Module 2: State, Offline Storage & Native Device APIs',
        topics: ['Push notifications, biometrics, camera, and local persistence'],
      },
      {
        levelTag: 'Advanced',
        title: 'Module 3: Performance Profiling & EAS Store Releases',
        topics: ['60fps animations, OTA updates, and Play Store / App Store builds'],
      },
    ],
    demoPreview: {
      lessonTitle: 'Demo Lesson: Building a Cross-Platform Offline-Ready Mobile Screen',
      lessonDuration: '16 Mins Demo',
      lessonSummary: 'See how Expo and React Native compile a single codebase into smooth native iOS and Android experiences.',
      highlights: ['Live mobile layout preview', 'Navigation stack demo', 'App release checklist'],
      codeSample: `export default function CourseScreen() { return <SafeAreaView><CourseList /></SafeAreaView>; }`,
    },
    image:
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'uiux-design-09',
    slug: 'enterprise-ui-ux-design-systems',
    title: 'Enterprise UI/UX Design & Design Systems Engineering',
    category: 'Design',
    description:
      'Create scalable design systems in Figma, conduct cognitive walkthroughs, test user behaviors, and hand off production design specs.',
    duration: '12 Weeks',
    mode: '100% Online Live (6:00 PM IST)',
    originalPrice: 39999,
    enrolledCount: '90+ Enrolled',
    badge: 'Portfolio Ready',
    isFeatured: false,
    isUpcoming: false,
    launchDate: 'Ongoing Admissions',
    registrationStatus: 'Registration Open',
    level: 'Beginner Friendly',
    nextBatch: 'Live Sessions at 6:00 PM IST',
    scheduleType: 'Weekday Evening & Weekend Labs',
    toolsCovered: ['Figma', 'Design Tokens', 'User Research', 'Prototyping', 'Micro-interactions'],
    curriculum: [
      {
        levelTag: 'Core',
        title: 'Module 1: UX Research, Information Architecture & Wireframes',
        topics: ['Heuristic evaluation, user flows, and accessibility fundamentals'],
      },
      {
        levelTag: 'Intermediate',
        title: 'Module 2: Figma Variables, Components & Design Systems',
        topics: ['Auto-layout, multi-brand tokens, and responsive breakpoints'],
      },
      {
        levelTag: 'Advanced',
        title: 'Module 3: Interactive Prototyping & Developer Handoff',
        topics: ['Usability testing sessions and live portfolio case-study review'],
      },
    ],
    demoPreview: {
      lessonTitle: 'Demo Lesson: Architecting Scalable Figma Design Tokens',
      lessonDuration: '15 Mins Demo',
      lessonSummary: 'Learn how senior product designers structure reusable color, spacing, and typography tokens in Figma.',
      highlights: ['WCAG contrast checking', 'Component variant best practices', 'Portfolio critique tips'],
      codeSample: `token.color.brand.primary -> #0B3A8C (Contrast Ratio >= 7:1 on #FFFFFF)`,
    },
    image:
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80',
  },
];

// Derive all discounted prices centrally from DISCOUNT_PERCENT = 33
export const courses = RAW_COURSES.map((course) => ({
  ...course,
  oldPrice: course.originalPrice,
  price: getDiscountedPrice(course.originalPrice),
  discountPercent: DISCOUNT_PERCENT,
  skills: course.toolsCovered,
}));

export function findCourseByIdOrSlug(idOrSlug) {
  return courses.find((c) => c.id === idOrSlug || c.slug === idOrSlug) || null;
}

// Official Cohort Reservation Batches
export const RESERVATION_BATCHES = [
  {
    id: 'batch-1',
    label: 'Batch 1',
    date: '21 November 2026',
  },
  {
    id: 'batch-2',
    label: 'Batch 2',
    date: '15 December 2026',
  },
  {
    id: 'batch-3',
    label: 'Batch 3',
    date: '15 January 2027',
  },
];

// Official Upcoming Courses with scheduled enrollment
export const upcomingCourses = [
  {
    id: 'cyber-defense-01',
    title: 'Cybersecurity, Ethical Hacking & Cloud Defense Fellowship',
    launchDate: 'Admissions Open',
    time: '100% Online Live Session: 6:00 PM IST',
    status: 'Registration Open',
    duration: '18 Weeks',
    category: 'Cybersecurity',
    seatsStatus: 'Seats Filling Fast',
    highlight: 'Official Cohort Batch 1',
    skills: ['Network Security', 'Kali Linux', 'Wireshark', 'Metasploit', 'Cloud Security', 'SIEM'],
  },
  {
    id: 'ai-ml-02',
    title: 'Artificial Intelligence & Machine Learning (AI/ML) Master Fellowship',
    launchDate: 'Admissions Open',
    time: '100% Online Live Session: 6:00 PM IST',
    status: 'Registration Open',
    duration: '16 Weeks',
    category: 'AI & Data',
    seatsStatus: 'Early Registration Open',
    highlight: 'Official Cohort Batch 2',
    skills: ['Python', 'PyTorch', 'LangChain', 'Vector DBs', 'RAG Systems', 'MLOps'],
  },
];

// Verified Industry Hiring Partners — data-driven array (Task 7)
export const hiringPartners = [
  {
    id: 'eidiko',
    name: 'Eidiko Systems Integrators Private Limited',
    shortCode: 'ES',
    industry: 'Systems Integration & Enterprise Middleware',
    tier: 'Hiring Partner',
    accentBg: 'from-[#0B3A8C] to-[#1565C0]',
  },
  {
    id: 'technowise',
    name: 'Technowise Solutions Limited',
    shortCode: 'TW',
    industry: 'Enterprise IT Solutions & Consulting',
    tier: 'Hiring Partner',
    accentBg: 'from-[#1565C0] to-[#0077B6]',
  },
  {
    id: 'right-it-systems',
    name: 'Right IT Systems LLC',
    shortCode: 'RIS',
    industry: 'Cloud Infrastructure & Talent Transformation',
    tier: 'Strategic Partner',
    accentBg: 'from-[#0B3A8C] to-[#0082C8]',
  },
  {
    id: 'oracle',
    name: 'Oracle',
    shortCode: 'OR',
    industry: 'Enterprise Cloud, Database & Java Ecosystem',
    tier: 'Global Tech Ecosystem',
    accentBg: 'from-[#B91C1C] to-[#DC2626]',
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    shortCode: 'MS',
    industry: 'Cloud, Windows Server, PowerShell & AI Platforms',
    tier: 'Global Tech Ecosystem',
    accentBg: 'from-[#0F4C81] to-[#0078D4]',
  },
  {
    id: 'more-companies',
    name: '10+ More Companies',
    prominentNumber: '10+',
    shortCode: '10+',
    industry: 'Growing network of technology & product employers',
    tier: 'Active Hiring Network',
    isSummaryCard: true,
    accentBg: 'from-[#0B3A8C] via-[#1565C0] to-[#00A8F0]',
  },
];

// Comprehensive FAQs
export const faqs = [
  {
    id: 'faq-remote-model',
    question: 'Is training conducted online, or do you have physical centers?',
    answer:
      'RIS NextGen operates on a 100% remote-first business model. We do not have physical office locations, branch locations, or offline training centers. All cohorts, live masterclasses at 6:00 PM IST, 1-on-1 mentor code reviews, and career counseling are delivered 100% online. Our Location: Remote / Online | Work Model: 100% Remote | Training Mode: Online.',
  },
  {
    id: 'faq-availability',
    question: 'What courses are currently available for enrollment?',
    answer:
      'Our training programs span Windows (Administration & Troubleshooting), Linux (Fundamentals to Administration), Java – Core to Advanced, C++ – Core to Advanced, MySQL Database, PowerShell, Cybersecurity & Cloud Defense, Artificial Intelligence & Machine Learning (AI/ML), Full Stack Engineering, Applied Data Science, Cloud DevOps & SRE, Database Engineering, and Product Management.',
  },
  {
    id: 'faq-timings',
    question: 'What are the official live session timings?',
    answer:
      'Our official interactive live masterclasses commence at 6:00 PM IST on scheduled training days. Weekday training sessions run during the evening after 5:00 PM IST to accommodate working professionals, career switchers, and university students.',
  },
  {
    id: 'faq-schedule',
    question: 'How do the Weekday and Weekend schedules work?',
    answer:
      'We offer two flexible online learning tracks: (1) Weekday Schedule: Evening interactive sessions held after 5:00 PM IST with dedicated doubt resolution; (2) Weekend Schedule: Hands-on code sprints, architectural labs, and mentor consultations available from 7:00 AM to 10:00 PM IST.',
  },
  {
    id: 'faq-enrollment',
    question: 'How does the course enrollment process work?',
    answer:
      'You can start by booking a free demo session or adding your preferred program(s) directly to your cart and completing secure checkout via Razorpay (with our flat 33% scholarship applied automatically). You will receive confirmation, orientation schedules, and prerequisite setup materials.',
  },
  {
    id: 'faq-lms-access',
    question: 'How do I access the LMS (Learning Management System) portal?',
    answer:
      'Upon confirmed enrollment, learners receive dedicated LMS login credentials. The LMS portal allows you to access enrolled courses, view live session links, submit assignments, track module progress, and review course documentation 24/7 from any device.',
  },
  {
    id: 'faq-recorded-sessions',
    question: 'Are recorded sessions available if I miss a live class?',
    answer:
      'Yes! High-definition recordings of every live masterclass are processed and uploaded within 2 hours of session completion so enrolled learners can revise concepts anytime.',
  },
  {
    id: 'faq-expert-mentorship',
    question: 'What mentorship support is provided during the training?',
    answer:
      'Learners receive direct weekly guidance from our 50+ verified Industry Experts who actively work as Senior Engineers, Systems Administrators, Architects, and Tech Directors. Mentorship includes 1-on-1 virtual code reviews, lab troubleshooting, and personal doubt-clearing sessions.',
  },
  {
    id: 'faq-certificates',
    question: 'Do I receive an accredited certificate upon completion?',
    answer:
      'Yes, graduates who successfully complete their coursework and capstone project receive an industry-recognized, verifiable digital certificate featuring a unique credential ID to showcase on LinkedIn and professional resumes.',
  },
  {
    id: 'faq-career-opportunities',
    question: 'What career guidance and hiring opportunities are offered?',
    answer:
      'Our Career Services unit provides dedicated placement support connecting graduates with hiring partners including Eidiko Systems Integrators Private Limited, Technowise Solutions Limited, Right IT Systems LLC, and 10+ hiring companies, alongside mock interviews and resume coaching.',
  },
  {
    id: 'faq-payments-emi',
    question: 'What payment options are available?',
    answer:
      'Every course currently includes a flat 33% scholarship discount applied automatically at checkout via Razorpay (supporting UPI, cards, net banking, and wallets). EMI options are coming soon.',
  },
];

// Schedule details dataset for dedicated training schedule section
export const trainingSchedules = {
  location: 'Remote / Online',
  workModel: '100% Remote',
  trainingMode: 'Online',
  liveTiming: '6:00 PM IST',
  weekday: {
    title: 'Weekday Evening Schedule',
    timings: 'Evening Sessions after 5:00 PM IST',
    description:
      'Designed for working professionals and university students. Attend live interactive masterclasses without interrupting work or daytime classes.',
    highlights: [
      'Regular live learning and peer interaction',
      'Official live masterclass at 6:00 PM IST',
      'Immediate Q&A and code resolution',
      'Recorded access uploaded within 2 hours',
    ],
  },
  weekend: {
    title: 'Weekend Intensive Schedule',
    timings: 'Available from 7:00 AM to 10:00 PM IST',
    description:
      'Flexible, high-impact weekend slots featuring hands-on implementation labs, capstone sprints, and 1-on-1 expert mentor reviews.',
    highlights: [
      'Flexible learning and session timings',
      'Deep-dive system architecture labs',
      '1-on-1 code reviews with Industry Experts',
      'Dedicated doubt-clearing office hours',
    ],
  },
};
