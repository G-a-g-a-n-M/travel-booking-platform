Travel Booking Platform - Mock Practice Assessment

Setup Instructions:
1. Navigate to the project folder:
   cd travel-booking-platform

2. Install dependencies (if not already installed):
   npm install

3. Start the json-server (in a separate terminal):
   npx json-server --watch db.json --port 5000

4. Start the React application:
   npm start

Project Structure:
- src/components: Reusable UI components (Header, Footer, DestinationCard, ErrorBoundary)
- src/pages: Application pages (Home, Packages, Booking, Dashboard)
- src/store: Redux store and status management
- src/hooks: Custom hooks for logic (form submission)
- db.json: Local database for travel packages and bookings

Key Features:
- User Story 1: Responsive homepage with wishlist functionality.
- User Story 2: Dynamic data fetching from json-server and route transitions.
- User Story 3: Booking form with Formik validation and global state management.
- Bonus: Booking Status Dashboard for real-time updates.
- PWA: Progressive Web App support for offline capabilities.
