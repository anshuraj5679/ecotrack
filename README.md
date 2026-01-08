# EcoTrack – Personal & Community Waste Tracking System

## 🌍 Project Description
EcoTrack is a comprehensive waste tracking application that helps users monitor their daily waste generation, analyze environmental impact, and participate in community challenges. The system promotes sustainable living by gamifying waste reduction and recycling efforts.

## 🎯 SDG Alignment
- **SDG-11 (Sustainable Cities)**: Promotes sustainable waste management in urban communities
- **SDG-12 (Responsible Consumption & Production)**: Encourages responsible waste disposal and recycling habits

## 🛠 Tech Stack
- **Frontend**: React.js, Chart.js, Axios
- **Backend**: Node.js, Express.js
- **Database**: Supabase (PostgreSQL)
- **Authentication**: JWT with bcrypt

## 📁 Project Structure
```
ecotrack/
├── client/          (React frontend)
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.js
├── server/          (Node backend)
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   └── server.js
└── README.md
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Supabase account

### Quick Setup (Windows)
1. Run the installation script:
   ```bash
   install.bat
   ```

2. Set up Supabase database:
   - Go to your Supabase project
   - Open SQL Editor
   - Run the commands from `database-setup.sql`

3. Start the application:
   ```bash
   # Terminal 1 - Start server
   start-server.bat
   
   # Terminal 2 - Start client
   start-client.bat
   ```

### Manual Setup

#### Database Setup
1. Create a new Supabase project
2. Run the SQL commands from `database-setup.sql` in your Supabase SQL Editor
3. Update the `.env` file in the server directory with your Supabase credentials

#### Backend Setup
1. Navigate to server directory:
   ```bash
   cd server
   npm install
   ```

2. The `.env` file is already configured with your Supabase credentials

3. Start the server:
   ```bash
   npm start
   ```

#### Frontend Setup
1. Navigate to client directory:
   ```bash
   cd client
   npm install
   ```

2. Start the React app:
   ```bash
   npm start
   ```

### Access the Application
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 📱 Features
- ✅ User Authentication (Signup/Login)
- ✅ Daily Waste Input Tracking
- ✅ Environmental Impact Calculations
- ✅ Personal Dashboard with Analytics
- ✅ Monthly Waste Analysis Charts
- ✅ Eco-Score & Badge System
- ✅ Community Leaderboard
- ✅ Awareness Notifications

## 🏆 Badge System
- 🌱 **Green Beginner** (Eco-Score < 50)
- ♻ **Recycling Champion** (Eco-Score 50-80)
- 🌍 **Eco Warrior** (Eco-Score 80+)

## 📊 Environmental Impact Calculations
- **CO₂ Saved**: recyclableWaste × 0.5 kg
- **Landfill Reduction**: recyclableWaste × 0.8 kg

## 🎮 Demo Screenshots
[Dashboard Screenshot Placeholder]
[Analytics Chart Placeholder]
[Leaderboard Screenshot Placeholder]

## 🤝 Contributing
Feel free to contribute to this project by submitting issues or pull requests.

## 📄 License
MIT License