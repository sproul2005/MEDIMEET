# MediSync

MediSync is a telemedicine platform that allows patients to book appointments with verified doctors, conduct video consultations, and manage their medical appointments and credits.

---

## Setup Instructions

### Prerequisites

- Node.js (v16 or later)
- PostgreSQL database
- Vonage Video API account (for video consultations)
- Clerk account (for user authentication)

### Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/welcome

NEXT_PUBLIC_VONAGE_APPLICATION_ID=your_vonage_application_id
VONAGE_PRIVATE_KEY=path_to_your_vonage_private_key_file

DATABASE_URL=your_postgresql_database_url
```

- Replace `your_clerk_publishable_key` and `your_clerk_secret_key` with your Clerk credentials.
- Replace `your_vonage_application_id` with your Vonage Video API Application ID.
- `VONAGE_PRIVATE_KEY` should point to the file path of your Vonage private key.
- Replace `your_postgresql_database_url` with your PostgreSQL connection string.

### Installing Dependencies

```bash
npm install
```

### Running the Development Server

```bash
npm run dev
```

The app will be available at `http://localhost:3000`.

---

## Usage Guide

### User Authentication

- Users can sign up and sign in using Clerk authentication.
- After sign-in, users are redirected to the dashboard.

### Doctor Profiles

- Doctors are verified users with specialties.
- Patients can browse doctors by specialty.
- Doctor profiles show availability and allow booking appointments.

### Booking Appointments

- Patients can book available time slots.
- Booking deducts credits from the patient and adds to the doctor.
- Video consultations are powered by Vonage Video API.

### Error Handling

- If a doctor has no availability set, the profile page shows a friendly message.
- Missing Vonage credentials will cause booking errors; ensure environment variables are set.

---

## Troubleshooting

- Ensure all environment variables are correctly set.
- Verify Vonage private key file path is accessible.
- Check database connection string and credentials.
- For image loading issues, ensure `img.clerk.com` is added to `next.config.mjs` under `images.domains`.

---

## Contact

For support or questions, contact the project maintainer.

---

Made with ❤️ by Satya Prakash Roul
