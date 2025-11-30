-- Sample data for SAED Educational Platform
-- Run this after schema.sql

-- Insert modules
INSERT INTO public.modules (title, description, order_index) VALUES
('Introduction to the Internet', 'Understanding the basics of how the internet works', 1),
('Web2 Fundamentals', 'Exploring the current state of the web', 2),
('Web3 Introduction', 'Understanding decentralized web technologies', 3),
('Practical Applications', 'Hands-on workshop and demonstrations', 4);

-- Insert lessons
INSERT INTO public.lessons (
    slug, title, summary, content, duration_minutes,
    order_index, speaker_notes, learning_objectives, is_published
) VALUES
(
    'intro-internet',
    'Introduction & Icebreaker: What is the Internet?',
    'The Internet is like a giant postal system for computers. Learn how it affects our daily lives.',
    '# What is the Internet?

The Internet is like a giant postal system for computers. Instead of letters, computers send tiny packages of data to each other. When you open a website, your computer asks another computer (a server) for the information and shows it on your screen.

## How it affects daily life

- **Communication**: Email, messaging apps, video calls
- **Information**: Search engines, news, online learning
- **Shopping**: E-commerce, food delivery, banking
- **Entertainment**: Streaming, gaming, social media

## Simple Example

When you type "google.com" in your browser:
1. Your computer asks: "Where is google.com?"
2. A DNS server responds: "It''s at this address"
3. Your computer sends a request to that address
4. Google''s server sends back the website
5. Your browser shows it to you

## Activity

Think about how many times you''ve used the internet today. Count each time you:
- Sent a message
- Watched a video
- Searched for information
- Used an app

You''ll be surprised!',
    15,
    1,
    'Start with a simple icebreaker: ask participants to count their internet usage today. Use the postal system analogy throughout. Keep it interactive with questions about daily internet use.',
    ARRAY[
        'Explain internet basics using simple analogies',
        'Identify daily internet usage',
        'Understand client-server communication'
    ],
    true
),

(
    'how-internet-works',
    'How the Internet Works',
    'Learn about servers, clients, browsers, DNS, and HTTP in plain English with practical demos.',
    '# How the Internet Works

## Key Players

### 1. Clients (Your devices)
- Your phone, laptop, or tablet
- The "customer" that asks for information
- Runs browser software (Chrome, Safari, etc.)

### 2. Servers (The libraries)
- Powerful computers that store websites
- Always online, waiting for requests
- Like libraries that never close

### 3. DNS (The phone book)
- Domain Name System
- Translates names (google.com) to addresses
- Like a phone book for websites

### 4. HTTP (The language)
- How computers talk to each other
- Like a common language for the internet

## Live Demo

Open DevTools → Network tab → Visit example.com

## Try It Yourself
Open any site and inspect the first request in the Network tab.',
    30,
    2,
    'Demonstrate with live browser dev tools. Have participants follow along.',
    ARRAY[
        'Identify clients, servers, DNS, and HTTP',
        'Use browser developer tools to see network requests',
        'Understand the request-response cycle'
    ],
    true
),

(
    'web2-basics',
    'Web2: What it is & Examples',
    'Explore centralized applications, social media, and how data is stored in Web2.',
    '# Web2: What It Is & Examples

Web2 is the version of the web most people use today: social media, streaming, online shops.',
    30,
    3,
    'Use real examples participants know.',
    ARRAY[
        'Define Web2 and its characteristics',
        'Identify common Web2 applications',
        'Understand data ownership and privacy in Web2'
    ],
    true
),

(
    'web3-basics',
    'Web3: What it is & Examples',
    'Learn about decentralization, wallets, tokens, and NFTs with practical use-cases.',
    '# Web3: What It Is & Examples

Web3 is a new web where users own digital assets and interact directly using wallets.',
    40,
    4,
    'Emphasize non-financial use cases.',
    ARRAY[
        'Explain Web3 concepts using simple analogies',
        'Identify practical Web3 use cases beyond finance',
        'Understand the difference between Web2 and Web3'
    ],
    true
),

(
    'web2-vs-web3',
    'Web2 vs Web3',
    'Compare key differences, pros, and cons with practical examples.',
    '# Web2 vs Web3: Key Differences

Comparison table and real-world examples.',
    20,
    5,
    'Use comparison table format.',
    ARRAY[
        'Compare Web2 and Web3 characteristics',
        'Identify appropriate use cases for each',
        'Understand trade-offs'
    ],
    true
),

(
    'tech-stack-explained',
    'Practical: My Tech Stack — Layman''s Explanation',
    'Understand Next.js, React, Node.js, Supabase, Bootstrap, and Solana with simple metaphors.',
    '# My Tech Stack — Explained

Analogies for Next.js, React, Supabase, SQL, Node.js, Solana, Wallets.',
    45,
    6,
    'Use physical analogies throughout.',
    ARRAY[
        'Understand each technology in the stack',
        'Explain how technologies work together',
        'Identify learning paths for web development'
    ],
    true
),

(
    'interactive-workshop',
    'Interactive Workshop',
    'Hands-on guided steps: create a tiny webpage and connect a wallet demo.',
    '# Interactive Workshop

Build a profile page and explore Web3 wallet connection.',
    30,
    7,
    'Make it hands-on and fun.',
    ARRAY[
        'Create simple HTML/CSS pages',
        'Understand basic interactivity',
        'Connect wallet safely (read-only)'
    ],
    true
);
