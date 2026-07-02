// Comprehensive mock data for the marketplace dashboard

export interface User {
  id: string;
  name: string;
  email: string;
  role: "seller" | "buyer" | "both";
  joinDate: string;
  location: string;
  avatar?: string;
  rating: number;
  totalReviews: number;
  totalEarnings: number;
  totalSpent: number;
  activeListings: number;
  primaryCategory?: string;
  isSuspended?: boolean;
  isBlocked?: boolean;
  subscription?: "standard" | "elite" | null;
}

export interface Listing {
  id: string;
  sellerId: string;
  title: string;
  category: string;
  type: "product" | "property";
  price: number;
  location: string;
  status: "active" | "sold" | "rented" | "inactive";
  createdDate: string;
  views: number;
  inquiries: number;
}

export interface Transaction {
  id: string;
  buyerId: string;
  sellerId: string;
  listingId: string;
  amount: number;
  status: "completed" | "pending";
  date: string;
  time: string;
  location: string;
  reportId?: string;
}

export interface Review {
  id: string;
  fromUserId: string;
  toUserId: string;
  transactionId: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Report {
  id: string;
  reporterId: string;
  reportedUserId: string;
  reason: string;
  description: string;
  status: "pending" | "reviewed" | "resolved";
  date: string;
  relatedTransactionId?: string;
}

// Users mock data
export const users: User[] = [
  {
    id: "U001",
    name: "John Smith",
    email: "john.smith@email.com",
    role: "both",
    joinDate: "2024-03-15",
    location: "New York, NY",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
    rating: 4.8,
    totalReviews: 156,
    totalEarnings: 45620,
    totalSpent: 12300,
    activeListings: 8,
    primaryCategory: "Phones & Accessories",
    subscription: "elite",
  },
  {
    id: "U002",
    name: "Emma Johnson",
    email: "emma.j@email.com",
    role: "seller",
    joinDate: "2024-05-20",
    location: "Los Angeles, CA",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emma",
    rating: 4.9,
    totalReviews: 234,
    totalEarnings: 89450,
    totalSpent: 3200,
    activeListings: 12,
    primaryCategory: "Fashion",
    subscription: "elite",
  },
  {
    id: "U003",
    name: "Michael Brown",
    email: "m.brown@email.com",
    role: "buyer",
    joinDate: "2025-01-10",
    location: "Chicago, IL",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    rating: 4.5,
    totalReviews: 45,
    totalEarnings: 0,
    totalSpent: 8900,
    activeListings: 0,
    primaryCategory: "Computers",
  },
  {
    id: "U004",
    name: "Sarah Davis",
    email: "sarah.davis@email.com",
    role: "both",
    joinDate: "2024-08-12",
    location: "Miami, FL",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    rating: 4.7,
    totalReviews: 98,
    totalEarnings: 67800,
    totalSpent: 15600,
    activeListings: 6,
    primaryCategory: "Real Estate",
    subscription: "standard",
  },
  {
    id: "U005",
    name: "David Wilson",
    email: "david.w@email.com",
    role: "buyer",
    joinDate: "2025-02-01",
    location: "Seattle, WA",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
    rating: 4.6,
    totalReviews: 23,
    totalEarnings: 0,
    totalSpent: 5400,
    activeListings: 0,
    primaryCategory: "Computers",
  },
  {
    id: "U006",
    name: "Lisa Anderson",
    email: "lisa.a@email.com",
    role: "seller",
    joinDate: "2024-04-05",
    location: "Austin, TX",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Lisa",
    rating: 4.9,
    totalReviews: 189,
    totalEarnings: 78900,
    totalSpent: 4200,
    activeListings: 15,
    primaryCategory: "Real Estate",
    subscription: "standard",
  },
  {
    id: "U007",
    name: "Robert Taylor",
    email: "rob.taylor@email.com",
    role: "both",
    joinDate: "2024-06-18",
    location: "Boston, MA",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Robert",
    rating: 4.8,
    totalReviews: 124,
    totalEarnings: 52300,
    totalSpent: 18900,
    activeListings: 9,
    primaryCategory: "Furniture & Decor",
    subscription: "standard",
  },
  {
    id: "U008",
    name: "Jennifer Martinez",
    email: "j.martinez@email.com",
    role: "seller",
    joinDate: "2024-07-22",
    location: "Denver, CO",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jennifer",
    rating: 4.7,
    totalReviews: 87,
    totalEarnings: 34500,
    totalSpent: 1200,
    activeListings: 7,
    primaryCategory: "Computers",
  },
  {
    id: "U009",
    name: "James White",
    email: "james.white@email.com",
    role: "buyer",
    joinDate: "2025-03-01",
    location: "Portland, OR",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=James",
    rating: 4.4,
    totalReviews: 12,
    totalEarnings: 0,
    totalSpent: 3200,
    activeListings: 0,
    primaryCategory: "Food",
  },
  {
    id: "U010",
    name: "Patricia Garcia",
    email: "patricia.g@email.com",
    role: "both",
    joinDate: "2024-09-10",
    location: "San Francisco, CA",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Patricia",
    rating: 4.9,
    totalReviews: 201,
    totalEarnings: 95600,
    totalSpent: 21400,
    activeListings: 18,
    primaryCategory: "Real Estate",
  },
];

// Listings mock data
export const listings: Listing[] = [
  {
    id: "L001",
    sellerId: "U001",
    title: "iPhone 15 Pro Max",
    category: "Electronics",
    type: "product",
    price: 1200,
    location: "New York, NY",
    status: "sold",
    createdDate: "2026-03-15",
    views: 245,
    inquiries: 23,
  },
  {
    id: "L002",
    sellerId: "U002",
    title: "2-Bedroom Downtown Apartment",
    category: "Real Estate",
    type: "property",
    price: 3000,
    location: "Los Angeles, CA",
    status: "rented",
    createdDate: "2026-03-10",
    views: 567,
    inquiries: 45,
  },
  {
    id: "L003",
    sellerId: "U001",
    title: "Gaming Chair Pro",
    category: "Furniture",
    type: "product",
    price: 350,
    location: "New York, NY",
    status: "active",
    createdDate: "2026-03-20",
    views: 123,
    inquiries: 8,
  },
  {
    id: "L004",
    sellerId: "U004",
    title: "Luxury Condo with Ocean View",
    category: "Real Estate",
    type: "property",
    price: 5000,
    location: "Miami, FL",
    status: "rented",
    createdDate: "2026-03-12",
    views: 892,
    inquiries: 67,
  },
  {
    id: "L005",
    sellerId: "U001",
    title: "MacBook Pro M3",
    category: "Electronics",
    type: "product",
    price: 900,
    location: "New York, NY",
    status: "sold",
    createdDate: "2026-03-08",
    views: 334,
    inquiries: 29,
  },
  {
    id: "L006",
    sellerId: "U006",
    title: "Studio Apartment Near Campus",
    category: "Real Estate",
    type: "property",
    price: 1500,
    location: "Austin, TX",
    status: "rented",
    createdDate: "2026-03-14",
    views: 423,
    inquiries: 34,
  },
  {
    id: "L007",
    sellerId: "U007",
    title: "Modern Sofa Set",
    category: "Furniture",
    type: "product",
    price: 500,
    location: "Boston, MA",
    status: "active",
    createdDate: "2026-03-22",
    views: 156,
    inquiries: 12,
  },
  {
    id: "L008",
    sellerId: "U008",
    title: "Gaming Laptop RTX 4090",
    category: "Electronics",
    type: "product",
    price: 1800,
    location: "Denver, CO",
    status: "active",
    createdDate: "2026-03-25",
    views: 289,
    inquiries: 19,
  },
  {
    id: "L009",
    sellerId: "U010",
    title: "3-Bedroom Penthouse",
    category: "Real Estate",
    type: "property",
    price: 7500,
    location: "San Francisco, CA",
    status: "active",
    createdDate: "2026-03-18",
    views: 712,
    inquiries: 52,
  },
  {
    id: "L010",
    sellerId: "U002",
    title: "Vintage Designer Jacket",
    category: "Clothing",
    type: "product",
    price: 250,
    location: "Los Angeles, CA",
    status: "sold",
    createdDate: "2026-03-05",
    views: 198,
    inquiries: 15,
  },
];

// Transactions mock data
export const transactions: Transaction[] = [
  {
    id: "TXN-001234",
    buyerId: "U003",
    sellerId: "U001",
    listingId: "L001",
    amount: 1200,
    status: "completed",
    date: "2026-03-18",
    time: "14:32",
    location: "New York, NY",
  },
  {
    id: "TXN-001233",
    buyerId: "U007",
    sellerId: "U002",
    listingId: "L002",
    amount: 3000,
    status: "completed",
    date: "2026-03-18",
    time: "10:15",
    location: "Los Angeles, CA",
  },
  {
    id: "TXN-001232",
    buyerId: "U009",
    sellerId: "U001",
    listingId: "L003",
    amount: 350,
    status: "pending",
    date: "2026-03-17",
    time: "16:45",
    location: "New York, NY",
  },
  {
    id: "TXN-001231",
    buyerId: "U010",
    sellerId: "U004",
    listingId: "L004",
    amount: 5000,
    status: "completed",
    date: "2026-03-17",
    time: "11:20",
    location: "Miami, FL",
  },
  {
    id: "TXN-001230",
    buyerId: "U005",
    sellerId: "U001",
    listingId: "L005",
    amount: 900,
    status: "completed",
    date: "2026-03-16",
    time: "09:30",
    location: "New York, NY",
    reportId: "REP-002",
  },
  {
    id: "TXN-001229",
    buyerId: "U003",
    sellerId: "U006",
    listingId: "L006",
    amount: 1500,
    status: "completed",
    date: "2026-03-16",
    time: "13:50",
    location: "Austin, TX",
  },
  {
    id: "TXN-001228",
    buyerId: "U004",
    sellerId: "U002",
    listingId: "L010",
    amount: 250,
    status: "completed",
    date: "2026-03-15",
    time: "15:22",
    location: "Los Angeles, CA",
  },
  {
    id: "TXN-001227",
    buyerId: "U005",
    sellerId: "U007",
    listingId: "L007",
    amount: 500,
    status: "pending",
    date: "2026-03-15",
    time: "12:10",
    location: "Boston, MA",
  },
  {
    id: "TXN-001226",
    buyerId: "U003",
    sellerId: "U008",
    listingId: "L008",
    amount: 1800,
    status: "completed",
    date: "2026-03-14",
    time: "14:55",
    location: "Denver, CO",
    reportId: "REP-001",
  },
  {
    id: "TXN-001225",
    buyerId: "U007",
    sellerId: "U010",
    listingId: "L009",
    amount: 7500,
    status: "pending",
    date: "2026-03-14",
    time: "10:40",
    location: "San Francisco, CA",
  },
];

// Reviews mock data
export const reviews: Review[] = [
  {
    id: "R001",
    fromUserId: "U003",
    toUserId: "U001",
    transactionId: "TXN-001234",
    rating: 5,
    comment: "Great seller! Item exactly as described. Fast shipping!",
    date: "2026-03-19",
  },
  {
    id: "R002",
    fromUserId: "U007",
    toUserId: "U002",
    transactionId: "TXN-001233",
    rating: 5,
    comment: "Beautiful apartment, exactly as shown. Landlord is very responsive!",
    date: "2026-03-19",
  },
  {
    id: "R003",
    fromUserId: "U010",
    toUserId: "U004",
    transactionId: "TXN-001231",
    rating: 5,
    comment: "Amazing property! Sarah was professional and helpful throughout.",
    date: "2026-03-18",
  },
  {
    id: "R004",
    fromUserId: "U003",
    toUserId: "U006",
    transactionId: "TXN-001229",
    rating: 4,
    comment: "Good apartment, close to campus. Communication could be better.",
    date: "2026-03-17",
  },
  {
    id: "R005",
    fromUserId: "U004",
    toUserId: "U002",
    transactionId: "TXN-001228",
    rating: 5,
    comment: "Love the jacket! Authentic and in great condition.",
    date: "2026-03-16",
  },
  {
    id: "R006",
    fromUserId: "U003",
    toUserId: "U008",
    transactionId: "TXN-001226",
    rating: 5,
    comment: "Perfect laptop for gaming. Seller was very knowledgeable.",
    date: "2026-03-15",
  },
];

// Reports mock data
export const reports: Report[] = [
  {
    id: "REP-001",
    reporterId: "U003",
    reportedUserId: "U008",
    reason: "Fraudulent listing",
    description: "The laptop received was not as described. It had significant damage that was not mentioned in the listing.",
    status: "pending",
    date: "2026-03-20",
    relatedTransactionId: "TXN-001226",
  },
  {
    id: "REP-002",
    reporterId: "U005",
    reportedUserId: "U001",
    reason: "Non-delivery",
    description: "Paid for the MacBook but never received it. Seller stopped responding to messages.",
    status: "pending",
    date: "2026-03-19",
    relatedTransactionId: "TXN-001230",
  },
  {
    id: "REP-003",
    reporterId: "U009",
    reportedUserId: "U007",
    reason: "Harassment",
    description: "Seller became aggressive and sent threatening messages after I asked questions about the product.",
    status: "reviewed",
    date: "2026-03-17",
  },
];

// Revenue data for charts (multi-year support)
export const revenueDataByYear: Record<string, { month: string; products: number; apartments: number }[]> = {
  "2024": [
    { month: "Jan", products: 32000, apartments: 21000 },
    { month: "Feb", products: 38000, apartments: 25000 },
    { month: "Mar", products: 35000, apartments: 28000 },
    { month: "Apr", products: 42000, apartments: 31000 },
    { month: "May", products: 39000, apartments: 35000 },
    { month: "Jun", products: 48000, apartments: 40000 },
    { month: "Jul", products: 52000, apartments: 43000 },
    { month: "Aug", products: 49000, apartments: 46000 },
    { month: "Sep", products: 55000, apartments: 50000 },
    { month: "Oct", products: 58000, apartments: 52000 },
    { month: "Nov", products: 62000, apartments: 55000 },
    { month: "Dec", products: 68000, apartments: 59000 },
  ],
  "2025": [
    { month: "Jan", products: 45000, apartments: 32000 },
    { month: "Feb", products: 52000, apartments: 38000 },
    { month: "Mar", products: 48000, apartments: 42000 },
    { month: "Apr", products: 61000, apartments: 45000 },
    { month: "May", products: 55000, apartments: 51000 },
    { month: "Jun", products: 67000, apartments: 58000 },
    { month: "Jul", products: 72000, apartments: 62000 },
    { month: "Aug", products: 69000, apartments: 65000 },
    { month: "Sep", products: 78000, apartments: 70000 },
    { month: "Oct", products: 82000, apartments: 73000 },
    { month: "Nov", products: 88000, apartments: 77000 },
    { month: "Dec", products: 95000, apartments: 82000 },
  ],
  "2026": [
    { month: "Jan", products: 58000, apartments: 45000 },
    { month: "Feb", products: 65000, apartments: 52000 },
    { month: "Mar", products: 72000, apartments: 62000 },
  ],
};

// Category data by type
export const categoryDataByType: Record<string, { category: string; sales: number }[]> = {
  "all": [
    { category: "Shop", sales: 1245 },
    { category: "Furniture & Decor", sales: 982 },
    { category: "Fashion", sales: 856 },
    { category: "Home Appliances", sales: 745 },
    { category: "Phones & Accessories", sales: 634 },
    { category: "Computers", sales: 521 },
    { category: "Food", sales: 412 },
    { category: "Vehicle", sales: 398 },
  ],
  "Shop": [
    { category: "Multi-item stores", sales: 1245 },
  ],
  "Furniture & Decor": [
    { category: "Sofas", sales: 342 },
    { category: "Chairs", sales: 298 },
    { category: "Tables", sales: 201 },
    { category: "Decor", sales: 141 },
  ],
  "Fashion": [
    { category: "Jackets", sales: 289 },
    { category: "Shoes", sales: 256 },
    { category: "Pants", sales: 178 },
    { category: "Shirts", sales: 133 },
  ],
  "Home Appliances": [
    { category: "Kitchen", sales: 312 },
    { category: "Laundry", sales: 234 },
    { category: "Cleaning", sales: 199 },
  ],
  "Phones & Accessories": [
    { category: "Smartphones", sales: 456 },
    { category: "Cases", sales: 98 },
    { category: "Chargers", sales: 80 },
  ],
  "Computers": [
    { category: "Laptops", sales: 389 },
    { category: "Desktops", sales: 132 },
  ],
  "Perfumes & Fragrances": [
    { category: "Men", sales: 156 },
    { category: "Women", sales: 187 },
    { category: "Unisex", sales: 89 },
  ],
  "Hair & Makeup": [
    { category: "Hair Care", sales: 134 },
    { category: "Makeup", sales: 178 },
    { category: "Skincare", sales: 145 },
  ],
  "Pets & Animals": [
    { category: "Pet Food", sales: 98 },
    { category: "Accessories", sales: 76 },
    { category: "Toys", sales: 54 },
  ],
  "Sports & Fitness": [
    { category: "Equipment", sales: 156 },
    { category: "Apparel", sales: 123 },
    { category: "Supplements", sales: 87 },
  ],
  "Medicine / Herbs": [
    { category: "Traditional Medicine", sales: 87 },
    { category: "Herbs", sales: 65 },
    { category: "Supplements", sales: 54 },
  ],
  "Vehicle": [
    { category: "Cars", sales: 234 },
    { category: "Motorcycles", sales: 98 },
    { category: "Parts", sales: 66 },
  ],
  "Art & Crafts": [
    { category: "Paintings", sales: 123 },
    { category: "Handmade", sales: 98 },
    { category: "Supplies", sales: 76 },
  ],
  "Farm Produce & Groceries": [
    { category: "Fresh Produce", sales: 234 },
    { category: "Groceries", sales: 189 },
    { category: "Organic", sales: 134 },
  ],
  "Food": [
    { category: "Prepared Food", sales: 234 },
    { category: "Baked Goods", sales: 98 },
    { category: "Catering", sales: 80 },
  ],
};

// User growth data by year
export const userGrowthDataByYear: Record<string, { month: string; users: number }[]> = {
  "2024": [
    { month: "Jan", users: 450 },
    { month: "Feb", users: 620 },
    { month: "Mar", users: 780 },
    { month: "Apr", users: 940 },
    { month: "May", users: 1150 },
    { month: "Jun", users: 1380 },
    { month: "Jul", users: 1620 },
    { month: "Aug", users: 1890 },
    { month: "Sep", users: 2180 },
    { month: "Oct", users: 2490 },
    { month: "Nov", users: 2820 },
    { month: "Dec", users: 3200 },
  ],
  "2025": [
    { month: "Jan", users: 1200 },
    { month: "Feb", users: 1580 },
    { month: "Mar", users: 1920 },
    { month: "Apr", users: 2340 },
    { month: "May", users: 2890 },
    { month: "Jun", users: 3450 },
    { month: "Jul", users: 4250 },
    { month: "Aug", users: 4890 },
    { month: "Sep", users: 5620 },
    { month: "Oct", users: 6380 },
    { month: "Nov", users: 7150 },
    { month: "Dec", users: 8000 },
  ],
  "2026": [
    { month: "Jan", users: 2340 },
    { month: "Feb", users: 3120 },
    { month: "Mar", users: 4250 },
  ],
};

// Helper functions to get data
export const getUserById = (id: string): User | undefined => {
  return users.find(user => user.id === id);
};

export const getListingById = (id: string): Listing | undefined => {
  return listings.find(listing => listing.id === id);
};

export const getUserListings = (userId: string): Listing[] => {
  return listings.filter(listing => listing.sellerId === userId);
};

export const getUserTransactionsAsSeller = (userId: string): Transaction[] => {
  return transactions.filter(txn => txn.sellerId === userId);
};

export const getUserTransactionsAsBuyer = (userId: string): Transaction[] => {
  return transactions.filter(txn => txn.buyerId === userId);
};

export const getUserReviewsReceived = (userId: string): Review[] => {
  return reviews.filter(review => review.toUserId === userId);
};

export const getUserReviewsGiven = (userId: string): Review[] => {
  return reviews.filter(review => review.fromUserId === userId);
};

export const getReportById = (id: string): Report | undefined => {
  return reports.find(report => report.id === id);
};

export const getReportsByUser = (userId: string): Report[] => {
  return reports.filter(report => report.reporterId === userId || report.reportedUserId === userId);
};

export const getReportsAgainstUser = (userId: string): Report[] => {
  return reports.filter(report => report.reportedUserId === userId);
};

export const getReportsByReporter = (userId: string): Report[] => {
  return reports.filter(report => report.reporterId === userId);
};
