import room1 from "./room1.jpg";
import room2 from "./room2.jpg";
import room3 from "./room3.jpg";
import room4 from "./room4.jpg";
import room5 from "./room5.jpg";
import room6 from "./room6.jpg";
import room7 from "./room7.jpg";
import room8 from "./room8.jpg";
import room9 from "./room9.jpg";
import room10 from "./room10.jpg";
import room11 from "./room11.jpg";
import room12 from "./room12.jpg";
import room13 from "./room13.jpg";
import room14 from "./room14.jpg";
import room15 from "./room15.jpg";

import bali_hotel from "./bali_hotel1.jpg";
import london_hotel from "./london_hotel.jpg";
import malaysia_hotel from "./malaysia_hotel.jpg";
import dubai_hotel from "./dubai_hotel.jpg";

import hero from "./heroImage.png";
import hotel1 from "./hotel1.jpg";
import hotel2 from "./hotel2.jpg";

import bali from "./Bali.jpg";
import paris from "./paris.jpg";
import dubai from "./dubai.jpg";
import malaysia from "./malaysia.jpg";
import london from "./london.jpg";
import thailand from "./Thailand.jpg";

import desthero from "./destination.jpg";
import abouthero from "./heroabout.jpg";

import {
  FaHotel,
  FaSwimmingPool,
  FaUtensils,
  FaWifi,
  FaSpa,
  FaConciergeBell,
} from "react-icons/fa";

export const assests = {
  hero,
  hotel1,
  hotel2,
  desthero,
  abouthero,
  room1,
  room2,
};

export const inititialValue = {
  destination: "",
  checkin: "",
  checkout: "",
  people: 1,
};

export const cardFeatures = [
  {
    id: 1,
    title: "Luxury Rooms",
    description: "Experience elegant interiors and exceptional comfort.",
    icon: FaHotel,
  },
  {
    id: 2,
    title: "Swimming Pool",
    description: "Relax and refresh yourself in our beautiful swimming pool.",
    icon: FaSwimmingPool,
  },
  {
    id: 3,
    title: "Fine Dining",
    description: "Enjoy delicious cuisines prepared by expert chefs.",
    icon: FaUtensils,
  },
  {
    id: 4,
    title: "Free Wi-Fi",
    description: "Stay connected with complimentary high-speed internet.",
    icon: FaWifi,
  },
  {
    id: 5,
    title: "Spa & Wellness",
    description: "Rejuvenate yourself with relaxing spa services.",
    icon: FaSpa,
  },
  {
    id: 6,
    title: "Room Service",
    description: "Enjoy convenient room service whenever you need it.",
    icon: FaConciergeBell,
  },
];

export const destination = [
  {
    img: bali,
    location: "Indonesia",
    city: "Bali",
  },
  {
    img: dubai,
    location: "UAE",
    city: "Dubai",
  },
  {
    img: paris,
    location: "Europe",
    city: "Paris",
  },
  {
    img: london,
    location: "UK",
    city: "London",
  },
  {
    img: malaysia,
    location: "Asia",
    city: "Malaysia",
  },
  {
    img: thailand,
    location: "South-east Asia",
    city: "Thailand",
  },
];

export const room_list = [
  // BALI
  {
    id: "1",
    name: "Standard Single Room",
    hotelName: "Bali Comfort Stay",
    location: "Bali, Indonesia",
    img: room1,
    desc: "A cozy and affordable room with modern facilities and beautiful tropical surroundings.",
    rating: 4.5,
    reviews: 128,
    price: "₹10,000",
    status: "Available",
    guests: 1,
    beds: "1 Single Bed",
    roomSize: "250 sq.ft",
    checkIn: "1:00 PM",
    checkOut: "10:00 AM",
    amenities: ["Free Wi-Fi", "Swimming Pool", "Breakfast", "Room Service"],
    facilities: ["Private Bathroom", "Single Bed", "Work Desk", "Wardrobe"],
    address: "Seminyak, Bali, Indonesia",
    highlights: [
      "Close to local cafes",
      "Peaceful surroundings",
      "Budget-friendly stay",
    ],
  },
  {
    id: "2",
    name: "Luxury Beach Villa",
    hotelName: "Palm Paradise Resort",
    location: "Bali, Indonesia",
    img: room2,
    desc: "Experience a luxurious tropical stay with private outdoor seating and stunning beach views.",
    rating: 4.9,
    reviews: 245,
    price: "₹22,000",
    status: "Top Rated",
    guests: 2,
    beds: "1 King Bed",
    roomSize: "650 sq.ft",
    checkIn: "2:00 PM",
    checkOut: "11:00 AM",
    amenities: ["Free Wi-Fi", "Private Pool", "Spa", "Restaurant"],
    facilities: ["King Bed", "Ocean View", "Private Balcony", "Bathtub"],
    address: "Kuta, Bali, Indonesia",
    highlights: ["Beach access", "Private pool", "Luxury interiors"],
  },

  // MALAYSIA
  {
    id: "3",
    name: "Luxury Suite",
    hotelName: "Royal Garden Resort",
    location: "Malaysia",
    img: room3,
    desc: "A beautifully designed luxury suite with premium interiors and breathtaking garden views.",
    rating: 4.9,
    reviews: 312,
    price: "₹23,000",
    status: "Top Rated",
    guests: 3,
    beds: "1 King Bed + Sofa Bed",
    roomSize: "650 sq.ft",
    checkIn: "3:00 PM",
    checkOut: "12:00 PM",
    amenities: ["Free Wi-Fi", "Spa", "Swimming Pool", "Restaurant"],
    facilities: [
      "Private Balcony",
      "Luxury Bathroom",
      "Garden View",
      "Smart TV",
    ],
    address: "Kuala Lumpur, Malaysia",
    highlights: ["Tropical garden views", "Premium spa", "Fine dining"],
  },
  {
    id: "4",
    name: "Deluxe City Room",
    hotelName: "Skyline Grand Hotel",
    location: "Malaysia",
    img: room4,
    desc: "A modern city hotel room featuring stylish furniture, comfortable bedding and beautiful city views.",
    rating: 4.7,
    reviews: 198,
    price: "₹16,000",
    status: "Popular",
    guests: 2,
    beds: "1 Queen Bed",
    roomSize: "450 sq.ft",
    checkIn: "2:00 PM",
    checkOut: "11:00 AM",
    amenities: ["Free Wi-Fi", "Gym", "Restaurant", "Room Service"],
    facilities: ["Queen Bed", "City View", "Work Desk", "Smart TV"],
    address: "Bukit Bintang, Kuala Lumpur, Malaysia",
    highlights: ["Central location", "Shopping nearby", "Modern interiors"],
  },

  // DUBAI
  {
    id: "5",
    name: "Deluxe Double Room",
    hotelName: "Grand Palace Hotel",
    location: "Dubai, UAE",
    img: room5,
    desc: "A spacious and elegant room with modern interiors, comfortable bedding and beautiful city views.",
    rating: 4.8,
    reviews: 245,
    price: "₹13,000",
    status: "Popular",
    guests: 2,
    beds: "1 King Bed",
    roomSize: "450 sq.ft",
    checkIn: "2:00 PM",
    checkOut: "11:00 AM",
    amenities: ["Free Wi-Fi", "Swimming Pool", "Room Service", "Smart TV"],
    facilities: ["Private Bathroom", "King Size Bed", "City View", "Work Desk"],
    address: "Downtown Dubai, Dubai, UAE",
    highlights: [
      "Near tourist attractions",
      "Complimentary breakfast",
      "24-hour front desk",
    ],
  },
  {
    id: "6",
    name: "Premium Ocean View Room",
    hotelName: "Azure Beach Resort",
    location: "Dubai, UAE",
    img: room6,
    desc: "Enjoy stunning ocean views from this premium room with exclusive resort facilities.",
    rating: 4.9,
    reviews: 354,
    price: "₹19,000",
    status: "Top Rated",
    guests: 2,
    beds: "1 King Bed",
    roomSize: "520 sq.ft",
    checkIn: "2:00 PM",
    checkOut: "12:00 PM",
    amenities: ["Private Beach", "Infinity Pool", "Spa", "Restaurant"],
    facilities: ["Ocean View Balcony", "King Bed", "Bathtub", "Mini Bar"],
    address: "Palm Jumeirah, Dubai, UAE",
    highlights: ["Ocean views", "Private beach access", "Luxury resort"],
  },

  // THAILAND
  {
    id: "7",
    name: "Tropical Deluxe Room",
    hotelName: "Phuket Paradise Resort",
    location: "Thailand",
    img: room7,
    desc: "A relaxing tropical room with elegant interiors, comfortable bedding and beautiful beach surroundings.",
    rating: 4.8,
    reviews: 215,
    price: "₹14,000",
    status: "Popular",
    guests: 2,
    beds: "1 King Bed",
    roomSize: "480 sq.ft",
    checkIn: "2:00 PM",
    checkOut: "11:00 AM",
    amenities: ["Free Wi-Fi", "Swimming Pool", "Beach Access", "Restaurant"],
    facilities: ["King Bed", "Private Balcony", "Garden View", "Smart TV"],
    address: "Patong Beach, Phuket, Thailand",
    highlights: [
      "Near the beach",
      "Tropical surroundings",
      "Outdoor swimming pool",
    ],
  },
  {
    id: "8",
    name: "Luxury Pool Suite",
    hotelName: "Bangkok Royal Stay",
    location: "Thailand",
    img: room8,
    desc: "An elegant suite offering premium comfort, modern facilities and a peaceful private pool experience.",
    rating: 4.9,
    reviews: 289,
    price: "₹21,000",
    status: "Top Rated",
    guests: 3,
    beds: "1 King Bed + Sofa Bed",
    roomSize: "700 sq.ft",
    checkIn: "3:00 PM",
    checkOut: "12:00 PM",
    amenities: ["Free Wi-Fi", "Private Pool", "Spa", "Gym"],
    facilities: ["King Bed", "Luxury Bathroom", "Lounge Area", "Smart TV"],
    address: "Sukhumvit, Bangkok, Thailand",
    highlights: ["Private pool", "Premium spa", "Central location"],
  },

  // LONDON
  {
    id: "9",
    name: "Family Room",
    hotelName: "London Grand Residency",
    location: "London, UK",
    img: room9,
    desc: "A spacious family-friendly room with comfortable bedding and elegant interiors.",
    rating: 4.7,
    reviews: 198,
    price: "₹40,000",
    status: "Popular",
    guests: 4,
    beds: "2 Queen Beds",
    roomSize: "750 sq.ft",
    checkIn: "2:00 PM",
    checkOut: "11:00 AM",
    amenities: ["Free Wi-Fi", "Restaurant", "Room Service", "Gym"],
    facilities: ["Two Queen Beds", "Private Bathroom", "Sofa", "Smart TV"],
    address: "Westminster, London, UK",
    highlights: [
      "Family-friendly stay",
      "Near shopping destinations",
      "Spacious lounge",
    ],
  },
  {
    id: "10",
    name: "Modern Studio Apartment",
    hotelName: "Urban Living Suites",
    location: "London, UK",
    img: room10,
    desc: "A modern studio apartment with stylish furniture and convenient facilities for extended stays.",
    rating: 4.7,
    reviews: 218,
    price: "₹15,000",
    status: "Available",
    guests: 2,
    beds: "1 Double Bed",
    roomSize: "420 sq.ft",
    checkIn: "3:00 PM",
    checkOut: "11:00 AM",
    amenities: ["Free Wi-Fi", "Kitchen", "Laundry", "Gym"],
    facilities: ["Double Bed", "Kitchenette", "Dining Table", "Work Desk"],
    address: "Canary Wharf, London, UK",
    highlights: [
      "Fully equipped kitchenette",
      "Ideal for extended stays",
      "Modern interiors",
    ],
  },

  // PARIS
  {
    id: "11",
    name: "Executive Room",
    hotelName: "Paris Elite Hotel",
    location: "Paris, France",
    img: room11,
    desc: "A stylish executive room featuring sophisticated decor, premium furnishings and a relaxing atmosphere.",
    rating: 4.9,
    reviews: 287,
    price: "₹23,000",
    status: "Top Rated",
    guests: 2,
    beds: "1 King Bed",
    roomSize: "500 sq.ft",
    checkIn: "3:00 PM",
    checkOut: "12:00 PM",
    amenities: ["Free Wi-Fi", "Business Lounge", "Gym", "Restaurant"],
    facilities: ["King Bed", "Work Desk", "City View", "Luxury Bathroom"],
    address: "Champs-Élysées, Paris, France",
    highlights: ["Elegant city views", "Business facilities", "Premium dining"],
  },
  {
    id: "12",
    name: "Romantic Luxury Suite",
    hotelName: "Eiffel View Palace",
    location: "Paris, France",
    img: room12,
    desc: "Enjoy a romantic stay in a beautifully designed suite with elegant interiors and stunning city views.",
    rating: 5.0,
    reviews: 389,
    price: "₹35,000",
    status: "Popular",
    guests: 2,
    beds: "1 King Bed",
    roomSize: "700 sq.ft",
    checkIn: "2:00 PM",
    checkOut: "12:00 PM",
    amenities: ["Free Wi-Fi", "Spa", "Restaurant", "Room Service"],
    facilities: ["King Bed", "Eiffel View", "Private Balcony", "Bathtub"],
    address: "Near Eiffel Tower, Paris, France",
    highlights: ["Romantic city views", "Luxury interiors", "Premium dining"],
  },
];
