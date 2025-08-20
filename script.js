// Global Variables
let currentUser = null
let currentRole = null
let currentBookingStep = 1
let selectedDoctor = null
let selectedTimeSlot = null
let selectedDate = null
let currentAppointment = null

// Sample Data
const departments = [
  {
    id: 1,
    name: "Cardiology",
    description: "Heart and cardiovascular system care",
    icon: "fas fa-heartbeat",
    color: "#e74c3c",
    doctorCount: 5,
    availableSlots: 25,
  },
  {
    id: 2,
    name: "Dermatology",
    description: "Skin, hair, and nail treatments",
    icon: "fas fa-hand-holding-medical",
    color: "#f39c12",
    doctorCount: 3,
    availableSlots: 18,
  },
  {
    id: 3,
    name: "Neurology",
    description: "Brain and nervous system disorders",
    icon: "fas fa-brain",
    color: "#9b59b6",
    doctorCount: 4,
    availableSlots: 20,
  },
  {
    id: 4,
    name: "Orthopedics",
    description: "Bone, joint, and muscle care",
    icon: "fas fa-bone",
    color: "#3498db",
    doctorCount: 6,
    availableSlots: 30,
  },
  {
    id: 5,
    name: "Pediatrics",
    description: "Healthcare for infants, children, and adolescents",
    icon: "fas fa-baby",
    color: "#2ecc71",
    doctorCount: 4,
    availableSlots: 22,
  },
  {
    id: 6,
    name: "Psychiatry",
    description: "Mental health and behavioral disorders",
    icon: "fas fa-head-side-virus",
    color: "#1abc9c",
    doctorCount: 3,
    availableSlots: 15,
  },
]

const doctors = [
  {
    id: 1,
    name: "Dr. Sarah Johnson",
    specialization: "Cardiology",
    departmentId: 1,
    experience: 12,
    rating: 4.8,
    consultationFee: 150,
    bio: "Specialized in interventional cardiology with extensive experience in cardiac procedures.",
    availability: ["09:00", "10:00", "11:00", "14:00", "15:00", "16:00"],
    reviews: 245,
  },
  {
    id: 2,
    name: "Dr. Michael Chen",
    specialization: "Dermatology",
    departmentId: 2,
    experience: 8,
    rating: 4.9,
    consultationFee: 120,
    bio: "Expert in cosmetic and medical dermatology with focus on skin cancer prevention.",
    availability: ["09:00", "10:00", "11:00", "14:00", "15:00"],
    reviews: 189,
  },
  {
    id: 3,
    name: "Dr. Emily Rodriguez",
    specialization: "Neurology",
    departmentId: 3,
    experience: 15,
    rating: 4.7,
    consultationFee: 180,
    bio: "Neurologist specializing in epilepsy, stroke, and neurodegenerative diseases.",
    availability: ["08:00", "09:00", "10:00", "14:00", "15:00", "16:00"],
    reviews: 312,
  },
  {
    id: 4,
    name: "Dr. James Wilson",
    specialization: "Orthopedics",
    departmentId: 4,
    experience: 10,
    rating: 4.6,
    consultationFee: 140,
    bio: "Orthopedic surgeon with expertise in sports medicine and joint replacement.",
    availability: ["09:00", "10:00", "11:00", "13:00", "14:00", "15:00"],
    reviews: 198,
  },
  {
    id: 5,
    name: "Dr. Lisa Thompson",
    specialization: "Pediatrics",
    departmentId: 5,
    experience: 9,
    rating: 4.9,
    consultationFee: 100,
    bio: "Pediatrician dedicated to providing comprehensive care for children of all ages.",
    availability: ["08:00", "09:00", "10:00", "11:00", "14:00", "15:00"],
    reviews: 267,
  },
  {
    id: 6,
    name: "Dr. Robert Davis",
    specialization: "Psychiatry",
    departmentId: 6,
    experience: 14,
    rating: 4.8,
    consultationFee: 160,
    bio: "Psychiatrist specializing in anxiety, depression, and cognitive behavioral therapy.",
    availability: ["09:00", "10:00", "11:00", "14:00", "15:00"],
    reviews: 156,
  },
]

// Initialize the application
document.addEventListener("DOMContentLoaded", () => {
  initializeApp()
})

// Update the initializeApp function to properly initialize all components
function initializeApp() {
  // Check if user is already logged in
  const savedUser = localStorage.getItem("currentUser")
  const savedRole = localStorage.getItem("currentRole")

  if (savedUser && savedRole) {
    currentUser = JSON.parse(savedUser)
    currentRole = savedRole
    showDashboard(currentRole)
  } else {
    showPage("landing-page")
  }

  // Initialize form handlers
  initializeFormHandlers()

  // Initialize file upload functionality
  setTimeout(() => {
    initializeFileUpload()
  }, 500)

  // Set minimum date for appointment booking
  const today = new Date().toISOString().split("T")[0]
  const appointmentDateInput = document.getElementById("appointment-date")
  if (appointmentDateInput) {
    appointmentDateInput.min = today
  }

  // Set minimum date for record date
  const recordDateInput = document.getElementById("record-date")
  if (recordDateInput) {
    recordDateInput.max = today // Can't upload future records
  }
}

// Fix the handleAuthSubmit function - replace the existing function with this corrected version:
function handleAuthSubmit(e) {
  e.preventDefault()
  console.log("Form submitted") // Debug log

  // Check which tab is active to determine if it's login or signup
  const signupFields = document.getElementById("signup-fields")
  const isSignup = signupFields && !signupFields.classList.contains("hidden")

  console.log("Is signup:", isSignup) // Debug log

  if (isSignup) {
    handleSignup()
  } else {
    handleLogin()
  }
}

// Fix the handleLogin function - replace the existing function:
function handleLogin() {
  console.log("Handling login") // Debug log

  const emailInput = document.getElementById("login-email")
  const passwordInput = document.getElementById("login-password")

  if (!emailInput || !passwordInput) {
    console.error("Login inputs not found")
    showToast("Login form not found", "error")
    return
  }

  const email = emailInput.value.trim()
  const password = passwordInput.value.trim()

  console.log("Email:", email, "Password:", password) // Debug log

  // Basic validation
  if (!email || !password) {
    showToast("Please fill in all fields", "error")
    return
  }

  // For demo purposes, accept any email/password combination
  if (email && password) {
    // Create user object based on role
    currentUser = {
      id: Date.now(),
      email: email,
      name: email.split("@")[0].charAt(0).toUpperCase() + email.split("@")[0].slice(1),
      role: currentRole,
    }

    // Add role-specific data for demo
    if (currentRole === "doctor") {
      currentUser.specialization = "General Medicine"
      currentUser.licenseNumber = "DOC" + Date.now()
    } else if (currentRole === "patient") {
      currentUser.patientId = "P" + Date.now()
    }

    // Save to localStorage
    localStorage.setItem("currentUser", JSON.stringify(currentUser))
    localStorage.setItem("currentRole", currentRole)

    console.log("User created:", currentUser) // Debug log

    // Hide auth section and show dashboard
    hideAuth()
    showDashboard(currentRole)
    showToast("Login successful!", "success")
  } else {
    showToast("Invalid credentials", "error")
  }
}

// Fix the initializeFormHandlers function - replace the existing function:
function initializeFormHandlers() {
  console.log("Initializing form handlers") // Debug log

  // Auth form handler - make sure it's properly attached
  const authForm = document.getElementById("auth-form")
  if (authForm) {
    console.log("Auth form found, attaching handler") // Debug log

    // Remove any existing event listeners
    authForm.removeEventListener("submit", handleAuthSubmit)
    // Add the event listener
    authForm.addEventListener("submit", handleAuthSubmit)

    console.log("Form handler attached") // Debug log
  } else {
    console.error("Auth form not found") // Debug log
  }

  // Card number formatting
  const cardNumberInput = document.getElementById("card-number")
  if (cardNumberInput) {
    cardNumberInput.addEventListener("input", formatCardNumber)
  }

  // Expiry date formatting
  const expiryDateInput = document.getElementById("expiry-date")
  if (expiryDateInput) {
    expiryDateInput.addEventListener("input", formatExpiryDate)
  }
}

// Page Navigation
function showPage(pageId) {
  // Hide all pages
  const pages = document.querySelectorAll(".page")
  pages.forEach((page) => page.classList.remove("active"))

  // Show selected page
  const targetPage = document.getElementById(pageId)
  if (targetPage) {
    targetPage.classList.add("active")
  }
}

function loadReceptionistDashboard() {
  // Placeholder function for receptionist dashboard loading
  console.log("Loading receptionist dashboard...")
}

function showDashboard(role) {
  switch (role) {
    case "patient":
      showPage("patient-dashboard")
      loadPatientDashboard()
      break
    case "doctor":
      showPage("doctor-dashboard")
      loadDoctorDashboard()
      break
    case "receptionist":
      showPage("receptionist-dashboard")
      loadReceptionistDashboard()
      break
    default:
      showPage("landing-page")
  }
}

// Fix the showAuth function to ensure proper form setup:
function showAuth(role) {
  console.log("Showing auth for role:", role) // Debug log

  currentRole = role
  const authSection = document.getElementById("auth-section")
  const authTitle = document.getElementById("auth-title")
  const signupTab = document.getElementById("signup-tab")
  const patientFields = document.getElementById("patient-fields")
  const doctorFields = document.getElementById("doctor-fields")

  if (!authSection) {
    console.error("Auth section not found")
    return
  }

  authSection.classList.remove("hidden")

  // Update title and show/hide signup tab
  switch (role) {
    case "patient":
      if (authTitle) authTitle.textContent = "Patient Authentication"
      if (signupTab) signupTab.style.display = "block"
      if (patientFields) patientFields.classList.remove("hidden")
      if (doctorFields) doctorFields.classList.add("hidden")
      break
    case "doctor":
      if (authTitle) authTitle.textContent = "Doctor Authentication"
      if (signupTab) signupTab.style.display = "block"
      if (patientFields) patientFields.classList.add("hidden")
      if (doctorFields) doctorFields.classList.remove("hidden")
      break
    case "receptionist":
      if (authTitle) authTitle.textContent = "Receptionist Login"
      if (signupTab) signupTab.style.display = "none"
      if (patientFields) patientFields.classList.add("hidden")
      if (doctorFields) doctorFields.classList.add("hidden")
      switchTab("login")
      break
  }

  // Ensure form handlers are attached after a short delay
  setTimeout(() => {
    initializeFormHandlers()
  }, 100)
}

function hideAuth() {
  const authSection = document.getElementById("auth-section")
  authSection.classList.add("hidden")
  resetAuthForm()
}

// Fix the authentication tab switching
function switchTab(tab) {
  const loginFields = document.getElementById("login-fields")
  const signupFields = document.getElementById("signup-fields")
  const submitText = document.getElementById("submit-text")
  const tabButtons = document.querySelectorAll(".tab-btn")

  // Update tab buttons
  tabButtons.forEach((btn) => btn.classList.remove("active"))

  if (tab === "login") {
    tabButtons[0].classList.add("active")
    loginFields.classList.remove("hidden")
    signupFields.classList.add("hidden")
    submitText.textContent = "Login"
  } else {
    tabButtons[1].classList.add("active")
    loginFields.classList.add("hidden")
    signupFields.classList.remove("hidden")
    submitText.textContent = "Sign Up"
  }
}

// Fix the handleSignup function - replace the existing function:
function handleSignup() {
  const name = document.getElementById("signup-name").value.trim()
  const email = document.getElementById("signup-email").value.trim()
  const password = document.getElementById("signup-password").value.trim()
  const phone = document.getElementById("signup-phone").value.trim()

  // Basic validation
  if (!name || !email || !password || !phone) {
    showToast("Please fill in all required fields", "error")
    return
  }

  // Role-specific validation
  let isValid = true

  if (currentRole === "patient") {
    const dob = document.getElementById("date-of-birth").value
    if (!dob) {
      isValid = false
      showToast("Please enter your date of birth", "error")
      return
    }
  } else if (currentRole === "doctor") {
    const license = document.getElementById("license-number").value.trim()
    const specialization = document.getElementById("specialization").value
    const experience = document.getElementById("experience").value
    const fee = document.getElementById("consultation-fee").value

    if (!license || !specialization || !experience || !fee) {
      isValid = false
      showToast("Please fill in all doctor-specific fields", "error")
      return
    }
  }

  if (isValid) {
    // Create user object
    currentUser = {
      id: Date.now(),
      name: name,
      email: email,
      phone: phone,
      role: currentRole,
    }

    // Add role-specific data
    if (currentRole === "patient") {
      currentUser.dateOfBirth = document.getElementById("date-of-birth").value
      currentUser.patientId = document.getElementById("patient-id").value || `P${Date.now()}`
    } else if (currentRole === "doctor") {
      currentUser.licenseNumber = document.getElementById("license-number").value
      currentUser.specialization = document.getElementById("specialization").value
      currentUser.experience = document.getElementById("experience").value
      currentUser.consultationFee = document.getElementById("consultation-fee").value
    }

    // Save to localStorage
    localStorage.setItem("currentUser", JSON.stringify(currentUser))
    localStorage.setItem("currentRole", currentRole)

    // Hide auth section and show dashboard
    hideAuth()
    showDashboard(currentRole)
    showToast("Account created successfully!", "success")
  }
}

function resetAuthForm() {
  const authForm = document.getElementById("auth-form")
  if (authForm) {
    authForm.reset()
  }
  switchTab("login")
}

// Ensure proper cleanup on logout
function logout() {
  // Clear all user-specific data
  localStorage.removeItem("currentUser")
  localStorage.removeItem("currentRole")

  // Reset global variables
  currentUser = null
  currentRole = null
  selectedDoctor = null
  selectedTimeSlot = null
  selectedDate = null
  currentAppointment = null
  currentBookingStep = 1

  // Clear any active modals
  const modals = document.querySelectorAll(".modal")
  modals.forEach((modal) => modal.classList.remove("active"))

  // Show landing page
  showPage("landing-page")
  showToast("Logged out successfully", "info")
}

// Patient Dashboard Functions
function loadPatientDashboard() {
  const patientName = document.getElementById("patient-name")
  if (patientName && currentUser) {
    patientName.textContent = `Welcome, ${currentUser.name}`
  }

  loadPatientStats()
  loadDepartments()
  loadPatientAppointments()
  loadPatientRecords()
  loadPatientNotifications()
}

// Fix the loadPatientStats function to include uploaded records
function loadPatientStats() {
  const appointments = getPatientAppointments()
  const records = getPatientRecords()
  const uploadedRecords = JSON.parse(localStorage.getItem("uploadedRecords") || "[]").filter(
    (record) => record.patientId === currentUser.id,
  )
  const notifications = getPatientNotifications()

  // Update stats including uploaded records
  const totalRecords = records.length + uploadedRecords.length

  document.getElementById("upcoming-appointments").textContent = appointments.filter(
    (apt) => apt.status === "confirmed",
  ).length
  document.getElementById("total-records").textContent = totalRecords
  document.getElementById("unread-notifications").textContent = notifications.filter((n) => !n.read).length

  loadRecentActivity()
}

// Update loadRecentActivity to include upload activities
function loadRecentActivity() {
  const activityList = document.getElementById("recent-activity-list")
  const appointments = getPatientAppointments()
  const records = getPatientRecords()
  const uploadedRecords = JSON.parse(localStorage.getItem("uploadedRecords") || "[]").filter(
    (record) => record.patientId === currentUser.id,
  )

  const activities = []

  // Add recent appointments
  appointments.slice(0, 2).forEach((apt) => {
    activities.push({
      type: "appointment",
      message: `Appointment with ${apt.doctorName} scheduled for ${formatDate(apt.date)}`,
      date: apt.createdAt,
    })
  })

  // Add recent records
  records.slice(0, 2).forEach((record) => {
    activities.push({
      type: "record",
      message: `New medical record: ${record.title}`,
      date: record.date,
    })
  })

  // Add recent uploads
  uploadedRecords.slice(0, 2).forEach((record) => {
    activities.push({
      type: "upload",
      message: `Uploaded: ${record.title}`,
      date: record.uploadedAt,
    })
  })

  // Sort by date
  activities.sort((a, b) => new Date(b.date) - new Date(a.date))

  if (activities.length === 0) {
    activityList.innerHTML = '<p class="no-data">No recent activity</p>'
  } else {
    activityList.innerHTML = activities
      .slice(0, 5) // Show only 5 most recent
      .map(
        (activity) => `
            <div class="activity-item">
                <i class="fas ${
                  activity.type === "appointment"
                    ? "fa-calendar-check"
                    : activity.type === "upload"
                      ? "fa-upload"
                      : "fa-file-medical"
                }"></i>
                <div class="activity-content">
                    <p>${activity.message}</p>
                    <small>${formatDate(activity.date)}</small>
                </div>
            </div>
        `,
      )
      .join("")
  }
}

// Fix the showPatientSection function to properly handle all sections
function showPatientSection(section) {
  // Update navigation
  const navLinks = document.querySelectorAll("#patient-dashboard .nav-link")
  navLinks.forEach((link) => link.classList.remove("active"))

  // Find the clicked link and make it active
  const clickedLink = Array.from(navLinks).find(
    (link) => link.getAttribute("onclick") && link.getAttribute("onclick").includes(`'${section}'`),
  )
  if (clickedLink) {
    clickedLink.classList.add("active")
  }

  // Show section
  const sections = document.querySelectorAll("#patient-dashboard .content-section")
  sections.forEach((sec) => sec.classList.remove("active"))
  document.getElementById(`patient-${section}`).classList.add("active")

  // Load section-specific data
  switch (section) {
    case "overview":
      loadPatientStats()
      break
    case "departments":
      loadDepartments()
      break
    case "appointments":
      loadPatientAppointments()
      break
    case "records":
      loadPatientRecords()
      break
    case "upload":
      loadUploadedRecords()
      setTimeout(() => {
        initializeFileUpload()
      }, 100)
      break
    case "notifications":
      loadPatientNotifications()
      break
  }
}

function loadDepartments() {
  const departmentsGrid = document.getElementById("departments-grid")

  departmentsGrid.innerHTML = departments
    .map(
      (dept) => `
        <div class="department-card" onclick="selectDepartment(${dept.id})">
            <div class="department-header">
                <div class="department-icon" style="background: ${dept.color}">
                    <i class="${dept.icon}"></i>
                </div>
                <div class="department-info">
                    <h3>${dept.name}</h3>
                    <p>${dept.description}</p>
                </div>
            </div>
            <div class="department-stats">
                <div class="department-stat">
                    <span>${dept.doctorCount}</span>
                    <small>Doctors</small>
                </div>
                <div class="department-stat">
                    <span>${dept.availableSlots}</span>
                    <small>Available Slots</small>
                </div>
            </div>
        </div>
    `,
    )
    .join("")
}

function selectDepartment(departmentId) {
  const department = departments.find((d) => d.id === departmentId)
  const departmentDoctors = doctors.filter((d) => d.departmentId === departmentId)

  openBookingModal()
  loadDoctorsForBooking(departmentDoctors, department.name)
}

function loadPatientAppointments() {
  const appointmentsList = document.getElementById("appointments-list")
  const appointments = getPatientAppointments()

  if (appointments.length === 0) {
    appointmentsList.innerHTML = '<p class="no-data">No appointments found</p>'
    return
  }

  appointmentsList.innerHTML = appointments
    .map(
      (appointment) => `
        <div class="appointment-card">
            <div class="appointment-header">
                <div class="appointment-info">
                    <h4>${appointment.doctorName}</h4>
                    <p>${appointment.department}</p>
                </div>
                <span class="appointment-status status-${appointment.status}">${appointment.status}</span>
            </div>
            <div class="appointment-details">
                <div class="appointment-detail">
                    <i class="fas fa-calendar"></i>
                    <span>${formatDate(appointment.date)}</span>
                </div>
                <div class="appointment-detail">
                    <i class="fas fa-clock"></i>
                    <span>${appointment.time}</span>
                </div>
                <div class="appointment-detail">
                    <i class="fas fa-dollar-sign"></i>
                    <span>$${appointment.fee}</span>
                </div>
            </div>
            <div class="appointment-actions">
                <button class="btn btn-primary" onclick="viewAppointmentDetails(${appointment.id})">
                    <i class="fas fa-eye"></i> View Details
                </button>
                ${
                  appointment.status === "confirmed"
                    ? `
                    <button class="btn btn-danger" onclick="cancelAppointment(${appointment.id})">
                        <i class="fas fa-times"></i> Cancel
                    </button>
                `
                    : ""
                }
            </div>
        </div>
    `,
    )
    .join("")
}

function loadPatientRecords() {
  const recordsList = document.getElementById("records-list")
  const records = getPatientRecords()

  if (records.length === 0) {
    recordsList.innerHTML = '<p class="no-data">No medical records found</p>'
    return
  }

  recordsList.innerHTML = records
    .map(
      (record) => `
        <div class="record-card">
            <div class="record-header">
                <div class="record-info">
                    <h4>${record.title}</h4>
                    <p>Dr. ${record.doctorName} - ${record.department}</p>
                    ${record.isUploaded ? '<span class="record-type-icon record-type-other"><i class="fas fa-upload"></i> Self-uploaded</span>' : ""}
                </div>
                <span class="record-date">${formatDate(record.date)}</span>
            </div>
            <div class="record-content">
                <p><strong>Diagnosis:</strong> ${record.diagnosis}</p>
                <p><strong>Treatment:</strong> ${record.treatment}</p>
                ${record.prescription ? `<p><strong>Prescription:</strong> ${record.prescription}</p>` : ""}
                ${
                  record.uploadedFiles && record.uploadedFiles.length > 0
                    ? `
                    <div class="uploaded-files-preview">
                        <strong>Uploaded Files:</strong>
                        <div class="uploaded-files-tags">
                            ${record.uploadedFiles
                              .map(
                                (file) => `
                                <span class="uploaded-file-tag">
                                    <i class="${getFileIcon(getFileType(file.name))}"></i>
                                    ${file.name}
                                </span>
                            `,
                              )
                              .join("")}
                        </div>
                    </div>
                `
                    : ""
                }
            </div>
            <div class="record-actions">
                <button class="btn btn-primary" onclick="downloadRecord(${record.id})">
                    <i class="fas fa-download"></i> Download
                </button>
                <button class="btn btn-secondary" onclick="shareRecord(${record.id})">
                    <i class="fas fa-share"></i> Share
                </button>
                ${
                  record.isUploaded
                    ? `
                    <button class="btn btn-warning" onclick="editUploadedRecord(${record.id})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                `
                    : ""
                }
            </div>
        </div>
    `,
    )
    .join("")
}

function loadPatientNotifications() {
  const notificationsList = document.getElementById("notifications-list")
  const notifications = getPatientNotifications()

  if (notifications.length === 0) {
    notificationsList.innerHTML = '<p class="no-data">No notifications found</p>'
    return
  }

  notificationsList.innerHTML = notifications
    .map(
      (notification) => `
        <div class="notification-card ${!notification.read ? "unread" : ""}">
            <div class="notification-header">
                <div class="notification-info">
                    <h4>${notification.title}</h4>
                    <p>${notification.message}</p>
                </div>
                <span class="notification-date">${formatDate(notification.date)}</span>
            </div>
            ${
              !notification.read
                ? `
                <div class="notification-actions">
                    <button class="btn btn-primary" onclick="markNotificationRead(${notification.id})">
                        <i class="fas fa-check"></i> Mark as Read
                    </button>
                </div>
            `
                : ""
            }
        </div>
    `,
    )
    .join("")
}

// Doctor Dashboard Functions
function loadDoctorDashboard() {
  const doctorName = document.getElementById("doctor-name")
  if (doctorName && currentUser) {
    doctorName.textContent = `Welcome, Dr. ${currentUser.name}`
  }

  loadDoctorStats()
  loadDoctorAppointments()
  loadDoctorPatients()
  loadDoctorSchedule()
  loadDoctorPayments()
}

function loadDoctorStats() {
  const appointments = getDoctorAppointments()
  const today = new Date().toDateString()
  const todayAppointments = appointments.filter((apt) => new Date(apt.date).toDateString() === today)
  const patients = getDoctorPatients()
  const monthlyEarnings = calculateMonthlyEarnings()

  document.getElementById("today-appointments").textContent = todayAppointments.length
  document.getElementById("total-patients").textContent = patients.length
  document.getElementById("monthly-earnings").textContent = `$${monthlyEarnings}`
}

function showDoctorSection(section) {
  // Update navigation
  const navLinks = document.querySelectorAll("#doctor-dashboard .nav-link")
  navLinks.forEach((link) => link.classList.remove("active"))
  event.target.classList.add("active")

  // Show section
  const sections = document.querySelectorAll("#doctor-dashboard .content-section")
  sections.forEach((sec) => sec.classList.remove("active"))
  document.getElementById(`doctor-${section}`).classList.add("active")

  // Load section-specific data
  switch (section) {
    case "appointments":
      loadDoctorAppointments()
      break
    case "patients":
      loadDoctorPatients()
      break
    case "schedule":
      loadDoctorSchedule()
      break
    case "payments":
      loadDoctorPayments()
      break
  }
}

function loadDoctorAppointments() {
  const appointmentsList = document.getElementById("doctor-appointments-list")
  const appointments = getDoctorAppointments()

  if (appointments.length === 0) {
    appointmentsList.innerHTML = '<p class="no-data">No appointments found</p>'
    return
  }

  appointmentsList.innerHTML = appointments
    .map(
      (appointment) => `
        <div class="appointment-card">
            <div class="appointment-header">
                <div class="appointment-info">
                    <h4>${appointment.patientName}</h4>
                    <p>${appointment.reason || "General consultation"}</p>
                </div>
                <span class="appointment-status status-${appointment.status}">${appointment.status}</span>
            </div>
            <div class="appointment-details">
                <div class="appointment-detail">
                    <i class="fas fa-calendar"></i>
                    <span>${formatDate(appointment.date)}</span>
                </div>
                <div class="appointment-detail">
                    <i class="fas fa-clock"></i>
                    <span>${appointment.time}</span>
                </div>
                <div class="appointment-detail">
                    <i class="fas fa-user"></i>
                    <span>Patient ID: ${appointment.patientId}</span>
                </div>
            </div>
            <div class="appointment-actions">
                <button class="btn btn-primary" onclick="viewPatientHistory(${appointment.patientId})">
                    <i class="fas fa-history"></i> View History
                </button>
                ${
                  appointment.status === "confirmed"
                    ? `
                    <button class="btn btn-success" onclick="startConsultation(${appointment.id})">
                        <i class="fas fa-play"></i> Start
                    </button>
                `
                    : ""
                }
                ${
                  appointment.status === "in-progress"
                    ? `
                    <button class="btn btn-warning" onclick="addPrescription(${appointment.id})">
                        <i class="fas fa-prescription"></i> Add Prescription
                    </button>
                    <button class="btn btn-success" onclick="completeAppointment(${appointment.id})">
                        <i class="fas fa-check"></i> Complete
                    </button>
                `
                    : ""
                }
            </div>
        </div>
    `,
    )
    .join("")
}

function filterDoctorAppointments() {
  const filter = document.getElementById("appointment-filter").value
  const appointments = getDoctorAppointments()
  let filteredAppointments = appointments

  switch (filter) {
    case "today":
      const today = new Date().toDateString()
      filteredAppointments = appointments.filter((apt) => new Date(apt.date).toDateString() === today)
      break
    case "upcoming":
      const now = new Date()
      filteredAppointments = appointments.filter((apt) => new Date(apt.date) > now)
      break
    case "completed":
      filteredAppointments = appointments.filter((apt) => apt.status === "completed")
      break
  }

  // Update the display with filtered appointments
  const appointmentsList = document.getElementById("doctor-appointments-list")
  if (filteredAppointments.length === 0) {
    appointmentsList.innerHTML = '<p class="no-data">No appointments found for this filter</p>'
    return
  }

  appointmentsList.innerHTML = filteredAppointments
    .map(
      (appointment) => `
        <div class="appointment-card">
            <div class="appointment-header">
                <div class="appointment-info">
                    <h4>${appointment.patientName}</h4>
                    <p>${appointment.reason || "General consultation"}</p>
                </div>
                <span class="appointment-status status-${appointment.status}">${appointment.status}</span>
            </div>
            <div class="appointment-details">
                <div class="appointment-detail">
                    <i class="fas fa-calendar"></i>
                    <span>${formatDate(appointment.date)}</span>
                </div>
                <div class="appointment-detail">
                    <i class="fas fa-clock"></i>
                    <span>${appointment.time}</span>
                </div>
                <div class="appointment-detail">
                    <i class="fas fa-user"></i>
                    <span>Patient ID: ${appointment.patientId}</span>
                </div>
            </div>
            <div class="appointment-actions">
                <button class="btn btn-primary" onclick="viewPatientHistory(${appointment.patientId})">
                    <i class="fas fa-history"></i> View History
                </button>
                ${
                  appointment.status === "confirmed"
                    ? `
                    <button class="btn btn-success" onclick="startConsultation(${appointment.id})">
                        <i class="fas fa-play"></i> Start
                    </button>
                `
                    : ""
                }
                ${
                  appointment.status === "in-progress"
                    ? `
                    <button class="btn btn-warning" onclick="addPrescription(${appointment.id})">
                        <i class="fas fa-prescription"></i> Add Prescription
                    </button>
                    <button class="btn btn-success" onclick="completeAppointment(${appointment.id})">
                        <i class="fas fa-check"></i> Complete
                    </button>
                `
                    : ""
                }
            </div>
        </div>
    `,
    )
    .join("")
}

// Booking Modal Functions
function openBookingModal() {
  const modal = document.getElementById("booking-modal")
  modal.classList.add("active")
  currentBookingStep = 1
  updateBookingStep()
}

// Ensure all modal close functions work properly
function closeModal(modalId) {
  const modal = document.getElementById(modalId)
  if (modal) {
    modal.classList.remove("active")

    if (modalId === "booking-modal") {
      resetBookingModal()
    }
  }
}

// Add click outside modal to close
document.addEventListener("click", (e) => {
  if (e.target.classList.contains("modal")) {
    closeModal(e.target.id)
  }
})

function resetBookingModal() {
  currentBookingStep = 1
  selectedDoctor = null
  selectedTimeSlot = null
  selectedDate = null
  updateBookingStep()
}

function updateBookingStep() {
  // Hide all steps
  const steps = document.querySelectorAll(".booking-step")
  steps.forEach((step) => step.classList.remove("active"))

  // Show current step
  document.getElementById(`booking-step-${currentBookingStep}`).classList.add("active")

  // Update buttons
  const backBtn = document.getElementById("booking-back-btn")
  const nextBtn = document.getElementById("booking-next-btn")

  backBtn.style.display = currentBookingStep > 1 ? "block" : "none"

  if (currentBookingStep === 4) {
    nextBtn.innerHTML = '<i class="fas fa-credit-card"></i> Pay & Book'
  } else {
    nextBtn.innerHTML = 'Next <i class="fas fa-arrow-right"></i>'
  }
}

// Update nextBookingStep with better validation
function nextBookingStep() {
  if (currentBookingStep === 1 && !selectedDoctor) {
    showToast("Please select a doctor", "warning")
    return
  }

  if (currentBookingStep === 2 && (!selectedDate || !selectedTimeSlot)) {
    showToast("Please select date and time", "warning")
    return
  }

  if (currentBookingStep === 3) {
    const reason = document.getElementById("appointment-reason").value.trim()
    if (!reason) {
      showToast("Please provide a reason for your visit", "warning")
      document.getElementById("appointment-reason").focus()
      return
    }
    loadBookingSummary()
  }

  if (currentBookingStep === 4) {
    if (!validatePaymentData()) {
      return
    }
    processPayment()
    return
  }

  currentBookingStep++
  updateBookingStep()
}

function previousBookingStep() {
  if (currentBookingStep > 1) {
    currentBookingStep--
    updateBookingStep()
  }
}

function loadDoctorsForBooking(departmentDoctors, departmentName) {
  const doctorsList = document.getElementById("doctors-list")

  doctorsList.innerHTML = departmentDoctors
    .map(
      (doctor) => `
        <div class="doctor-card ${selectedDoctor && selectedDoctor.id === doctor.id ? "selected" : ""}" onclick="selectDoctor(${doctor.id})">
            <div class="doctor-header">
                <div class="doctor-avatar">
                    ${doctor.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                </div>
                <div class="doctor-info">
                    <h3>${doctor.name}</h3>
                    <p class="doctor-specialization">${doctor.specialization}</p>
                    <p class="doctor-experience">${doctor.experience} years experience</p>
                </div>
            </div>
            <div class="doctor-details">
                <div class="doctor-detail">
                    <span>⭐ ${doctor.rating}</span>
                    <small>Rating</small>
                </div>
                <div class="doctor-detail">
                    <span>$${doctor.consultationFee}</span>
                    <small>Consultation Fee</small>
                </div>
                <div class="doctor-detail">
                    <span>${doctor.reviews}</span>
                    <small>Reviews</small>
                </div>
            </div>
            <p class="doctor-bio">${doctor.bio}</p>
        </div>
    `,
    )
    .join("")
}

// Fix the doctor card selection to work properly
function selectDoctor(doctorId) {
  selectedDoctor = doctors.find((d) => d.id === doctorId)

  // Update UI - find the correct card
  const doctorCards = document.querySelectorAll(".doctor-card")
  doctorCards.forEach((card) => card.classList.remove("selected"))

  // Find and select the clicked card
  const clickedCard = Array.from(doctorCards).find(
    (card) => card.getAttribute("onclick") && card.getAttribute("onclick").includes(doctorId),
  )
  if (clickedCard) {
    clickedCard.classList.add("selected")
  }

  showToast(`Selected ${selectedDoctor.name}`, "success")
}

function loadTimeSlots() {
  const selectedDateValue = document.getElementById("appointment-date").value
  if (!selectedDateValue || !selectedDoctor) return

  selectedDate = selectedDateValue
  const timeSlotsContainer = document.getElementById("time-slots")

  // Generate time slots based on doctor's availability
  const timeSlots = selectedDoctor.availability.map((time) => {
    const slotsAvailable = Math.floor(Math.random() * 10) + 1 // Random availability
    const isAvailable = slotsAvailable > 0

    return {
      time: time,
      available: isAvailable,
      slotsLeft: slotsAvailable,
    }
  })

  timeSlotsContainer.innerHTML = timeSlots
    .map(
      (slot) => `
        <div class="time-slot ${!slot.available ? "unavailable" : ""} ${selectedTimeSlot === slot.time ? "selected" : ""}" 
             onclick="${slot.available ? `selectTimeSlot('${slot.time}')` : ""}">
            <div class="time-slot-time">${slot.time}</div>
            <div class="time-slot-availability">
                ${slot.available ? `${slot.slotsLeft} slots left` : "Unavailable"}
            </div>
        </div>
    `,
    )
    .join("")
}

// Fix time slot selection
function selectTimeSlot(time) {
  selectedTimeSlot = time

  // Update UI
  const timeSlots = document.querySelectorAll(".time-slot")
  timeSlots.forEach((slot) => slot.classList.remove("selected"))

  // Find and select the clicked slot
  const clickedSlot = Array.from(timeSlots).find(
    (slot) => slot.getAttribute("onclick") && slot.getAttribute("onclick").includes(`'${time}'`),
  )
  if (clickedSlot) {
    clickedSlot.classList.add("selected")
  }

  showToast(`Selected ${time}`, "success")
}

function loadBookingSummary() {
  const summaryContent = document.getElementById("appointment-summary-content")
  const reason = document.getElementById("appointment-reason").value

  summaryContent.innerHTML = `
        <div class="booking-summary">
            <h5>Appointment Summary</h5>
            <div class="summary-item">
                <strong>Doctor:</strong> ${selectedDoctor.name}
            </div>
            <div class="summary-item">
                <strong>Specialization:</strong> ${selectedDoctor.specialization}
            </div>
            <div class="summary-item">
                <strong>Date:</strong> ${formatDate(selectedDate)}
            </div>
            <div class="summary-item">
                <strong>Time:</strong> ${selectedTimeSlot}
            </div>
            <div class="summary-item">
                <strong>Reason:</strong> ${reason}
            </div>
        </div>
    `

  // Update fee display
  document.getElementById("consultation-fee-display").textContent = `$${selectedDoctor.consultationFee}`
  document.getElementById("total-fee-display").textContent = `$${selectedDoctor.consultationFee + 5}`
}

// Add payment validation
function validatePaymentData() {
  const cardNumber = document.getElementById("card-number").value.replace(/\s/g, "")
  const expiryDate = document.getElementById("expiry-date").value
  const cvv = document.getElementById("cvv").value

  if (!cardNumber || cardNumber.length < 13) {
    showToast("Please enter a valid card number", "error")
    document.getElementById("card-number").focus()
    return false
  }

  if (!expiryDate || expiryDate.length !== 5) {
    showToast("Please enter a valid expiry date (MM/YY)", "error")
    document.getElementById("expiry-date").focus()
    return false
  }

  if (!cvv || cvv.length < 3) {
    showToast("Please enter a valid CVV", "error")
    document.getElementById("cvv").focus()
    return false
  }

  return true
}

function processPayment() {
  const cardNumber = document.getElementById("card-number").value
  const expiryDate = document.getElementById("expiry-date").value
  const cvv = document.getElementById("cvv").value

  if (!cardNumber || !expiryDate || !cvv) {
    showToast("Please fill in all payment details", "error")
    return
  }

  // Show loading
  showLoading()

  // Simulate payment processing
  setTimeout(() => {
    hideLoading()

    // Create appointment
    const appointment = {
      id: Date.now(),
      patientId: currentUser.id,
      patientName: currentUser.name,
      doctorId: selectedDoctor.id,
      doctorName: selectedDoctor.name,
      department: selectedDoctor.specialization,
      date: selectedDate,
      time: selectedTimeSlot,
      reason: document.getElementById("appointment-reason").value,
      fee: selectedDoctor.consultationFee + 5,
      status: "confirmed",
      createdAt: new Date().toISOString(),
    }

    // Save appointment
    saveAppointment(appointment)

    // Close modal and show success
    closeModal("booking-modal")
    showToast("Appointment booked successfully!", "success")

    // Refresh appointments list
    loadPatientAppointments()
    loadPatientStats()

    // Send notification
    addNotification({
      id: Date.now(),
      title: "Appointment Confirmed",
      message: `Your appointment with ${selectedDoctor.name} on ${formatDate(selectedDate)} at ${selectedTimeSlot} has been confirmed.`,
      date: new Date().toISOString(),
      read: false,
    })
  }, 2000)
}

// Data Management Functions
function getPatientAppointments() {
  const appointments = JSON.parse(localStorage.getItem("appointments") || "[]")
  return appointments.filter((apt) => apt.patientId === currentUser.id)
}

function getDoctorAppointments() {
  const appointments = JSON.parse(localStorage.getItem("appointments") || "[]")
  return appointments.filter((apt) => apt.doctorId === currentUser.id)
}

function saveAppointment(appointment) {
  const appointments = JSON.parse(localStorage.getItem("appointments") || "[]")
  appointments.push(appointment)
  localStorage.setItem("appointments", JSON.stringify(appointments))
}

function getPatientRecords() {
  const records = JSON.parse(localStorage.getItem("medicalRecords") || "[]")
  return records.filter((record) => record.patientId === currentUser.id)
}

function getPatientNotifications() {
  const notifications = JSON.parse(localStorage.getItem("notifications") || "[]")
  return notifications.filter((notification) => notification.patientId === currentUser.id)
}

function addNotification(notification) {
  const notifications = JSON.parse(localStorage.getItem("notifications") || "[]")
  notification.patientId = currentUser.id
  notifications.push(notification)
  localStorage.setItem("notifications", JSON.stringify(notifications))
}

function getDoctorPatients() {
  const appointments = getDoctorAppointments()
  const uniquePatients = [...new Set(appointments.map((apt) => apt.patientId))]
  return uniquePatients.map((patientId) => {
    const patientAppointments = appointments.filter((apt) => apt.patientId === patientId)
    return {
      id: patientId,
      name: patientAppointments[0].patientName,
      totalAppointments: patientAppointments.length,
      lastVisit: patientAppointments[patientAppointments.length - 1].date,
    }
  })
}

function calculateMonthlyEarnings() {
  const appointments = getDoctorAppointments()
  const currentMonth = new Date().getMonth()
  const currentYear = new Date().getFullYear()

  return appointments
    .filter((apt) => {
      const aptDate = new Date(apt.date)
      return aptDate.getMonth() === currentMonth && aptDate.getFullYear() === currentYear && apt.status === "completed"
    })
    .reduce((total, apt) => total + (apt.fee - 5), 0) // Subtract platform fee
}

// Doctor Action Functions
function startConsultation(appointmentId) {
  const appointments = JSON.parse(localStorage.getItem("appointments") || "[]")
  const appointmentIndex = appointments.findIndex((apt) => apt.id === appointmentId)

  if (appointmentIndex !== -1) {
    appointments[appointmentIndex].status = "in-progress"
    localStorage.setItem("appointments", JSON.stringify(appointments))

    showToast("Consultation started", "success")
    loadDoctorAppointments()
  }
}

function addPrescription(appointmentId) {
  currentAppointment = appointmentId
  const modal = document.getElementById("prescription-modal")
  modal.classList.add("active")
}

function savePrescription() {
  const diagnosis = document.getElementById("prescription-diagnosis").value
  const medications = document.getElementById("prescription-medications").value
  const instructions = document.getElementById("prescription-instructions").value
  const followupDate = document.getElementById("prescription-followup").value

  if (!diagnosis || !medications) {
    showToast("Please fill in diagnosis and medications", "error")
    return
  }

  // Get appointment details
  const appointments = JSON.parse(localStorage.getItem("appointments") || "[]")
  const appointment = appointments.find((apt) => apt.id === currentAppointment)

  if (appointment) {
    // Create medical record
    const record = {
      id: Date.now(),
      patientId: appointment.patientId,
      doctorId: currentUser.id,
      doctorName: currentUser.name,
      department: currentUser.specialization,
      appointmentId: currentAppointment,
      title: `Consultation - ${formatDate(appointment.date)}`,
      diagnosis: diagnosis,
      treatment: medications,
      prescription: medications,
      instructions: instructions,
      followupDate: followupDate,
      date: new Date().toISOString(),
    }

    // Save record
    const records = JSON.parse(localStorage.getItem("medicalRecords") || "[]")
    records.push(record)
    localStorage.setItem("medicalRecords", JSON.stringify(records))

    // Add notification for patient
    addNotification({
      id: Date.now(),
      title: "New Prescription Available",
      message: `Dr. ${currentUser.name} has uploaded your prescription and treatment notes.`,
      date: new Date().toISOString(),
      read: false,
    })

    closeModal("prescription-modal")
    showToast("Prescription saved successfully", "success")

    // Reset form
    document.getElementById("prescription-form").reset()
  }
}

function completeAppointment(appointmentId) {
  const appointments = JSON.parse(localStorage.getItem("appointments") || "[]")
  const appointmentIndex = appointments.findIndex((apt) => apt.id === appointmentId)

  if (appointmentIndex !== -1) {
    appointments[appointmentIndex].status = "completed"
    appointments[appointmentIndex].completedAt = new Date().toISOString()
    localStorage.setItem("appointments", JSON.stringify(appointments))

    // Add notification for patient
    const appointment = appointments[appointmentIndex]
    addNotification({
      id: Date.now(),
      title: "Appointment Completed",
      message: `Your appointment with Dr. ${currentUser.name} has been completed. Check your medical records for details.`,
      date: new Date().toISOString(),
      read: false,
    })

    showToast("Appointment completed", "success")
    loadDoctorAppointments()
    loadDoctorStats()
  }
}

// Patient Action Functions
function viewAppointmentDetails(appointmentId) {
  const appointments = getPatientAppointments()
  const appointment = appointments.find((apt) => apt.id === appointmentId)

  if (appointment) {
    const modal = document.getElementById("appointment-modal")
    const content = document.getElementById("appointment-details-content")

    content.innerHTML = `
            <div class="appointment-details-full">
                <h4>Appointment Details</h4>
                <div class="detail-grid">
                    <div class="detail-item">
                        <strong>Doctor:</strong> ${appointment.doctorName}
                    </div>
                    <div class="detail-item">
                        <strong>Department:</strong> ${appointment.department}
                    </div>
                    <div class="detail-item">
                        <strong>Date:</strong> ${formatDate(appointment.date)}
                    </div>
                    <div class="detail-item">
                        <strong>Time:</strong> ${appointment.time}
                    </div>
                    <div class="detail-item">
                        <strong>Status:</strong> <span class="status-${appointment.status}">${appointment.status}</span>
                    </div>
                    <div class="detail-item">
                        <strong>Fee:</strong> $${appointment.fee}
                    </div>
                    ${
                      appointment.reason
                        ? `
                        <div class="detail-item full-width">
                            <strong>Reason for Visit:</strong> ${appointment.reason}
                        </div>
                    `
                        : ""
                    }
                    ${
                      appointment.notes
                        ? `
                        <div class="detail-item full-width">
                            <strong>Doctor's Notes:</strong> ${appointment.notes}
                        </div>
                    `
                        : ""
                    }
                </div>
            </div>
        `

    modal.classList.add("active")
  }
}

function cancelAppointment(appointmentId) {
  if (confirm("Are you sure you want to cancel this appointment?")) {
    const appointments = JSON.parse(localStorage.getItem("appointments") || "[]")
    const appointmentIndex = appointments.findIndex((apt) => apt.id === appointmentId)

    if (appointmentIndex !== -1) {
      appointments[appointmentIndex].status = "cancelled"
      appointments[appointmentIndex].cancelledAt = new Date().toISOString()
      localStorage.setItem("appointments", JSON.stringify(appointments))

      showToast("Appointment cancelled successfully", "info")
      loadPatientAppointments()
      loadPatientStats()
    }
  }
}

function markNotificationRead(notificationId) {
  const notifications = JSON.parse(localStorage.getItem("notifications") || "[]")
  const notificationIndex = notifications.findIndex((n) => n.id === notificationId)

  if (notificationIndex !== -1) {
    notifications[notificationIndex].read = true
    localStorage.setItem("notifications", JSON.stringify(notifications))

    loadPatientNotifications()
    loadPatientStats()
  }
}

function downloadRecord(recordId) {
  const records = getPatientRecords()
  const record = records.find((r) => r.id === recordId)

  if (record) {
    // Create a simple text representation of the record
    const recordText = `
MEDICAL RECORD
==============

Patient: ${currentUser.name}
Doctor: Dr. ${record.doctorName}
Department: ${record.department}
Date: ${formatDate(record.date)}

DIAGNOSIS:
${record.diagnosis}

TREATMENT:
${record.treatment}

${record.prescription ? `PRESCRIPTION:\n${record.prescription}\n` : ""}
${record.instructions ? `INSTRUCTIONS:\n${record.instructions}\n` : ""}
${record.followupDate ? `FOLLOW-UP DATE: ${formatDate(record.followupDate)}\n` : ""}
        `

    // Create and download file
    const blob = new Blob([recordText], { type: "text/plain" })
    const url = window.URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `medical-record-${record.id}.txt`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    window.URL.revokeObjectURL(url)

    showToast("Record downloaded successfully", "success")
  }
}

// Utility Functions
function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  })
}

function formatCardNumber(e) {
  const value = e.target.value.replace(/\s/g, "").replace(/[^0-9]/gi, "")
  const formattedValue = value.match(/.{1,4}/g)?.join(" ") || value
  e.target.value = formattedValue
}

function formatExpiryDate(e) {
  let value = e.target.value.replace(/\D/g, "")
  if (value.length >= 2) {
    value = value.substring(0, 2) + "/" + value.substring(2, 4)
  }
  e.target.value = value
}

function showLoading() {
  const spinner = document.getElementById("loading-spinner")
  spinner.classList.remove("hidden")
}

function hideLoading() {
  const spinner = document.getElementById("loading-spinner")
  spinner.classList.add("hidden")
}

function showToast(message, type = "info") {
  const toastContainer = document.getElementById("toast-container")
  const toast = document.createElement("div")
  toast.className = `toast ${type}`

  const icon = {
    success: "fas fa-check-circle",
    error: "fas fa-exclamation-circle",
    warning: "fas fa-exclamation-triangle",
    info: "fas fa-info-circle",
  }[type]

  toast.innerHTML = `
        <i class="${icon}"></i>
        <span>${message}</span>
    `

  toastContainer.appendChild(toast)

  // Remove toast after 5 seconds
  setTimeout(() => {
    toast.remove()
  }, 5000)
}

// Additional Doctor Functions
function loadDoctorPatients() {
  const patientsList = document.getElementById("doctor-patients-list")
  const patients = getDoctorPatients()

  if (patients.length === 0) {
    patientsList.innerHTML = '<p class="no-data">No patients found</p>'
    return
  }

  patientsList.innerHTML = patients
    .map(
      (patient) => `
        <div class="patient-card">
            <div class="patient-header">
                <div class="patient-avatar">
                    ${patient.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                </div>
                <div class="patient-info">
                    <h4>${patient.name}</h4>
                    <p>Patient ID: ${patient.id}</p>
                    <p>Total Appointments: ${patient.totalAppointments}</p>
                    <p>Last Visit: ${formatDate(patient.lastVisit)}</p>
                </div>
            </div>
            <div class="patient-actions">
                <button class="btn btn-primary" onclick="viewPatientHistory(${patient.id})">
                    <i class="fas fa-history"></i> View History
                </button>
            </div>
        </div>
    `,
    )
    .join("")
}

function loadDoctorSchedule() {
  const scheduleList = document.getElementById("doctor-schedule-list")

  // Generate sample schedule
  const schedule = [
    { day: "Monday", slots: ["09:00-12:00", "14:00-17:00"] },
    { day: "Tuesday", slots: ["09:00-12:00", "14:00-17:00"] },
    { day: "Wednesday", slots: ["09:00-12:00", "14:00-17:00"] },
    { day: "Thursday", slots: ["09:00-12:00", "14:00-17:00"] },
    { day: "Friday", slots: ["09:00-12:00", "14:00-16:00"] },
    { day: "Saturday", slots: ["09:00-13:00"] },
    { day: "Sunday", slots: ["Closed"] },
  ]

  scheduleList.innerHTML = schedule
    .map(
      (day) => `
        <div class="schedule-card">
            <div class="schedule-day">
                <h4>${day.day}</h4>
            </div>
            <div class="schedule-slots">
                ${day.slots
                  .map(
                    (slot) => `
                    <span class="schedule-slot ${slot === "Closed" ? "closed" : ""}">${slot}</span>
                `,
                  )
                  .join("")}
            </div>
        </div>
    `,
    )
    .join("")
}

function loadDoctorPayments() {
  const paymentsList = document.getElementById("doctor-payments-list")
  const appointments = getDoctorAppointments().filter((apt) => apt.status === "completed")

  if (appointments.length === 0) {
    paymentsList.innerHTML = '<p class="no-data">No payments found</p>'
    return
  }

  paymentsList.innerHTML = appointments
    .map(
      (appointment) => `
        <div class="payment-card">
            <div class="payment-header">
                <div class="payment-info">
                    <h4>${appointment.patientName}</h4>
                    <p>Appointment on ${formatDate(appointment.date)}</p>
                </div>
                <div class="payment-amount">
                    <span class="amount">$${appointment.fee - 5}</span>
                    <small>After platform fee</small>
                </div>
            </div>
            <div class="payment-details">
                <div class="payment-detail">
                    <span>Total Fee: $${appointment.fee}</span>
                </div>
                <div class="payment-detail">
                    <span>Platform Fee: $5</span>
                </div>
                <div class="payment-detail">
                    <span>Your Earning: $${appointment.fee - 5}</span>
                </div>
            </div>
        </div>
    `,
    )
    .join("")
}

function viewPatientHistory(patientId) {
  const appointments = getDoctorAppointments().filter((apt) => apt.patientId === patientId)
  const records = JSON.parse(localStorage.getItem("medicalRecords") || "[]").filter(
    (record) => record.patientId === patientId,
  )

  const modal = document.getElementById("appointment-modal")
  const content = document.getElementById("appointment-details-content")

  content.innerHTML = `
        <div class="patient-history">
            <h4>Patient History</h4>
            <div class="history-section">
                <h5>Appointments (${appointments.length})</h5>
                ${appointments
                  .map(
                    (apt) => `
                    <div class="history-item">
                        <div class="history-date">${formatDate(apt.date)} at ${apt.time}</div>
                        <div class="history-status status-${apt.status}">${apt.status}</div>
                        ${apt.reason ? `<div class="history-reason">${apt.reason}</div>` : ""}
                    </div>
                `,
                  )
                  .join("")}
            </div>
            <div class="history-section">
                <h5>Medical Records (${records.length})</h5>
                ${records
                  .map(
                    (record) => `
                    <div class="history-item">
                        <div class="history-date">${formatDate(record.date)}</div>
                        <div class="history-diagnosis"><strong>Diagnosis:</strong> ${record.diagnosis}</div>
                        <div class="history-treatment"><strong>Treatment:</strong> ${record.treatment}</div>
                    </div>
                `,
                  )
                  .join("")}
            </div>
        </div>
    `

  modal.classList.add("active")
}

// Initialize sample data for demo
function initializeSampleData() {
  // Only initialize if no data exists
  if (!localStorage.getItem("appointments")) {
    const sampleAppointments = [
      {
        id: 1,
        patientId: 1001,
        patientName: "John Doe",
        doctorId: 1,
        doctorName: "Dr. Sarah Johnson",
        department: "Cardiology",
        date: new Date(Date.now() + 86400000).toISOString(), // Tomorrow
        time: "10:00",
        reason: "Chest pain and shortness of breath",
        fee: 155,
        status: "confirmed",
        createdAt: new Date().toISOString(),
      },
    ]
    localStorage.setItem("appointments", JSON.stringify(sampleAppointments))
  }

  if (!localStorage.getItem("medicalRecords")) {
    localStorage.setItem("medicalRecords", JSON.stringify([]))
  }

  if (!localStorage.getItem("notifications")) {
    localStorage.setItem("notifications", JSON.stringify([]))
  }
}

// Call initialize sample data
initializeSampleData()

// File Upload Functions
function initializeFileUpload() {
  const fileUploadArea = document.getElementById("file-upload-area")
  const fileInput = document.getElementById("record-files")
  const uploadForm = document.getElementById("upload-form")

  if (!fileUploadArea || !fileInput || !uploadForm) return

  // Click to select files
  fileUploadArea.addEventListener("click", (e) => {
    if (e.target.closest(".file-remove")) return
    fileInput.click()
  })

  // File input change
  fileInput.addEventListener("change", handleFileSelection)

  // Drag and drop
  fileUploadArea.addEventListener("dragover", handleDragOver)
  fileUploadArea.addEventListener("dragleave", handleDragLeave)
  fileUploadArea.addEventListener("drop", handleFileDrop)

  // Form submission
  uploadForm.addEventListener("submit", handleUploadSubmit)
}

function handleFileSelection(e) {
  const files = Array.from(e.target.files)
  displayFilePreview(files)
}

function handleDragOver(e) {
  e.preventDefault()
  e.currentTarget.classList.add("dragover")
}

function handleDragLeave(e) {
  e.preventDefault()
  e.currentTarget.classList.remove("dragover")
}

function handleFileDrop(e) {
  e.preventDefault()
  e.currentTarget.classList.remove("dragover")

  const files = Array.from(e.dataTransfer.files)
  const fileInput = document.getElementById("record-files")

  // Filter allowed file types
  const allowedTypes = [".pdf", ".jpg", ".jpeg", ".png", ".doc", ".docx"]
  const validFiles = files.filter((file) => {
    const extension = "." + file.name.split(".").pop().toLowerCase()
    return allowedTypes.includes(extension)
  })

  if (validFiles.length !== files.length) {
    showToast("Some files were skipped. Only PDF, JPG, PNG, DOC, and DOCX files are allowed.", "warning")
  }

  // Update file input
  const dt = new DataTransfer()
  validFiles.forEach((file) => dt.items.add(file))
  fileInput.files = dt.files

  displayFilePreview(validFiles)
}

function displayFilePreview(files) {
  const filePreview = document.getElementById("file-preview")
  const uploadPlaceholder = document.querySelector(".upload-placeholder")

  if (files.length === 0) {
    filePreview.classList.remove("has-files")
    uploadPlaceholder.style.display = "flex"
    return
  }

  uploadPlaceholder.style.display = "none"
  filePreview.classList.add("has-files")

  filePreview.innerHTML = Array.from(files)
    .map((file, index) => {
      const fileSize = formatFileSize(file.size)
      const fileType = getFileType(file.name)
      const fileIcon = getFileIcon(fileType)

      return `
            <div class="file-item" data-index="${index}">
                <button type="button" class="file-remove" onclick="removeFile(${index})">
                    <i class="fas fa-times"></i>
                </button>
                <div class="file-icon ${fileType}">
                    <i class="${fileIcon}"></i>
                </div>
                <div class="file-name">${file.name}</div>
                <div class="file-size">${fileSize}</div>
            </div>
        `
    })
    .join("")
}

function removeFile(index) {
  const fileInput = document.getElementById("record-files")
  const dt = new DataTransfer()

  Array.from(fileInput.files).forEach((file, i) => {
    if (i !== index) {
      dt.items.add(file)
    }
  })

  fileInput.files = dt.files
  displayFilePreview(Array.from(fileInput.files))
}

function getFileType(filename) {
  const extension = filename.split(".").pop().toLowerCase()

  if (["pdf"].includes(extension)) return "pdf"
  if (["jpg", "jpeg", "png"].includes(extension)) return "image"
  if (["doc", "docx"].includes(extension)) return "doc"
  return "other"
}

function getFileIcon(fileType) {
  const icons = {
    pdf: "fas fa-file-pdf",
    image: "fas fa-file-image",
    doc: "fas fa-file-word",
    other: "fas fa-file",
  }
  return icons[fileType] || icons.other
}

function formatFileSize(bytes) {
  if (bytes === 0) return "0 Bytes"

  const k = 1024
  const sizes = ["Bytes", "KB", "MB", "GB"]
  const i = Math.floor(Math.log(bytes) / Math.log(k))

  return Number.parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i]
}

// Add proper error handling for file uploads
function handleUploadSubmit(e) {
  e.preventDefault()

  const title = document.getElementById("record-title").value.trim()
  const type = document.getElementById("record-type").value
  const date = document.getElementById("record-date").value
  const doctorName = document.getElementById("doctor-name").value.trim()
  const description = document.getElementById("record-description").value.trim()
  const files = document.getElementById("record-files").files

  // Enhanced validation
  if (!title) {
    showToast("Please enter a record title", "error")
    document.getElementById("record-title").focus()
    return
  }

  if (!type) {
    showToast("Please select a record type", "error")
    document.getElementById("record-type").focus()
    return
  }

  if (!date) {
    showToast("Please select the record date", "error")
    document.getElementById("record-date").focus()
    return
  }

  if (files.length === 0) {
    showToast("Please select at least one file to upload", "error")
    return
  }

  // Check file sizes (10MB limit per file)
  const maxSize = 10 * 1024 * 1024 // 10MB
  for (const file of files) {
    if (file.size > maxSize) {
      showToast(`File "${file.name}" is too large. Maximum size is 10MB per file.`, "error")
      return
    }
  }

  // Check total files limit
  if (files.length > 10) {
    showToast("Maximum 10 files can be uploaded at once", "error")
    return
  }

  // Show upload progress
  showUploadProgress()

  // Simulate file upload process
  simulateFileUpload(title, type, date, doctorName, description, files)
}

function showUploadProgress() {
  const progressContainer = document.createElement("div")
  progressContainer.className = "upload-progress active"
  progressContainer.innerHTML = `
        <div class="progress-bar">
            <div class="progress-fill" id="upload-progress-fill"></div>
        </div>
        <div class="progress-text" id="upload-progress-text">Uploading files... 0%</div>
    `

  const uploadForm = document.getElementById("upload-form")
  uploadForm.appendChild(progressContainer)

  // Disable form during upload
  const formElements = uploadForm.querySelectorAll("input, select, textarea, button")
  formElements.forEach((element) => (element.disabled = true))
}

function simulateFileUpload(title, type, date, doctorName, description, files) {
  const progressFill = document.getElementById("upload-progress-fill")
  const progressText = document.getElementById("upload-progress-text")

  let progress = 0
  const interval = setInterval(() => {
    progress += Math.random() * 15
    if (progress > 100) progress = 100

    progressFill.style.width = progress + "%"
    progressText.textContent = `Uploading files... ${Math.round(progress)}%`

    if (progress >= 100) {
      clearInterval(interval)
      completeFileUpload(title, type, date, doctorName, description, files)
    }
  }, 200)
}

function completeFileUpload(title, type, date, doctorName, description, files) {
  // Create uploaded record object
  const uploadedRecord = {
    id: Date.now(),
    patientId: currentUser.id,
    title: title,
    type: type,
    date: date,
    doctorName: doctorName || "Not specified",
    description: description || "",
    files: Array.from(files).map((file) => ({
      name: file.name,
      size: file.size,
      type: file.type,
      uploadedAt: new Date().toISOString(),
    })),
    uploadedAt: new Date().toISOString(),
    status: "uploaded",
  }

  // Save to localStorage
  const uploadedRecords = JSON.parse(localStorage.getItem("uploadedRecords") || "[]")
  uploadedRecords.unshift(uploadedRecord) // Add to beginning
  localStorage.setItem("uploadedRecords", JSON.stringify(uploadedRecords))

  // Also add to medical records for integration
  const medicalRecord = {
    id: Date.now() + 1,
    patientId: currentUser.id,
    doctorId: null,
    doctorName: doctorName || "Self-uploaded",
    department: "Patient Upload",
    title: title,
    diagnosis: "Patient uploaded record",
    treatment: description || "See uploaded documents",
    prescription: "",
    instructions: "",
    date: date,
    uploadedFiles: uploadedRecord.files,
    isUploaded: true,
  }

  const medicalRecords = JSON.parse(localStorage.getItem("medicalRecords") || "[]")
  medicalRecords.unshift(medicalRecord)
  localStorage.setItem("medicalRecords", JSON.stringify(medicalRecords))

  // Hide progress and show success
  setTimeout(() => {
    const progressContainer = document.querySelector(".upload-progress")
    if (progressContainer) {
      progressContainer.remove()
    }

    // Re-enable form
    const uploadForm = document.getElementById("upload-form")
    const formElements = uploadForm.querySelectorAll("input, select, textarea, button")
    formElements.forEach((element) => (element.disabled = false))

    // Reset form
    resetUploadForm()

    // Show success message
    showToast("Medical records uploaded successfully!", "success")

    // Refresh uploaded records list
    loadUploadedRecords()

    // Update patient stats
    loadPatientStats()

    // Add notification
    addNotification({
      id: Date.now(),
      title: "Records Uploaded",
      message: `You have successfully uploaded "${title}" to your medical records.`,
      date: new Date().toISOString(),
      read: false,
    })
  }, 1000)
}

function resetUploadForm() {
  const uploadForm = document.getElementById("upload-form")
  if (uploadForm) {
    uploadForm.reset()

    // Reset file preview
    const filePreview = document.getElementById("file-preview")
    const uploadPlaceholder = document.querySelector(".upload-placeholder")

    if (filePreview && uploadPlaceholder) {
      filePreview.classList.remove("has-files")
      filePreview.innerHTML = ""
      uploadPlaceholder.style.display = "flex"
    }
  }
}

function loadUploadedRecords() {
  const uploadedRecordsList = document.getElementById("uploaded-records-list")
  if (!uploadedRecordsList) return

  const uploadedRecords = JSON.parse(localStorage.getItem("uploadedRecords") || "[]")
    .filter((record) => record.patientId === currentUser.id)
    .slice(0, 5) // Show only recent 5 records

  if (uploadedRecords.length === 0) {
    uploadedRecordsList.innerHTML = '<p class="no-data">No uploaded records found</p>'
    return
  }

  uploadedRecordsList.innerHTML = uploadedRecords
    .map(
      (record) => `
        <div class="uploaded-record-item">
            <div class="uploaded-record-header">
                <div class="uploaded-record-info">
                    <h4>${record.title}</h4>
                    <span class="record-type-icon record-type-${record.type}">
                        <i class="${getRecordTypeIcon(record.type)}"></i>
                        ${getRecordTypeLabel(record.type)}
                    </span>
                </div>
            </div>
            <div class="uploaded-record-meta">
                <span><i class="fas fa-calendar"></i> ${formatDate(record.date)}</span>
                <span><i class="fas fa-user-md"></i> ${record.doctorName}</span>
                <span><i class="fas fa-upload"></i> ${formatDate(record.uploadedAt)}</span>
                <span><i class="fas fa-file"></i> ${record.files.length} file(s)</span>
            </div>
            ${record.description ? `<div class="uploaded-record-description">${record.description}</div>` : ""}
            <div class="uploaded-record-files">
                ${record.files
                  .map(
                    (file) => `
                    <span class="uploaded-file-tag">
                        <i class="${getFileIcon(getFileType(file.name))}"></i>
                        ${file.name}
                    </span>
                `,
                  )
                  .join("")}
            </div>
            <div class="uploaded-record-actions">
                <button class="btn btn-primary" onclick="viewUploadedRecord(${record.id})">
                    <i class="fas fa-eye"></i> View
                </button>
                <button class="btn btn-secondary" onclick="shareUploadedRecord(${record.id})">
                    <i class="fas fa-share"></i> Share
                </button>
                <button class="btn btn-danger" onclick="deleteUploadedRecord(${record.id})">
                    <i class="fas fa-trash"></i> Delete
                </button>
            </div>
        </div>
    `,
    )
    .join("")
}

function getRecordTypeIcon(type) {
  const icons = {
    "lab-report": "fas fa-flask",
    prescription: "fas fa-prescription-bottle",
    xray: "fas fa-x-ray",
    mri: "fas fa-brain",
    "ct-scan": "fas fa-procedures",
    ultrasound: "fas fa-heartbeat",
    ecg: "fas fa-heart",
    vaccination: "fas fa-syringe",
    "discharge-summary": "fas fa-file-medical-alt",
    consultation: "fas fa-stethoscope",
    other: "fas fa-file-medical",
  }
  return icons[type] || icons.other
}

function getRecordTypeLabel(type) {
  const labels = {
    "lab-report": "Lab Report",
    prescription: "Prescription",
    xray: "X-Ray",
    mri: "MRI Scan",
    "ct-scan": "CT Scan",
    ultrasound: "Ultrasound",
    ecg: "ECG/EKG",
    vaccination: "Vaccination",
    "discharge-summary": "Discharge Summary",
    consultation: "Consultation",
    other: "Other",
  }
  return labels[type] || "Other"
}

function viewUploadedRecord(recordId) {
  const uploadedRecords = JSON.parse(localStorage.getItem("uploadedRecords") || "[]")
  const record = uploadedRecords.find((r) => r.id === recordId)

  if (record) {
    const modal = document.getElementById("appointment-modal")
    const content = document.getElementById("appointment-details-content")

    content.innerHTML = `
            <div class="uploaded-record-details">
                <h4>${record.title}</h4>
                <div class="record-details-grid">
                    <div class="detail-item">
                        <strong>Type:</strong> 
                        <span class="record-type-icon record-type-${record.type}">
                            <i class="${getRecordTypeIcon(record.type)}"></i>
                            ${getRecordTypeLabel(record.type)}
                        </span>
                    </div>
                    <div class="detail-item">
                        <strong>Record Date:</strong> ${formatDate(record.date)}
                    </div>
                    <div class="detail-item">
                        <strong>Doctor/Hospital:</strong> ${record.doctorName}
                    </div>
                    <div class="detail-item">
                        <strong>Uploaded:</strong> ${formatDate(record.uploadedAt)}
                    </div>
                    ${
                      record.description
                        ? `
                        <div class="detail-item full-width">
                            <strong>Description:</strong> ${record.description}
                        </div>
                    `
                        : ""
                    }
                </div>
                <div class="uploaded-files-section">
                    <h5>Uploaded Files (${record.files.length})</h5>
                    <div class="uploaded-files-grid">
                        ${record.files
                          .map(
                            (file) => `
                            <div class="uploaded-file-item">
                                <div class="file-icon ${getFileType(file.name)}">
                                    <i class="${getFileIcon(getFileType(file.name))}"></i>
                                </div>
                                <div class="file-details">
                                    <div class="file-name">${file.name}</div>
                                    <div class="file-size">${formatFileSize(file.size)}</div>
                                </div>
                                <button class="btn btn-sm btn-primary" onclick="downloadUploadedFile('${file.name}')">
                                    <i class="fas fa-download"></i>
                                </button>
                            </div>
                        `,
                          )
                          .join("")}
                    </div>
                </div>
            </div>
        `

    modal.classList.add("active")
  }
}

function shareUploadedRecord(recordId) {
  const uploadedRecords = JSON.parse(localStorage.getItem("uploadedRecords") || "[]")
  const record = uploadedRecords.find((r) => r.id === recordId)

  if (record) {
    // Create shareable link (simulated)
    const shareableLink = `${window.location.origin}/shared-record/${record.id}`

    // Copy to clipboard
    navigator.clipboard
      .writeText(shareableLink)
      .then(() => {
        showToast("Shareable link copied to clipboard!", "success")
      })
      .catch(() => {
        // Fallback for older browsers
        const textArea = document.createElement("textarea")
        textArea.value = shareableLink
        document.body.appendChild(textArea)
        textArea.select()
        document.execCommand("copy")
        document.body.removeChild(textArea)
        showToast("Shareable link copied to clipboard!", "success")
      })
  }
}

function deleteUploadedRecord(recordId) {
  if (confirm("Are you sure you want to delete this uploaded record? This action cannot be undone.")) {
    // Remove from uploaded records
    let uploadedRecords = JSON.parse(localStorage.getItem("uploadedRecords") || "[]")
    uploadedRecords = uploadedRecords.filter((r) => r.id !== recordId)
    localStorage.setItem("uploadedRecords", JSON.stringify(uploadedRecords))

    // Remove from medical records if it exists
    let medicalRecords = JSON.parse(localStorage.getItem("medicalRecords") || "[]")
    medicalRecords = medicalRecords.filter((r) => r.id !== recordId + 1) // Offset by 1 as we added 1 during creation
    localStorage.setItem("medicalRecords", JSON.stringify(medicalRecords))

    showToast("Record deleted successfully", "info")
    loadUploadedRecords()
    loadPatientStats()
  }
}

function downloadUploadedFile(filename) {
  // In a real application, this would download the actual file
  // For demo purposes, we'll show a message
  showToast(`Download started for: ${filename}`, "info")
}

// Add missing editUploadedRecord function
function editUploadedRecord(recordId) {
  const uploadedRecords = JSON.parse(localStorage.getItem("uploadedRecords") || "[]")
  const record = uploadedRecords.find((r) => r.id === recordId)

  if (record) {
    // Pre-fill the upload form with existing data
    document.getElementById("record-title").value = record.title
    document.getElementById("record-type").value = record.type
    document.getElementById("record-date").value = record.date
    document.getElementById("doctor-name").value = record.doctorName
    document.getElementById("record-description").value = record.description || ""

    // Show the upload section
    showPatientSection("upload")

    // Scroll to form
    setTimeout(() => {
      document.querySelector(".upload-form-container").scrollIntoView({
        behavior: "smooth",
      })
    }, 300)

    showToast("Record loaded for editing", "info")
  }
}

// Add missing shareRecord function
function shareRecord(recordId) {
  const records = getPatientRecords()
  const record = records.find((r) => r.id === recordId)

  if (record) {
    // Create shareable link (simulated)
    const shareableLink = `${window.location.origin}/shared-record/${record.id}`

    // Copy to clipboard
    navigator.clipboard
      .writeText(shareableLink)
      .then(() => {
        showToast("Shareable link copied to clipboard!", "success")
      })
      .catch(() => {
        // Fallback for older browsers
        const textArea = document.createElement("textarea")
        textArea.value = shareableLink
        document.body.appendChild(textArea)
        textArea.select()
        document.execCommand("copy")
        document.body.removeChild(textArea)
        showToast("Shareable link copied to clipboard!", "success")
      })
  }
}

// Add missing openScheduleModal function for doctors
function openScheduleModal() {
  showToast("Schedule management feature coming soon!", "info")
}

// Update the showPatientSection function to handle upload section
const originalShowPatientSection = showPatientSection
showPatientSection = function (section) {
  originalShowPatientSection.call(this, section)

  if (section === "upload") {
    loadUploadedRecords()
    // Initialize file upload if not already done
    setTimeout(() => {
      initializeFileUpload()
    }, 100)
  }
}

// Initialize file upload when the page loads
document.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    initializeFileUpload()
  }, 1000)
})

// Add comprehensive data validation
function validateAppointmentData() {
  if (!selectedDoctor) {
    showToast("Please select a doctor", "error")
    return false
  }

  if (!selectedDate) {
    showToast("Please select an appointment date", "error")
    return false
  }

  if (!selectedTimeSlot) {
    showToast("Please select a time slot", "error")
    return false
  }

  const reason = document.getElementById("appointment-reason")?.value?.trim()
  if (!reason) {
    showToast("Please provide a reason for your visit", "error")
    return false
  }

  return true
}

// Add keyboard shortcuts
document.addEventListener("keydown", (e) => {
  // ESC to close modals
  if (e.key === "Escape") {
    const activeModal = document.querySelector(".modal.active")
    if (activeModal) {
      closeModal(activeModal.id)
    }

    const authSection = document.getElementById("auth-section")
    if (authSection && !authSection.classList.contains("hidden")) {
      hideAuth()
    }
  }

  // Ctrl+S to save prescription (when modal is open)
  if (e.ctrlKey && e.key === "s") {
    const prescriptionModal = document.getElementById("prescription-modal")
    if (prescriptionModal && prescriptionModal.classList.contains("active")) {
      e.preventDefault()
      savePrescription()
    }
  }
})

// Test login function for debugging
function testLogin(role) {
  console.log("Test login for role:", role)

  currentRole = role
  currentUser = {
    id: Date.now(),
    email: `test@${role}.com`,
    name: `Test ${role.charAt(0).toUpperCase() + role.slice(1)}`,
    role: role,
  }

  // Add role-specific data
  if (role === "doctor") {
    currentUser.specialization = "General Medicine"
    currentUser.licenseNumber = "DOC" + Date.now()
  } else if (role === "patient") {
    currentUser.patientId = "P" + Date.now()
  }

  // Save to localStorage
  localStorage.setItem("currentUser", JSON.stringify(currentUser))
  localStorage.setItem("currentRole", role)

  console.log("Test user created:", currentUser)

  // Show dashboard
  showDashboard(role)
  showToast(`Test ${role} login successful!`, "success")
}
