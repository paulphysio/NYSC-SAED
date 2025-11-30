-- Sample quiz data for SAED Educational Platform
-- Run this after schema.sql to add quizzes with questions

-- Insert sample quizzes with questions
INSERT INTO public.quizzes (
    lesson_id, 
    title, 
    questions, 
    passing_score
) VALUES
-- Quiz for Lesson 1: Introduction & Icebreaker
(
    (SELECT id FROM public.lessons WHERE slug = 'intro-internet'),
    'Internet Fundamentals Quiz',
    '[
        {
            "question": "The Internet is like a:",
            "choices": [
                "A giant library",
                "A postal system for computers", 
                "A television network",
                "A telephone company"
            ],
            "explanation": "The Internet is like a postal system where computers send data packages to each other."
        },
        {
            "question": "What happens when you open a website?",
            "choices": [
                "Your computer downloads the entire internet",
                "Your computer asks a server for information",
                "Your phone calls the website owner",
                "Nothing happens instantly"
            ],
            "explanation": "When you open a website, your computer (client) sends a request to a server for the website''s information."
        },
        {
            "question": "Which of these is NOT a daily internet use?",
            "choices": [
                "Sending a message",
                "Watching TV without cable",
                "Online shopping",
                "Reading a physical book"
            ],
            "explanation": "Reading a physical book doesn''t require internet connection, unlike messaging, streaming, or online shopping."
        },
        {
            "question": "DNS is like:",
            "choices": [
                "A phone book for websites",
                "A security guard",
                "A speed booster",
                "A design tool"
            ],
            "explanation": "DNS (Domain Name System) translates website names to IP addresses, just like a phone book translates names to phone numbers."
        },
        {
            "question": "HTTP is:",
            "choices": [
                "A programming language",
                "The language computers use to talk to each other",
                "A type of computer",
                "A security system"
            ],
            "explanation": "HTTP (Hypertext Transfer Protocol) is the protocol that allows computers to communicate on the web."
        }
    ]',
    70
),
-- Quiz for Lesson 2: How the Internet Works
(
    (SELECT id FROM public.lessons WHERE slug = 'how-internet-works'),
    'How the Internet Works Quiz',
    '[
        {
            "question": "A client is:",
            "choices": [
                "A customer service representative",
                "Your device that requests information",
                "A server computer",
                "A programming language"
            ],
            "explanation": "A client is your device (phone, laptop) that requests information from servers."
        },
        {
            "question": "A server is:",
            "choices": [
                "A waiter in a restaurant",
                "A powerful computer that stores and serves information",
                "A type of internet cable",
                "A security system"
            ],
            "explanation": "A server is a powerful computer that stores websites and serves them to clients when requested."
        },
        {
            "question": "DNS stands for:",
            "choices": [
                "Domain Name System",
                "Digital Network Service",
                "Data Navigation System",
                "Domain Network Security"
            ],
            "explanation": "DNS stands for Domain Name System, which translates domain names to IP addresses."
        },
        {
            "question": "HTTP stands for:",
            "choices": [
                "HyperText Transfer Protocol",
                "High Tech Transfer Protocol",
                "Home Text Transfer Protocol",
                "Hyperlink Text Protocol"
            ],
            "explanation": "HTTP stands for Hypertext Transfer Protocol, the foundation of data communication on the web."
        },
        {
            "question": "When you visit google.com, what happens first?",
            "choices": [
                "Your computer shows the website immediately",
                "DNS translates google.com to an IP address",
                "Your computer calls Google",
                "Nothing happens until you click"
            ],
            "explanation": "DNS is the first step - it translates the domain name to an IP address so your computer knows where to send the request."
        },
        {
            "question": "The Network tab in browser tools shows:",
            "choices": [
                "Available WiFi networks",
                "All requests and responses between your computer and servers",
                "Social media posts",
                "Website design code"
            ],
            "explanation": "The Network tab shows all HTTP requests and responses, helping you see how websites communicate."
        },
        {
            "question": "A 404 error means:",
            "choices": [
                "Your internet is disconnected",
                "The requested page was not found on the server",
                "The server is down",
                "You need to update your browser"
            ],
            "explanation": "A 404 error means the server couldn''t find the requested page at that URL."
        }
    ]',
    70
),
-- Quiz for Lesson 3: Web2 Basics
(
    (SELECT id FROM public.lessons WHERE slug = 'web2-basics'),
    'Web2 Fundamentals Quiz',
    '[
        {
            "question": "Web2 is characterized by:",
            "choices": [
                "Decentralized control",
                "Company-owned platforms",
                "No user data collection",
                "Complete anonymity"
            ],
            "explanation": "Web2 is characterized by centralized platforms owned by companies that control user data."
        },
        {
            "question": "In Web2, who typically controls user data?",
            "choices": [
                "The users themselves",
                "The companies running the platforms",
                "The government",
                "No one - it''s public"
            ],
            "explanation": "In Web2, companies like Facebook, Google, etc. control and store user data."
        },
        {
            "question": "Which is a Web2 application?",
            "choices": [
                "Bitcoin",
                "Ethereum",
                "Facebook",
                "A decentralized email service"
            ],
            "explanation": "Facebook is a classic Web2 application - centralized, company-owned, and data-driven."
        },
        {
            "question": "Web2 business models typically rely on:",
            "choices": [
                "Direct user payments",
                "Advertising and data monetization",
                "Government funding",
                "Voluntary donations"
            ],
            "explanation": "Web2 platforms typically make money through advertising and monetizing user data."
        },
        {
            "question": "A disadvantage of Web2 is:",
            "choices": [
                "It''s too complicated to use",
                "Users don''t own their data",
                "It doesn''t work on mobile",
                "It requires payment for all services"
            ],
            "explanation": "A major disadvantage of Web2 is that users don''t own or control their data."
        },
        {
            "question": "Web2 made the internet:",
            "choices": [
                "More technical and complex",
                "More accessible and user-friendly",
                "More expensive to use",
                "More private and secure"
            ],
            "explanation": "Web2 made the internet much more accessible and user-friendly for everyday people."
        }
    ]',
    70
),
-- Quiz for Lesson 4: Web3 Basics
(
    (SELECT id FROM public.lessons WHERE slug = 'web3-basics'),
    'Web3 Fundamentals Quiz',
    '[
        {
            "question": "Web3 is characterized by:",
            "choices": [
                "Centralized control by companies",
                "Decentralization and user ownership",
                "No technology involved",
                "Government-only access"
            ],
            "explanation": "Web3 is characterized by decentralization, where users have more ownership and control."
        },
        {
            "question": "A blockchain is:",
            "choices": [
                "A type of cryptocurrency",
                "A shared digital notebook that can''t be erased",
                "A social media platform",
                "A programming language"
            ],
            "explanation": "A blockchain is like a shared digital notebook where records are permanent and transparent."
        },
        {
            "question": "A crypto wallet is like:",
            "choices": [
                "A physical wallet for cash",
                "A digital keychain for your online identity",
                "A bank account",
                "A password manager"
            ],
            "explanation": "A crypto wallet is like a digital keychain that proves you own digital assets and identity."
        },
        {
            "question": "NFTs represent:",
            "choices": [
                "Only digital art",
                "Only music files",
                "Any unique digital item",
                "Only cryptocurrency"
            ],
            "explanation": "NFTs can represent any unique digital item, not just art or music."
        },
        {
            "question": "Web3 gives users:",
            "choices": [
                "Less control over their data",
                "More ownership and control",
                "No control at all",
                "Only entertainment value"
            ],
            "explanation": "Web3 aims to give users more ownership and control over their digital assets and data."
        },
        {
            "question": "A key advantage of Web3 is:",
            "choices": [
                "It''s always faster than Web2",
                "Users have more ownership and control",
                "It''s completely free",
                "No technical knowledge needed"
            ],
            "explanation": "A key advantage of Web3 is that users have more ownership and control over their digital assets."
        }
    ]',
    70
);
