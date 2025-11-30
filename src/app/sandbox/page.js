'use client';

import React, { useState, useEffect } from 'react';

export default function Sandbox() {
  const [activeDemo, setActiveDemo] = useState('html');
  const [htmlCode, setHtmlCode] = useState(`<!DOCTYPE html>
<html>
<head>
    <title>My First Webpage</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>
    <div class="container mt-5">
        <div class="row">
            <div class="col-md-8 mx-auto">
                <div class="card">
                    <div class="card-body">
                        <h1 id="name">Your Name Here</h1>
                        <p id="bio">Tell us about yourself...</p>
                        <button id="colorBtn" class="btn btn-primary">Change Colors</button>
                        <hr>
                        <h3>Contact Me</h3>
                        <form id="contactForm">
                            <div class="mb-3">
                                <label class="form-label">Email:</label>
                                <input type="email" class="form-control" required>
                            </div>
                            <div class="mb-3">
                                <label class="form-label">Message:</label>
                                <textarea class="form-control" rows="3"></textarea>
                            </div>
                            <button type="submit" class="btn btn-success">Send Message</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    <script>
        // Change button colors
        const colors = ['btn-primary', 'btn-success', 'btn-danger', 'btn-warning', 'btn-info'];
        let currentColor = 0;
        
        document.getElementById('colorBtn').addEventListener('click', function() {
            this.className = 'btn ' + colors[currentColor];
            currentColor = (currentColor + 1) % colors.length;
        });
        
        // Handle form submission
        document.getElementById('contactForm').addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Form submitted! (In a real app, this would send data to a server)');
        });
        
        // Update profile info
        document.getElementById('name').textContent = 'Your Actual Name';
        document.getElementById('bio').textContent = 'I am learning web development!';
    </script>
</body>
</html>`);
  
  const [cssCode, setCssCode] = useState(`/* Custom CSS Styles */
body {
    font-family: 'Arial', sans-serif;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    min-height: 100vh;
}

.card {
    border: none;
    border-radius: 15px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.1);
    transition: transform 0.3s ease;
}

.card:hover {
    transform: translateY(-5px);
}

h1 {
    color: #2c3e50;
    font-weight: bold;
    text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
}

.btn {
    border-radius: 25px;
    padding: 10px 25px;
    font-weight: 600;
    transition: all 0.3s ease;
}

.btn:hover {
    transform: scale(1.05);
    box-shadow: 0 5px 15px rgba(0,0,0,0.2);
}

.form-control {
    border-radius: 10px;
    border: 2px solid #e0e0e0;
    transition: border-color 0.3s ease;
}

.form-control:focus {
    border-color: #667eea;
    box-shadow: 0 0 0 0.2rem rgba(102, 126, 234, 0.25);
}`);

  const [jsCode, setJsCode] = useState(`// JavaScript Demo: Interactive Features

// 1. DOM Manipulation
function updateProfile() {
    const nameElement = document.getElementById('name');
    const bioElement = document.getElementById('bio');
    
    nameElement.textContent = 'John Doe';
    bioElement.textContent = 'Frontend Developer | JavaScript Enthusiast';
    
    // Add animation
    nameElement.style.animation = 'fadeIn 1s ease-in';
}

// 2. Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Button click event
    const button = document.getElementById('interactiveBtn');
    if (button) {
        button.addEventListener('click', function() {
            this.textContent = 'Clicked! 🎉';
            this.classList.add('btn-success');
        });
    }
    
    // Form validation
    const form = document.getElementById('demoForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            if (email.includes('@')) {
                showMessage('Success! Form submitted.', 'success');
            } else {
                showMessage('Please enter a valid email.', 'danger');
            }
        });
    }
});

// 3. API Fetch Demo
async function fetchUserData() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users/1');
        const user = await response.json();
        
        document.getElementById('userData').innerHTML = 
            '<strong>Name:</strong> ' + user.name + 
            '<br><strong>Email:</strong> ' + user.email +
            '<br><strong>Website:</strong> ' + user.website;
    } catch (error) {
        showMessage('Error fetching data', 'danger');
    }
}

// 4. Local Storage Demo
function saveToLocalStorage() {
    const data = {
        name: document.getElementById('name').textContent,
        visitCount: parseInt(localStorage.getItem('visitCount') || 0) + 1
    };
    
    localStorage.setItem('userData', JSON.stringify(data));
    showMessage('Data saved to localStorage!', 'info');
}

function loadFromLocalStorage() {
    const data = localStorage.getItem('userData');
    if (data) {
        const userData = JSON.parse(data);
        showMessage('Welcome back! Visit count: ' + userData.visitCount, 'info');
    }
}

// 5. Utility Functions
function showMessage(message, type) {
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-' + type + ' alert-dismissible fade show';
    alertDiv.innerHTML = message + '<button type="button" class="btn-close" data-bs-dismiss="alert"></button>';
    
    const container = document.querySelector('.container');
    container.insertBefore(alertDiv, container.firstChild);
    
    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}

// Initialize
loadFromLocalStorage();`);

  const [iframeContent, setIframeContent] = useState('');

  useEffect(() => {
    updatePreview();
  }, [htmlCode, cssCode, jsCode, activeDemo]);

  const updatePreview = () => {
    let content = '';
    
    switch (activeDemo) {
      case 'html':
        content = htmlCode;
        break;
      case 'css':
        content = `<!DOCTYPE html>
<html>
<head>
    <title>CSS Demo</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <style>${cssCode}</style>
</head>
<body>
    <div class="container mt-5">
        <div class="row">
            <div class="col-md-8 mx-auto">
                <div class="card">
                    <div class="card-body">
                        <h1>CSS Styling Demo</h1>
                        <p>This demonstrates how CSS can transform the appearance of HTML elements.</p>
                        <button class="btn btn-primary">Styled Button</button>
                        <button class="btn btn-success">Success Button</button>
                        <button class="btn btn-warning">Warning Button</button>
                    </div>
                </div>
            </div>
        </div>
    </div>
</body>
</html>`;
        break;
      case 'js':
        content = `<!DOCTYPE html>
<html>
<head>
    <title>JavaScript Demo</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.1.3/dist/css/bootstrap.min.css" rel="stylesheet">
</head>
<body>
    <div class="container mt-5">
        <div class="row">
            <div class="col-md-8 mx-auto">
                <div class="card">
                    <div class="card-body">
                        <h1 id="name">JavaScript Demo</h1>
                        <p id="bio">Click the buttons to see JavaScript in action!</p>
                        
                        <button id="interactiveBtn" class="btn btn-primary me-2">Click Me!</button>
                        <button onclick="updateProfile()" class="btn btn-success me-2">Update Profile</button>
                        <button onclick="fetchUserData()" class="btn btn-info me-2">Fetch User Data</button>
                        <button onclick="saveToLocalStorage()" class="btn btn-warning">Save Data</button>
                        
                        <hr>
                        
                        <h3>Contact Form</h3>
                        <form id="demoForm">
                            <div class="mb-3">
                                <label class="form-label">Email:</label>
                                <input type="email" id="email" class="form-control" placeholder="Enter your email">
                            </div>
                            <button type="submit" class="btn btn-primary">Submit</button>
                        </form>
                        
                        <hr>
                        
                        <h3>User Data</h3>
                        <div id="userData">Click "Fetch User Data" to see API results</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
    
    <script>${jsCode}</script>
</body>
</html>`;
        break;
    }
    
    setIframeContent(content);
  };

  const demos = [
    { id: 'html', name: 'HTML Basics', icon: '📄' },
    { id: 'css', name: 'CSS Styling', icon: '🎨' },
    { id: 'js', name: 'JavaScript', icon: '⚡' }
  ];

  return (
    <div className="container py-5">
      <div className="row mb-4">
        <div className="col-12">
          <h1 className="display-5 fw-bold">Interactive Web2 Sandbox</h1>
          <p className="lead">
            Experiment with HTML, CSS, and JavaScript in a safe, sandboxed environment. 
            Try the examples below or create your own!
          </p>
        </div>
      </div>

      {/* Demo Selector */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="btn-group" role="group">
            {demos.map((demo) => (
              <button
                key={demo.id}
                className={`btn ${activeDemo === demo.id ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => setActiveDemo(demo.id)}
              >
                {demo.icon} {demo.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Editor and Preview */}
      <div className="row">
        <div className="col-lg-6">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">
                {demos.find(d => d.id === activeDemo)?.icon}{' '}
                {demos.find(d => d.id === activeDemo)?.name} Editor
              </h5>
            </div>
            <div className="card-body p-0">
              <textarea
                className="form-control border-0 font-monospace"
                style={{
                  height: '500px',
                  resize: 'none',
                  fontSize: '14px'
                }}
                value={
                  activeDemo === 'html' ? htmlCode :
                  activeDemo === 'css' ? cssCode : jsCode
                }
                onChange={(e) => {
                  if (activeDemo === 'html') setHtmlCode(e.target.value);
                  else if (activeDemo === 'css') setCssCode(e.target.value);
                  else setJsCode(e.target.value);
                }}
                spellCheck={false}
              />
            </div>
          </div>
        </div>

        <div className="col-lg-6">
          <div className="card">
            <div className="card-header d-flex justify-content-between align-items-center">
              <h5 className="mb-0">🖥️ Live Preview</h5>
              <button 
                className="btn btn-sm btn-outline-primary"
                onClick={updatePreview}
              >
                🔄 Refresh
              </button>
            </div>
            <div className="card-body p-0">
              <iframe
                srcDoc={iframeContent}
                className="w-100 border-0"
                style={{ height: '500px' }}
                title="Live Preview"
                sandbox="allow-scripts allow-same-origin"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Instructions */}
      <div className="row mt-4">
        <div className="col-12">
          <div className="card">
            <div className="card-body">
              <h5 className="card-title">📚 How to Use This Sandbox</h5>
              <div className="row">
                <div className="col-md-4">
                  <h6>📝 Edit Code</h6>
                  <p>Type in the editor on the left to modify the code. The preview updates automatically!</p>
                </div>
                <div className="col-md-4">
                  <h6>👀 See Results</h6>
                  <p>Watch the preview on the right update in real-time as you type.</p>
                </div>
                <div className="col-md-4">
                  <h6>🚀 Experiment!</h6>
                  <p>Try changing colors, text, and functionality. You can't break anything - have fun!</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Learning Resources */}
      <div className="row mt-4">
        <div className="col-12">
          <h3 className="mb-4">🎯 Learning Challenges</h3>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card h-100">
                <div className="card-body">
                  <h6 className="card-title">HTML Challenge</h6>
                  <p>Add a new section to the webpage with your favorite hobbies.</p>
                  <div className="alert alert-info small">
                    <strong>Hint:</strong> Use &lt;section&gt; or &lt;div&gt; tags
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100">
                <div className="card-body">
                  <h6 className="card-title">CSS Challenge</h6>
                  <p>Make the buttons change color when you hover over them.</p>
                  <div className="alert alert-info small">
                    <strong>Hint:</strong> Use the :hover pseudo-class
                  </div>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card h-100">
                <div className="card-body">
                  <h6 className="card-title">JavaScript Challenge</h6>
                  <p>Add a counter that increases when you click a button.</p>
                  <div className="alert alert-info small">
                    <strong>Hint:</strong> Use a variable and addEventListener
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
