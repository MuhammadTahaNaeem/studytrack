# StudyTrack - Basics Guide

A modern, student-focused productivity app for managing study sessions, tracking subjects, and analyzing learning patterns.

## Getting Started

### Installation & Setup

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Build for Production**
   ```bash
   npm run build
   ```

## Core Features

### 1. Pomodoro Timer
- Custom timer durations (work/break periods)
- Start, pause, and reset controls
- Visual time display with progress tracking
- Audio notifications when time is up
- Access via the "Timer" menu or dedicated timer page

### 2. Subject Management
- Add, edit, and delete subjects
- Assign colors to each subject for visual organization
- Track study time per subject
- Manage all subjects from the "Subjects" page

### 3. Dashboard
- Overview of current session details
- Quick access to timer functionality
- Real-time activity tracking
- Navigation to other app sections

### 4. Analytics
- **Study Distribution Pie Chart**: Visual breakdown of time spent on each subject
- **Weekly Activity Bar Chart**: Overall study hours across the week
- **Subject Weekly Activity**: Detailed weekly breakdown for individual subjects with dropdown selector

### 5. Navigation
- **Floating Navbar**: Sticky, rounded navbar at top with Dashboard, Timer, Analytics, and Subjects links
- **Mobile Menu**: Slide-in navigation for mobile devices
- **Home Page**: Landing page with app overview and feature slider

## Project Structure

```
src/
├── pages/               # Page components (Home, Dashboard, Analytics, etc.)
├── components/          # Reusable UI components
│   ├── Layout/         # Header and Layout wrapper
│   ├── Timer/          # Timer component
│   ├── Analytics/      # Chart components (Pie, Weekly, SubjectWeekly)
│   └── Subjects/       # Subject management modal
├── store/              # Zustand state management
├── constants/          # App configuration (colors, settings)
├── assets/             # Images and static files
└── App.jsx             # Main app router
```

## Key Technologies

- **React 18.3**: UI framework
- **Vite**: Build tool and dev server
- **Tailwind CSS**: Utility-first styling
- **Zustand**: Lightweight state management
- **Recharts**: Data visualization (charts)
- **Lucide React**: Icon library
- **React Router**: Client-side routing

## State Management

Uses **Zustand** for global state:
- Subject data (add, update, delete)
- Modal visibility states
- Timer configuration
- Study session tracking

Access state via `useStore()` hook in any component.

## Adding a New Subject

1. Click "Subjects" in the navbar
2. Click "Add New Subject"
3. Enter subject name (2-50 characters)
4. Select a color
5. Click "Add Subject"

## Using the Timer

1. Navigate to Timer via navbar or dedicated page
2. Set work and break durations
3. Click "Start" to begin
4. Timer will notify when complete
5. Automatically transitions between work/break periods

## Viewing Analytics

1. Click "Analytics" in navbar
2. View three charts:
   - **Pie Chart**: Time distribution across subjects
   - **Weekly Chart**: Daily study activity for all subjects
   - **Subject Weekly Chart**: Select a subject to see its weekly breakdown

## Mobile Responsiveness

- All features are fully responsive
- Mobile menu slides in from the right
- Touch-friendly button sizes
- Optimized layout for small screens

## Customization

### Colors
Edit `src/constants/colors.js` to add or modify subject colors.

### Timer Defaults
Modify timer settings in the Timer component or store configuration.

### Layout & Styling
Use Tailwind CSS classes in components for styling. Check `tailwind.config.js` for theme configuration.

## Troubleshooting

**Timer not working?**
- Ensure browser notifications are enabled
- Check browser console for errors

**Analytics not showing data?**
- Verify subjects have been created and study sessions logged
- Check Zustand store in browser DevTools

**Styling issues?**
- Run `npm run build` to rebuild CSS
- Clear browser cache

## Browser Support

Works best on modern browsers (Chrome, Firefox, Safari, Edge).
Mobile support: iOS Safari, Chrome Mobile, Firefox Mobile.

## Tips for Best Experience

1. Create multiple subjects for better analytics
2. Use the timer for focused study sessions
3. Check analytics weekly to track progress
4. Customize colors for quick visual identification
5. Use the dedicated timer page for distraction-free sessions

---

**Happy studying!** 📚
