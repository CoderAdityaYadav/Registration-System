<h1>User Registration System 🔐</h1>

<p>
A full-stack <strong>User Registration System</strong> that allows users to
<strong>sign up, log in, view their profile, and log out</strong>.
The system is built using modern web technologies with a focus on
<strong>security, scalability, and clean architecture</strong>.
</p>

<hr />

<h2>📌 Project Description</h2>

<p>
This project demonstrates a complete authentication flow including user
registration, login, session handling, protected routes, and profile viewing.
Passwords are securely hashed, and authentication is managed using JWT tokens
stored in HTTP-only cookies.
</p>

<hr />

<h2>🛠 Technologies Used</h2>

<h3>Frontend</h3>
<ul>
  <li>React (Vite)</li>
  <li>Tailwind CSS</li>
  <li>JavaScript (ES6+)</li>
  <li>Axios</li>
  <li>React Router DOM</li>
</ul>

<h3>Backend</h3>
<ul>
  <li>Node.js</li>
  <li>Express.js</li>
  <li>MongoDB</li>
  <li>Mongoose</li>
  <li>JWT (JSON Web Token)</li>
  <li>bcryptjs</li>
  <li>cookie-parser</li>
  <li>cors</li>
</ul>

<hr />

<h2>📂 Database Setup</h2>

<p>
MongoDB is used to store user information. The user schema includes the following fields:
</p>

<ul>
  <li>Name</li>
  <li>Email (unique)</li>
  <li>Password (hashed)</li>
  <li>Gender</li>
  <li>Created and updated timestamps</li>
</ul>

<p>
Passwords are securely hashed using <strong>bcrypt</strong> before storing them in the database.
</p>

<hr />

<h2>🔐 Backend API Endpoints</h2>

<table border="1" cellpadding="8" cellspacing="0">
  <tr>
    <th>Method</th>
    <th>Endpoint</th>
    <th>Description</th>
  </tr>
  <tr>
    <td>POST</td>
    <td>/auth/signup</td>
    <td>User registration</td>
  </tr>
  <tr>
    <td>POST</td>
    <td>/auth/login</td>
    <td>User login</td>
  </tr>
  <tr>
    <td>GET</td>
    <td>/auth/me</td>
    <td>Fetch logged-in user profile</td>
  </tr>
  <tr>
    <td>POST</td>
    <td>/auth/logout</td>
    <td>User logout</td>
  </tr>
</table>

<hr />

<h2>🖥 Frontend Features</h2>

<ul>
  <li>User Registration Form</li>
  <li>User Login Form</li>
  <li>Profile Page (Protected)</li>
  <li>Authentication-aware Navbar</li>
  <li>Form validation and error handling</li>
  <li>Responsive UI using Tailwind CSS</li>
</ul>

<hr />

<h2>🔑 Authentication Flow</h2>

<ul>
  <li>User registers or logs in</li>
  <li>JWT token is generated on the backend</li>
  <li>Token is stored in an HTTP-only cookie</li>
  <li>Protected routes verify the token</li>
  <li>User session persists on page refresh</li>
  <li>Logout clears the authentication cookie</li>
</ul>

<hr />

<h2>🔒 Security Measures</h2>

<ul>
  <li>Password hashing using bcrypt</li>
  <li>JWT-based authentication</li>
  <li>HTTP-only cookies for token storage</li>
  <li>Server-side input validation</li>
  <li>Protected API routes using middleware</li>
  <li>CORS configured with credentials</li>
</ul>

<hr />

<h2>⚙️ Environment Variables</h2>

<p>Create a <code>.env</code> file in the backend directory:</p>

<pre>
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET_KEY=your_secret_key
FRONTEND_URL=http://localhost:5173
NODE_ENV=development
</pre>

<hr />

<h2>▶️ How to Run the Project</h2>

<h3>Backend</h3>
<pre>
cd backend
npm install
npm run dev
</pre>

<h3>Frontend</h3>
<pre>
cd frontend
npm install
npm run dev
</pre>

<hr />

<h2>🧪 Testing</h2>

<ul>
  <li>API endpoints tested using Postman</li>
  <li>Manual testing using browser and DevTools</li>
  <li>Edge cases handled (invalid login, duplicate email, unauthorized access)</li>
</ul>

<hr />

<h2>🚀 Future Enhancements</h2>

<ul>
  <li>Refresh token implementation</li>
  <li>Role-based authentication</li>
  <li>Email verification</li>
  <li>Password reset functionality</li>
  <li>Cloud deployment</li>
</ul>

<hr />

<h2>👨‍💻 Author</h2>

<p>
<strong>Aditya Yadav</strong><br />
B.Tech Student | Full-Stack Developer<br />
Tech Stack: MERN, React, Node.js, MongoDB
</p>
