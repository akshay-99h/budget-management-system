export type TourStep = { target: string; content: string }

export const dashboardTour: TourStep[] = [
  {
    target: "body",
    content: "Welcome to Budget 2025! Let's take a quick tour of your financial dashboard.",
  },
  {
    target: '[data-tour="stats-cards"]',
    content: "Here you can see your monthly financial summary including income, expenses, net income, and outstanding loans.",
  },
  {
    target: '[data-tour="charts"]',
    content: "These charts help you visualize your spending by category and track your budget performance.",
  },
  {
    target: '[data-tour="recent-transactions"]',
    content: "View your most recent transactions here for quick access to your latest financial activity.",
  },
]

export const transactionsTour: TourStep[] = [
  {
    target: "body",
    content: "This is your Transactions page where you can manage all your income and expenses.",
  },
  {
    target: '[data-tour="add-transaction"]',
    content: "Click here to add a new transaction. You can record both income and expenses.",
  },
  {
    target: '[data-tour="filters"]',
    content: "Use these filters to quickly find specific transactions by type or category.",
  },
  {
    target: '[data-tour="transaction-list"]',
    content: "All your transactions are listed here. Click on any transaction to edit or delete it.",
  },
]

export const transactionsMobileTour: TourStep[] = [
  {
    target: "body",
    content: "Welcome to your Activity page! Here you can see all your transactions and loans in one place.",
  },
  {
    target: '[data-tour="quick-actions"]',
    content: "Quick access buttons to manage your budgets and loans.",
  },
  {
    target: '[data-tour="activity-list"]',
    content: "Your combined transactions and loans timeline, sorted by date.",
  },
  {
    target: '[data-tour="fab"]',
    content: "Tap this button anytime to quickly add a new transaction!",
  },
]

export const budgetsTour: TourStep[] = [
  {
    target: "body",
    content: "Manage your monthly budgets here to keep your spending in check.",
  },
  {
    target: '[data-tour="add-budget"]',
    content: "Create a new budget by setting spending limits for different categories.",
  },
  {
    target: '[data-tour="budget-summary"]',
    content: "See your total budget allocation and current spending at a glance.",
  },
  {
    target: '[data-tour="budget-cards"]',
    content: "Each card shows a budget category with its limit, current spending, and remaining amount. The progress bar changes color as you approach your limit.",
  },
]

export const loansTour: TourStep[] = [
  {
    target: "body",
    content: "Track money you've lent to others and manage repayments here.",
  },
  {
    target: '[data-tour="add-loan"]',
    content: "Record a new loan by entering the borrower's details and loan amount.",
  },
  {
    target: '[data-tour="total-outstanding"]',
    content: "This shows the total amount of money currently owed to you.",
  },
  {
    target: '[data-tour="loan-cards"]',
    content: "Each loan card shows the borrower, amount, status, and payment history. You can record payments, edit details, or mark as paid.",
  },
]

export const reportsTour: TourStep[] = [
  {
    target: "body",
    content: "Analyze your financial data and export reports here.",
  },
  {
    target: '[data-tour="month-selector"]',
    content: "Select different months to view historical data and trends.",
  },
  {
    target: '[data-tour="export-buttons"]',
    content: "Export your data as CSV files for backup or analysis in other tools.",
  },
  {
    target: '[data-tour="summary-cards"]',
    content: "Get detailed insights into your monthly income, expenses, and budget performance.",
  },
  {
    target: '[data-tour="category-breakdown"]',
    content: "See exactly where your money goes with detailed category breakdowns and percentages.",
  },
]

export const settingsTour: TourStep[] = [
  {
    target: "body",
    content: "Manage your account settings and data here.",
  },
  {
    target: '[data-tour="profile"]',
    content: "View your account information and membership details.",
  },
  {
    target: '[data-tour="data-management"]',
    content: "Information about how your data is stored and managed.",
  },
  {
    target: '[data-tour="danger-zone"]',
    content: "⚠️ This section contains data deletion options. Use these features carefully as they cannot be undone!",
  },
]

export const bottomNavTour: TourStep[] = [
  {
    target: '[data-tour="nav-overview"]',
    content: "Tap here to view your financial overview and dashboard.",
  },
  {
    target: '[data-tour="nav-transactions"]',
    content: "Access your activity feed with all transactions and loans.",
  },
  {
    target: '[data-tour="nav-analytics"]',
    content: "View reports and analytics for deeper insights.",
  },
  {
    target: '[data-tour="nav-settings"]',
    content: "Manage your account settings and preferences.",
  },
]
