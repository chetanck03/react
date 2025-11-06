# 🚀 Kanban Board - React Task Management

A modern, responsive Kanban board application built with React, featuring drag-and-drop functionality, beautiful UI design, and intuitive task management capabilities.

## ✨ Features

### 🎯 Core Functionality
- **Drag & Drop**: Seamlessly move cards between columns and reorder them
- **Column Management**: Create, delete, and reorder columns
- **Card Management**: Add, delete, and organize task cards
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

### 🎨 Beautiful UI/UX
- **Color-Coded Columns**: Each column has its unique gradient color theme
- **Themed Interactions**: Hover effects and modals match column colors
- **Card Numbering**: Visual numbering system for easy task tracking
- **Custom Scrollbars**: Thin, elegant scrollbars for better aesthetics
- **Smooth Animations**: Polished transitions and hover effects

### 🔧 Advanced Features
- **Modal Dialogs**: Beautiful, themed modals for adding columns and cards
- **Toast Notifications**: Real-time feedback for user actions
- **Column Preview**: See the color theme before creating new columns
- **Grid Layout**: Responsive grid that shows 1-3 columns per row
- **Visual Feedback**: Clear indicators for drag operations and interactions

## 🛠️ Tech Stack

- **Frontend**: React 19.1.1
- **Build Tool**: Vite 7.1.7
- **Styling**: Tailwind CSS 4.1.16
- **Drag & Drop**: @dnd-kit (Core, Sortable, Utilities)
- **Icons**: Lucide React
- **Notifications**: React Hot Toast
- **Development**: ESLint for code quality

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/chetanck03/react
   cd react
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## 📱 Responsive Design

The Kanban board adapts to different screen sizes:

- **Mobile (< 768px)**: 1 column per row
- **Tablet (768px - 1024px)**: 2 columns per row
- **Desktop (> 1024px)**: 3 columns per row (maximum)

## 🎨 Color Themes

The application uses a rotating color system for columns:

1. **Red/Pink** - Perfect for urgent tasks or backlogs
2. **Yellow/Orange** - Great for in-progress items
3. **Blue/Indigo** - Ideal for review or testing phases
4. **Green/Emerald** - Perfect for completed tasks
5. **Purple/Violet** - Additional category option
6. **Teal/Cyan** - Another category option

## 🔄 Drag & Drop Functionality

### Supported Operations
- **Card to Card**: Move cards between different columns
- **Card Reordering**: Reorder cards within the same column
- **Column Reordering**: Rearrange column positions
- **Visual Feedback**: Clear indicators during drag operations

### Drag Behavior
- **Activation Distance**: 8px movement required to start dragging
- **Visual Overlays**: Semi-transparent previews during drag
- **Smooth Animations**: Polished transitions for all movements

## 📋 Usage Guide

### Creating Columns
1. Click the "Add another list" button
2. Enter a column title in the modal
3. See the color preview before creating
4. Click "Create Column" to add it

### Adding Cards
1. Click "Add a card" button in any column
2. Enter the card title in the themed modal
3. The modal shows which column you're adding to
4. Click "Add Card" to create it

### Managing Items
- **Delete Cards**: Hover over a card and click the X button
- **Delete Columns**: Click the X button in the column header
- **Reorder Items**: Drag and drop cards or columns as needed

## 🎯 Key Components

### KanbanBoard
- Main container component
- Manages state for columns and cards
- Handles drag and drop logic
- Controls modal visibility

### Column
- Individual column component
- Displays cards and handles column-specific actions
- Themed header with color coding
- Scrollable card container

### Card
- Individual task card component
- Numbered badges matching column colors
- Hover effects with themed borders
- Delete functionality

### Modal & AddItemForm
- Reusable modal component
- Themed forms for adding items
- Color-coded buttons and inputs
- Preview functionality for new columns

## 🔧 Customization

### Adding New Color Themes
Edit the `colors` array in `KanbanBoard.jsx`:

```javascript
const colors = [
  'bg-gradient-to-r from-red-500 to-pink-500',
  'bg-gradient-to-r from-yellow-500 to-orange-500',
  // Add your custom gradients here
]
```

### Modifying Grid Layout
Update the grid classes in `KanbanBoard.jsx`:

```javascript
className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6"
```

### Custom Scrollbar Styling
Modify the scrollbar styles in `src/index.css`:

```css
.scrollbar-thin::-webkit-scrollbar {
  width: 6px; /* Adjust width */
}
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

If you have any questions or need help, please open an issue in the repository.

---

**Built with ❤️ using React and modern web technologies**
