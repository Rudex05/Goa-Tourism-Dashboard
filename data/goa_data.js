// GOA TOURISM DATASET — Power BI Style Analytics
const goaData = {

  summary: {
    totalTourists2023: 8700000,
    domesticTourists: 7400000,
    foreignTourists: 1300000,
    revenueINRCr: 14200,
    avgStayDays: 4.2,
    hotelOccupancy: 74.3,
    topNationality: "UK",
    peakMonth: "December",
  },

  yearlyTrend: [
    { year: 2015, domestic: 5100000, foreign: 512000, revenue: 7800 },
    { year: 2016, domestic: 5400000, foreign: 542000, revenue: 8300 },
    { year: 2017, domestic: 5700000, foreign: 578000, revenue: 8900 },
    { year: 2018, domestic: 6100000, foreign: 612000, revenue: 9700 },
    { year: 2019, domestic: 6500000, foreign: 640000, revenue: 10400 },
    { year: 2020, domestic: 2100000, foreign: 38000,  revenue: 3100 },  // COVID
    { year: 2021, domestic: 3200000, foreign: 62000,  revenue: 4800 },
    { year: 2022, domestic: 6300000, foreign: 820000, revenue: 11200 },
    { year: 2023, domestic: 7400000, foreign: 1300000, revenue: 14200 },
  ],

  monthlyFootfall: [
    { month: "Jan", tourists: 1050000, foreign: 180000, occupancy: 89 },
    { month: "Feb", tourists: 980000,  foreign: 165000, occupancy: 85 },
    { month: "Mar", tourists: 820000,  foreign: 120000, occupancy: 74 },
    { month: "Apr", tourists: 520000,  foreign: 60000,  occupancy: 52 },
    { month: "May", tourists: 280000,  foreign: 20000,  occupancy: 35 },
    { month: "Jun", tourists: 210000,  foreign: 8000,   occupancy: 28 },
    { month: "Jul", tourists: 240000,  foreign: 10000,  occupancy: 32 },
    { month: "Aug", tourists: 270000,  foreign: 12000,  occupancy: 34 },
    { month: "Sep", tourists: 350000,  foreign: 22000,  occupancy: 40 },
    { month: "Oct", tourists: 580000,  foreign: 80000,  occupancy: 58 },
    { month: "Nov", tourists: 820000,  foreign: 140000, occupancy: 76 },
    { month: "Dec", tourists: 1180000, foreign: 483000, occupancy: 94 },
  ],

  topSourceStates: [
    { state: "Maharashtra",   tourists: 2100000, share: 28.4 },
    { state: "Karnataka",     tourists: 1200000, share: 16.2 },
    { state: "Delhi / NCR",   tourists: 980000,  share: 13.2 },
    { state: "Tamil Nadu",    tourists: 620000,  share: 8.4 },
    { state: "Gujarat",       tourists: 510000,  share: 6.9 },
    { state: "Telangana",     tourists: 420000,  share: 5.7 },
    { state: "West Bengal",   tourists: 380000,  share: 5.1 },
    { state: "Rajasthan",     tourists: 290000,  share: 3.9 },
    { state: "Others",        tourists: 900000,  share: 12.2 },
  ],

  foreignNationalities: [
    { country: "UK",        tourists: 310000, share: 23.8 },
    { country: "Russia",    tourists: 220000, share: 16.9 },
    { country: "Germany",   tourists: 180000, share: 13.8 },
    { country: "USA",       tourists: 150000, share: 11.5 },
    { country: "France",    tourists: 120000, share: 9.2 },
    { country: "Australia", tourists: 95000,  share: 7.3 },
    { country: "Israel",    tourists: 80000,  share: 6.2 },
    { country: "Others",    tourists: 145000, share: 11.2 },
  ],

  destinations: [
    { name: "Calangute Beach",    region: "North", type: "Beach",    visitors: 2100000, rating: 4.2, category: "popular" },
    { name: "Baga Beach",         region: "North", type: "Beach",    visitors: 1800000, rating: 4.0, category: "popular" },
    { name: "Anjuna Beach",       region: "North", type: "Beach",    visitors: 1200000, rating: 4.1, category: "popular" },
    { name: "Palolem Beach",      region: "South", type: "Beach",    visitors: 980000,  rating: 4.6, category: "serene" },
    { name: "Colva Beach",        region: "South", type: "Beach",    visitors: 720000,  rating: 4.3, category: "serene" },
    { name: "Basilica of Bom Jesus", region: "Central", type: "Heritage", visitors: 650000, rating: 4.7, category: "heritage" },
    { name: "Fort Aguada",        region: "North", type: "Heritage", visitors: 580000,  rating: 4.5, category: "heritage" },
    { name: "Dudhsagar Falls",    region: "East",  type: "Nature",   visitors: 420000,  rating: 4.8, category: "nature" },
    { name: "Spice Plantations",  region: "East",  type: "Nature",   visitors: 310000,  rating: 4.4, category: "nature" },
    { name: "Casino Cruise",      region: "Panaji", type: "Entertainment", visitors: 280000, rating: 3.9, category: "entertainment" },
  ],

  revenueBySegment: [
    { segment: "Accommodation", revenue: 5200, share: 36.6 },
    { segment: "Food & Beverage", revenue: 3400, share: 23.9 },
    { segment: "Water Sports",   revenue: 1800, share: 12.7 },
    { segment: "Transport",      revenue: 1600, share: 11.3 },
    { segment: "Shopping",       revenue: 1200, share: 8.5 },
    { segment: "Entertainment",  revenue: 1000, share: 7.0 },
  ],

  hotelCategories: [
    { type: "5-Star / Luxury", count: 28,  rooms: 4200, avgRate: 12000, occupancy: 82 },
    { type: "3-4 Star",        count: 142, rooms: 9800, avgRate: 4500,  occupancy: 76 },
    { type: "Budget / 1-2 Star", count: 380, rooms: 8200, avgRate: 1800, occupancy: 71 },
    { type: "Homestays / B&B",  count: 620, rooms: 3800, avgRate: 2200,  occupancy: 68 },
  ],

  touristProfile: [
    { category: "Solo Travellers",  share: 18 },
    { category: "Couples",          share: 32 },
    { category: "Families",         share: 28 },
    { category: "Groups / Friends", share: 22 },
  ],

  purposeOfVisit: [
    { purpose: "Beach & Leisure", share: 42 },
    { purpose: "Heritage & Culture", share: 18 },
    { purpose: "Food & Nightlife", share: 17 },
    { purpose: "Adventure Sports", share: 11 },
    { purpose: "Wellness & Yoga", share: 7 },
    { purpose: "Business / MICE", share: 5 },
  ],
};
