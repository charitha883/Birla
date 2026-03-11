// ===== NovaForge Preview Guard =====
const IS_PREVIEW = window.location.protocol === "about:";
if (IS_PREVIEW) {
  console.warn("Preview mode active: backend calls disabled");
}


const API_URL = "http://localhost:5001/api/data";

document.addEventListener("DOMContentLoaded", () => {
  if (!IS_PREVIEW) loadData();
});

async function loadData() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    render(data);
  } catch {
    render([]);
  }
}

async function submitData(e) {
  e.preventDefault();
  if (IS_PREVIEW) return;
  const input = document.getElementById("content");
  if (!input.value) return;
  await fetch(API_URL, {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({content: input.value})
  });
  input.value = "";
  loadData();
}

function render(data) {
  const list = document.getElementById("data-list");
  if (!list) return;
  list.innerHTML = "";
  data.forEach(r => {
    const li = document.createElement("li");
    li.textContent = r[1];
    list.appendChild(li);
  });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') { // For logo/home link
            window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// --- Modals (Login/Signup) ---
const loginModal = document.getElementById('loginModal');
const signupModal = document.getElementById('signupModal');
const loginBtn = document.getElementById('loginBtn');
const signupBtn = document.getElementById('signupBtn');
const closeButtons = document.querySelectorAll('.close-button');

function openModal(modalElement) {
    modalElement.style.display = 'flex'; // Use flex to center the modal content
    document.body.style.overflow = 'hidden'; // Prevent scrolling body
}

function closeModal(modalElement) {
    modalElement.style.display = 'none';
    document.body.style.overflow = ''; // Restore body scrolling
    // Clear any previous messages
    const messageElement = modalElement.querySelector('.alert');
    if (messageElement) {
        messageElement.style.display = 'none';
        messageElement.textContent = '';
    }
    // Clear form inputs
    const form = modalElement.querySelector('form');
    if (form) {
        form.reset();
    }
}

loginBtn.addEventListener('click', () => openModal(loginModal));
signupBtn.addEventListener('click', () => openModal(signupModal));

closeButtons.forEach(button => {
    button.addEventListener('click', () => {
        closeModal(button.closest('.modal'));
    });
});

// Close modal if clicking outside
window.addEventListener('click', (event) => {
    if (event.target === loginModal) {
        closeModal(loginModal);
    }
    if (event.target === signupModal) {
        closeModal(signupModal);
    }
});

// --- Authentication (Frontend Simulation) ---
const loginForm = document.getElementById('loginForm');
const loginMessage = document.getElementById('loginMessage');
const signupForm = document.getElementById('signupForm');
const signupMessage = document.getElementById('signupMessage');
const authLinksContainer = document.querySelector('.auth-links');

function updateAuthUI(isLoggedIn = false, username = '') {
    if (isLoggedIn) {
        authLinksContainer.innerHTML = `
            <span style="color: var(--dark-color); font-weight: 600; margin-right: 0.5rem;">Welcome, ${username}!</span>
            <button class="btn" id="logoutBtn">Logout</button>
        `;
        document.getElementById('logoutBtn').addEventListener('click', logout);
    } else {
        authLinksContainer.innerHTML = `
            <button id="loginBtn">Login</button>
            <button id="signupBtn">Sign Up</button>
        `;
        document.getElementById('loginBtn').addEventListener('click', () => openModal(loginModal));
        document.getElementById('signupBtn').addEventListener('click', () => openModal(signupModal));
    }
}

loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    loginMessage.style.display = 'none';
    loginMessage.className = 'alert'; // Reset classes for new message

    const email = loginForm.loginEmail.value.trim();
    const password = loginForm.loginPassword.value.trim();

    // --- BACKEND SIMULATION / COMMENTARY FOR AUTHENTICATION ---
    // In a real full-stack app, this would be an API call to your backend:
    /*
    try {
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const data = await response.json();
        if (response.ok) {
            // Store JWT/session token (e.g., localStorage, httpOnly cookie)
            localStorage.setItem('authToken', data.token);
            localStorage.setItem('username', data.username); // Store username for display
            loginMessage.classList.add('alert-success');
            loginMessage.textContent = 'Login successful! Redirecting...';
            loginMessage.style.display = 'block';
            setTimeout(() => {
                closeModal(loginModal);
                updateAuthUI(true, data.username);
                // window.location.href = '/dashboard'; // Redirect to a protected page
            }, 1500);
        } else {
            loginMessage.classList.add('alert-error');
            loginMessage.textContent = data.message || 'Login failed. Please check your credentials.';
            loginMessage.style.display = 'block';
        }
    } catch (error) {
        console.error('Login error:', error);
        loginMessage.classList.add('alert-error');
        loginMessage.textContent = 'An error occurred during login. Please try again.';
        loginMessage.style.display = 'block';
    }
    */

    // Client-side simulation for demo
    if (email === 'test@example.com' && password === 'password123') {
        localStorage.setItem('authToken', 'fake_jwt_token');
        localStorage.setItem('username', 'DemoUser');
        loginMessage.classList.add('alert-success');
        loginMessage.textContent = 'Login successful! Welcome, DemoUser!';
        loginMessage.style.display = 'block';
        setTimeout(() => {
            closeModal(loginModal);
            updateAuthUI(true, 'DemoUser');
        }, 1500);
    } else {
        loginMessage.classList.add('alert-error');
        loginMessage.textContent = 'Invalid email or password.';
        loginMessage.style.display = 'block';
    }
});

signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    signupMessage.style.display = 'none';
    signupMessage.className = 'alert'; // Reset classes for new message

    const username = signupForm.signupUsername.value.trim();
    const email = signupForm.signupEmail.value.trim();
    const password = signupForm.signupPassword.value.trim();
    const confirmPassword = signupForm.signupConfirmPassword.value.trim();

    if (password !== confirmPassword) {
        signupMessage.classList.add('alert-error');
        signupMessage.textContent = 'Passwords do not match.';
        signupMessage.style.display = 'block';
        return;
    }

    // --- BACKEND SIMULATION / COMMENTARY FOR AUTHENTICATION ---
    /*
    try {
        const response = await fetch('/api/auth/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, email, password })
        });
        const data = await response.json();
        if (response.ok) {
            signupMessage.classList.add('alert-success');
            signupMessage.textContent = 'Signup successful! Please login.';
            signupMessage.style.display = 'block';
            setTimeout(() => {
                closeModal(signupModal);
                openModal(loginModal); // Open login modal after successful signup
            }, 1500);
        } else {
            signupMessage.classList.add('alert-error');
            signupMessage.textContent = data.message || 'Signup failed. User might already exist.';
            signupMessage.style.display = 'block';
        }
    } catch (error) {
        console.error('Signup error:', error);
        signupMessage.classList.add('alert-error');
        signupMessage.textContent = 'An error occurred during signup. Please try again.';
        signupMessage.style.display = 'block';
    }
    */

    // Client-side simulation for demo
    if (username && email && password) {
        signupMessage.classList.add('alert-success');
        signupMessage.textContent = 'Signup successful! You can now log in with your credentials.';
        signupMessage.style.display = 'block';
        setTimeout(() => {
            closeModal(signupModal);
            openModal(loginModal); // Open login modal
        }, 1500);
    } else {
        signupMessage.classList.add('alert-error');
        signupMessage.textContent = 'Please fill in all fields.';
        signupMessage.style.display = 'block';
    }
});

function logout() {
    // --- BACKEND SIMULATION / COMMENTARY FOR AUTHENTICATION ---
    /*
    try {
        await fetch('/api/auth/logout', { method: 'POST' }); // Invalidate session on backend
    } catch (error) {
        console.error('Logout error:', error);
        // Continue logout on frontend even if backend call fails
    }
    */
    localStorage.removeItem('authToken');
    localStorage.removeItem('username');
    alert('You have been logged out.'); // For demo purposes
    updateAuthUI(false);
}

// Check login status on page load
document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('authToken');
    const username = localStorage.getItem('username');
    if (token && username) {
        updateAuthUI(true, username);
    } else {
        updateAuthUI(false);
    }
});


// --- Contact Form Submission (Frontend Simulation) ---
const contactForm = document.getElementById('contactForm');
const contactFormMessage = document.getElementById('contactFormMessage');
const attachmentsInput = document.getElementById('attachments');
const fileListDiv = document.getElementById('fileList');

// Display selected files
attachmentsInput.addEventListener('change', (event) => {
    fileListDiv.innerHTML = '';
    if (event.target.files.length > 0) {
        const ul = document.createElement('ul');
        ul.style.listStyle = 'inside circle';
        Array.from(event.target.files).forEach(file => {
            const li = document.createElement('li');
            li.textContent = `${file.name} (${(file.size / 1024).toFixed(2)} KB)`;
            ul.appendChild(li);
        });
        fileListDiv.appendChild(ul);
    }
});

contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    contactFormMessage.style.display = 'none';
    contactFormMessage.className = 'alert'; // Reset classes

    const formData = new FormData(contactForm);
    const data = Object.fromEntries(formData.entries());
    const files = attachmentsInput.files;

    console.log('Contact Form Data Submitted:', data);
    if (files.length > 0) {
        console.log('Attached Files:', Array.from(files).map(f => ({ name: f.name, size: f.size, type: f.type })));
    }

    // --- BACKEND SIMULATION / COMMENTARY FOR CONTACT FORM & FILE UPLOAD ---
    /*
    // In a real full-stack app, this would be an API call to your backend:
    const backendFormData = new FormData();
    for (const key in data) {
        backendFormData.append(key, data[key]);
    }
    for (let i = 0; i < files.length; i++) {
        backendFormData.append('attachments', files[i]); // 'attachments' should match backend field name
    }

    try {
        const response = await fetch('/api/contact', {
            method: 'POST',
            // No 'Content-Type' header needed with FormData, browser sets it automatically with boundary
            body: backendFormData
        });
        const result = await response.json();
        if (response.ok) {
            contactFormMessage.classList.add('alert-success');
            contactFormMessage.textContent = 'Message sent successfully! We will get back to you soon.';
            contactForm.reset();
            fileListDiv.innerHTML = ''; // Clear file list display
        } else {
            contactFormMessage.classList.add('alert-error');
            contactFormMessage.textContent = result.message || 'Failed to send message. Please try again later.';
        }
    } catch (error) {
        console.error('Contact form submission error:', error);
        contactFormMessage.classList.add('alert-error');
        contactFormMessage.textContent = 'An error occurred. Please try again later.';
    }
    contactFormMessage.style.display = 'block';
    */

    // Client-side simulation for demo
    contactFormMessage.classList.add('alert-success');
    contactFormMessage.textContent = 'Message sent successfully! (Simulated)';
    contactFormMessage.style.display = 'block';
    contactForm.reset();
    fileListDiv.innerHTML = ''; // Clear file list display
    
    // Hide message after a few seconds
    setTimeout(() => {
        contactFormMessage.style.display = 'none';
    }, 5000);
});

// --- BACKEND DATABASE SCHEMA (as comment in frontend for fullstack context) ---
/*
// Database Schema (Example - e.g., for PostgreSQL/MongoDB/MySQL)

// 1. Users Table/Collection (for Authentication)
// Table: users
//  id: UUID/Primary Key (e.g., MongoDB ObjectId)
//  username: String (Unique, Indexed)
//  email: String (Unique, Indexed, used for login)
//  password_hash: String (REQUIRED: Store hashed passwords using bcrypt or similar, NEVER plain text)
//  created_at: DateTime (Auto-generated)
//  updated_at: DateTime (Auto-updated on changes)
//  role: String (e.g., 'user', 'admin', 'photographer') - for access control and different dashboard views

// 2. Images Table/Collection (for Portfolio/Gallery)
// Table: images
//  id: UUID/Primary Key
//  title: String (e.g., "Sunrise over the Himalayas")
//  description: Text (Detailed description of the image)
//  file_path: String (URL or path to the stored high-resolution image file)
//  thumbnail_path: String (Optional: URL or path to a smaller, optimized thumbnail image)
//  category: String (e.g., 'Landscape', 'Portrait', 'Event', 'Wildlife', 'Product', 'Architecture')
//  tags: Array of Strings (or a separate 'image_tags' join table for many-to-many relationship)
//  uploaded_by: UUID (Foreign Key to users.id, if users or specific photographers upload)
//  upload_date: DateTime (Auto-generated)
//  is_published: Boolean (true/false, for admin review before public display)
//  metadata: JSONB/Object (Optional: EXIF data, camera model, lens, aperture, shutter speed, ISO)

// 3. Contacts Table/Collection (for Contact Form Submissions)
// Table: contacts
//  id: UUID/Primary Key
//  name: String
//  email: String
//  subject: String
//  message: Text
//  attachments: Array of Strings (paths/URLs to uploaded files, if stored on backend)
//  submitted_at: DateTime (Auto-generated)
//  is_read: Boolean (true/false, for admin to mark as read)
//  replied_at: DateTime (Optional: Timestamp when a reply was sent)
//  reply_message: Text (Optional: Content of the reply)

// 4. Services Table/Collection (if services are dynamic and managed via CMS/admin panel)
// Table: services
//  id: UUID/Primary Key
//  title: String (e.g., "Wedding Photography Packages")
//  short_description: String (Brief summary)
//  long_description: Text (Detailed breakdown of what's included)
//  icon_class: String (e.g., 'fa-solid fa-camera' for Font Awesome integration)
//  price_details: Text (e.g., "Starting from $1500", or a separate 'pricing_tiers' table)
//  is_active: Boolean (true/false)

// 5. Wedding Packages Table/Collection (New - if dynamic)
// Table: wedding_packages
//  id: UUID/Primary Key
//  name: String (e.g., "Intimate Package", "Luxury Package")
//  description: Text (Detailed description of what's included)
//  price_starting_from: Decimal
//  coverage_hours: Integer
//  photos_included: Integer
//  features: Array of Strings (e.g., ["Engagement Session", "Second Photographer", "Photo Album"])
//  thumbnail_image_url: String (URL for package preview)
//  is_active: Boolean

// 6. Photo Frames Table/Collection (New - if dynamic)
// Table: photo_frames
//  id: UUID/Primary Key
//  name: String (e.g., "Classic Wooden", "Modern Metal")
//  material: String (e.g., "Wood", "Metal", "Acrylic")
//  description: Text (Brief description of the frame style)
//  available_sizes: Array of Strings (e.g., ["8x10", "11x14", "16x20"])
//  image_url: String (URL for frame preview)
//  price_range: String (e.g., "$25 - $150")
//  is_active: Boolean

// Authentication Flow Comments:
// 1. User Signup (/api/auth/signup - POST):
//    - Frontend sends { username, email, password } to the backend.
//    - Backend process:
//      - Input Validation: Check for valid email format, strong password (min length, special chars, etc.).
//      - Uniqueness Check: Verify if email or username already exists in the 'users' table.
//      - Password Hashing: Crucially, hash the plain-text password using a robust algorithm like bcrypt. NEVER store plain passwords.
//      - Database Storage: Insert the new user (with hashed password) into the 'users' table.
//      - Response: Send a success message (e.g., 201 Created) or an error message (e.g., 400 Bad Request, 409 Conflict).
//
// 2. User Login (/api/auth/login - POST):
//    - Frontend sends { email, password } to the backend.
//    - Backend process:
//      - User Lookup: Find the user in the 'users' table by their email.
//      - Password Comparison: Compare the provided password with the stored `password_hash` using the same hashing library (e.g., bcrypt.compare). This generates a boolean result.
//      - Token Generation (on successful match): If passwords match, generate a JSON Web Token (JWT). This token contains encrypted information about the user (e.g., user ID, role, expiration).
//      - Token Storage/Transmission:
//        - Send the JWT back to the frontend (e.g., in the response body).
//        - The frontend should store this JWT (e.g., in `localStorage` or a cookie).
//        - For better security against XSS, consider using HttpOnly cookies for JWTs/session IDs.
//      - Response: Send success (e.g., 200 OK with JWT) or authentication failure (e.g., 401 Unauthorized, 403 Forbidden).
//
// 3. Protected Routes (e.g., /api/user/profile, /api/images/upload):
//    - Frontend sends the stored JWT with every request to protected routes.
//      - Typically, this is done in the `Authorization` header: `Authorization: Bearer <your_jwt_token>`.
//    - Backend Middleware/Guard:
//      - Intercepts the request.
//      - Extracts the JWT from the `Authorization` header.
//      - Verifies the JWT: Checks its signature (to ensure it hasn't been tampered with) and its expiration date.
//      - Decodes the JWT: Extracts the user ID and role from the token's payload.
//      - Attach User Info: Attaches the decoded user information to the request object (e.g., `req.user = { id: ..., role: ... }`).
//      - Authorization Check: If specific roles are required (e.g., only 'admin' can delete images), check `req.user.role` against the required role.
//      - Flow Control: If valid, allow the request to proceed to the route handler. If invalid/expired/unauthorized, respond with `401 Unauthorized` or `403 Forbidden`.
//
// 4. User Logout (/api/auth/logout - POST, if using sessions/server-side token invalidation):
//    - Frontend initiates logout.
//    - Backend process:
//      - Invalidate Session: If using server-side sessions, destroy the session.
//      - Token Blacklisting: If using JWTs and server-side control is desired, add the token to a blacklist to prevent its further use.
//      - Response: Send a success message (e.g., 200 OK).
//    - Frontend process:
//      - Clear JWT: Remove the JWT from `localStorage` or clear the relevant cookie.
//      - Update UI: Change authentication buttons back to Login/Signup.

// File Upload Comments (via Contact Form or for Portfolio Management):
// - Frontend: Uses `<input type="file" multiple>` and the JavaScript `FormData` API to package the files along with other form data. The `enctype="multipart/form-data"` is implicitly handled by `FormData`.
// - Backend: Requires a library or framework capability to handle `multipart/form-data` requests.
//   - For Node.js/Express: Libraries like `multer` are commonly used.
//   - For Python/Flask: `Werkzeug` handles this, or extensions like `Flask-Uploads`.
//   - For PHP: Built-in superglobals like `$_FILES`.
// - Storage Strategy:
//   - Local Storage: Save files to a directory on the server (e.g., `/uploads`). This is simpler for small projects but requires managing server storage and backups.
//   - Cloud Storage: Upload files to a dedicated cloud storage service like Amazon S3, Google Cloud Storage, or Azure Blob Storage. This is scalable, highly available, and often more secure.
// - Database Integration:
//   - After a file is successfully stored (locally or in the cloud), its path or URL should be saved in the database (e.g., `images.file_path`, `contacts.attachments` array).
// - Security Considerations:
//   - File Type Validation: Verify the actual file type (MIME type) on the backend, not just the extension, to prevent malicious uploads.
//   - Size Limits: Enforce maximum file sizes to prevent denial-of-service attacks or excessive storage use.
//   - Malware Scanning: For sensitive applications, integrate with malware scanning services.
//   - Renaming: Always rename uploaded files to unique, non-guessable names (e.g., UUIDs) to prevent path traversal attacks and overwrite issues.
//   - Access Control: Ensure only authorized users can upload/delete/view specific files.
*/