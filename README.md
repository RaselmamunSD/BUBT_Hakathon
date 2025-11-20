# Food Management & Sustainability Platform

A full-stack web application focused on SDG 2 (Zero Hunger) and SDG 12 (Responsible Consumption and Production). This platform helps users manage food inventory, track consumption, reduce waste, and make sustainable food choices.

## Features

### Part 1: Core Features
- ✅ User Authentication & Profile Management
- ✅ Food Consumption Logging
- ✅ Inventory Management
- ✅ Food Items Database (20+ seeded items)
- ✅ Resources for Sustainable Practices (20+ seeded resources)
- ✅ Basic Tracking & Recommendations
- ✅ Image Upload for Food Scanning (UI ready)


## Tech Stack

### Frontend
- **Vite** - Build tool
- **React 18** - UI framework
- **TypeScript** - Type safety
- **shadcn-ui** - UI components
- **Tailwind CSS** - Styling
- **React Router** - Routing
- **Axios** - HTTP client

### Backend
- **Django 4.2** - Web framework
- **Django REST Framework** - API framework
- **SQLite3** - Database
- **JWT Authentication** - Secure authentication


## Setup Instructions

### Prerequisites
- Python 3.8+
- Node.js 16+
- npm or yarn

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Create a virtual environment:
```bash
python -m venv venv
```

3. Activate the virtual environment:
- Windows:
```bash
venv\Scripts\activate
```

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Run migrations:
```bash
python manage.py migrate
```

6. Create a superuser (optional):
```bash
python manage.py createsuperuser
```

7. Seed the database with food items and resources:
```bash
python manage.py seed_data
```

8. Run the development server:
```bash
python manage.py runserver
```

The backend will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file (optional, defaults are set):
```env
VITE_API_URL=http://localhost:8000/api
```

4. Run the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

## API Documentation

### Authentication Endpoints

- `POST /api/auth/register/` - Register a new user
- `POST /api/auth/login/` - Login user
- `GET /api/auth/profile/` - Get user profile
- `PUT /api/auth/profile/` - Update user profile

### Core Endpoints

- `GET /api/dashboard/` - Get dashboard data
- `GET /api/tracking/` - Get tracking insights
- `GET /api/food-items/` - List food items
- `GET /api/inventory/` - List inventory items
- `POST /api/inventory/` - Add inventory item
- `GET /api/logs/` - List consumption logs
- `POST /api/logs/` - Add consumption log
- `GET /api/resources/` - List resources
- `GET /api/resources/recommended/` - Get recommended resources
- `POST /api/images/` - Upload food image




## Project Structure

```
BUBT_Hakathon/
├── server/
│   ├── api/
│   │   ├── models.py          # Database models
│   │   ├── views.py           # API views
│   │   ├── serializers.py     # DRF serializers
│   │   ├── urls.py            # URL routing
│   │   └── management/
│   │       └── commands/
│   │           └── seed_data.py
│   ├── food_management/
│   │   ├── settings.py        # Django settings
│   │   └── urls.py            # Main URL config
│   ├── manage.py
│   └── requirements.txt
├── client/
│   ├── src/
│   │   ├── components/         # React components
│   │   ├── pages/             # Page components
│   │   ├── context/           # React context
│   │   ├── lib/               # Utilities
│   │   └── App.tsx
│   ├── package.json
│   └── vite.config.ts
└── README.md
```

## Usage

1. **Register/Login**: Create an account or login with existing credentials
2. **Dashboard**: View overview of inventory, logs, and recommendations
3. **Inventory**: Add and manage food items in your inventory
4. **Logs**: Track daily food consumption
5. **Resources**: Browse tips and guides for sustainable practices


## License

This project is created for the BUBT Hackathon.

## Contributors

Built for SDG 2 & SDG 12: AI-Powered Food Management & Sustainability Platform

