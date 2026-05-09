{
  "project_name": "TIY LTD Forex Mastery Website",
  "description": "Build a premium responsive website landing page for TIY LTD Forex Mastery, designed for selling access to a private forex trading channel.",
  "tech_stack": {
    "frontend": ["Next.js", "React", "Tailwind CSS"],
    "backend": ["Supabase", "Resend"],
    "deployment": ["Vercel"]
  },
  "features": [
    "Responsive Website Landing Page",
    "Hero Section (Logo, Headline, Subtitle)",
    "Pricing Section ($99 One-Time Payment)",
    "Payment Section (Bank Account, Crypto Wallet, QR Code, Copy Buttons)",
    "Customer Form (Name, Email, Phone, Payment Method, Transaction ID, Payment Screenshot Upload)",
    "Confirm Payment Button",
    "Admin Dashboard (Login, View Submissions, Approve/Reject, Verify)",
    "Email Automation (Admin Notification, Customer Confirmation, Welcome Email with Link)",
    "Smooth Animations",
    "Premium Dark Theme",
    "Secure SSL Badge"
  ],
  "agent_assignments": {
    "frontend_engineer": [
      "Implement landing page structure, UI components, and responsiveness using Next.js/React and Tailwind CSS.",
      "Design and implement Hero Section, Pricing Section, Payment Section, and Customer Form.",
      "Integrate provided logo and generate QR code for payments.",
      "Implement smooth animations and premium dark theme.",
      "Ensure mobile responsiveness and fast loading.",
      "Implement secure SSL badge.",
      "Generate necessary images, including QR codes, using generate_images_bulk."
    ],
    "supabase_engineer": [
      "Set up Supabase for database and authentication.",
      "Create database schemas for payment submissions and user data.",
      "Implement backend logic for payment confirmation: sending admin notifications via Resend, saving customer details to Supabase.",
      "Implement customer confirmation email via Resend.",
      "Develop the secure Admin Dashboard with login functionality.",
      "Implement functionality to view, approve, and reject payment submissions.",
      "Implement logic to send a welcome email with the private channel link upon payment verification.",
      "Integrate Resend for all email automation."
    ]
  },
  "next_steps": "Assign tasks to frontend_engineer and supabase_engineer. Frontend engineer to start with generate_images_bulk. Supabase engineer to set up the database and authentication."
}