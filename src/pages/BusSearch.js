import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import { useAuth } from '../context/AuthContext';
import LogoutButton from './LogoutButton';
import '../styles/BusSearch.css';

// Andhra Pradesh and Telangana cities - expanded list
const cities = [
  'Hyderabad', 'Visakhapatnam', 'Vijayawada', 'Guntur', 'Tirupati',
  'Warangal', 'Nizamabad', 'Karimnagar', 'Khammam', 'Kurnool',
  'Nellore', 'Rajahmundry', 'Kakinada', 'Anantapur', 'Kadapa',
  'Eluru', 'Ongole', 'Machilipatnam', 'Adoni', 'Tenali',
  'Chittoor', 'Hindupur', 'Proddatur', 'Bhimavaram', 'Madanapalle',
  'Guntakal', 'Dharmavaram', 'Gudivada', 'Srikakulam', 'Nandyal',
  'Mancherial', 'Ramagundam', 'Nalgonda', 'Mahbubnagar', 'Sangareddy',
  'Miryalaguda', 'Siddipet', 'Jagtial', 'Tandur', 'Vikarabad',
  'Anakapalle', 'Bapatla', 'Chirala', 'Gudur', 'Kavali',
  'Markapur', 'Narasaraopet', 'Ponnur', 'Repalle', 'Sattenapalle',
  'Tadepalligudem', 'Tanuku', 'Tuni', 'Yemmiganur', 'Atmakur',
  'Badvel', 'Cuddapah', 'Jammalamadugu', 'Kamalapuram', 'Kodur',
  'Lavanur', 'Muddanuru', 'Mydukur', 'Pulivendla', 'Rajampet',
  'Rayachoti', 'Siddhout', 'Vempalle', 'Venkatagiri', 'Vontimitta',
  'Amalapuram', 'Palakollu', 'Nidadavole', 'Peddapuram', 'Samalkot',
  'Mandapeta', 'Yanam', 'Razole', 'Mummidivaram', 'Alluri Sitharama Raju',
  'Paderu', 'Araku Valley', 'Chintapalle', 'Gudem Kothaveeruni', 'Koyyuru',
  'Munchingi Puttu', 'Peda Bayalu', 'Rampachodavaram', 'Vararamachandrapuram', 'Y. Ramavaram'
];

// Mock bus data with Andhra Pradesh and Telangana routes - expanded with reverse routes and more travel companies
const mockBuses = [
  // Hyderabad to Visakhapatnam
  {
    id: '1',
    busName: 'Orange Travels',
    from: 'Hyderabad',
    to: 'Visakhapatnam',
    departure: '08:00 PM',
    arrival: '06:00 AM',
    duration: '10h 00m',
    price: 1200,
    seatsAvailable: 15,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Water Bottle', 'Blanket']
  },
  // Visakhapatnam to Hyderabad
  {
    id: '2',
    busName: 'SRS Travels',
    from: 'Visakhapatnam',
    to: 'Hyderabad',
    departure: '10:30 PM',
    arrival: '08:30 AM',
    duration: '10h 00m',
    price: 1200,
    seatsAvailable: 22,
    type: 'AC Sleeper',
    amenities: ['Charging Port', 'Water Bottle']
  },
  // Hyderabad to Vijayawada
  {
    id: '3',
    busName: 'Jabbar Travels',
    from: 'Hyderabad',
    to: 'Vijayawada',
    departure: '10:30 PM',
    arrival: '05:00 AM',
    duration: '6h 30m',
    price: 800,
    seatsAvailable: 22,
    type: 'AC Sleeper',
    amenities: ['Charging Port', 'Water Bottle']
  },
  // Vijayawada to Hyderabad
  {
    id: '4',
    busName: 'Sri Krishna Travels',
    from: 'Vijayawada',
    to: 'Hyderabad',
    departure: '09:00 PM',
    arrival: '02:30 AM',
    duration: '5h 30m',
    price: 800,
    seatsAvailable: 18,
    type: 'AC Seater',
    amenities: ['Charging Port', 'Water Bottle']
  },
  // Visakhapatnam to Vijayawada
  {
    id: '5',
    busName: 'City Travels',
    from: 'Visakhapatnam',
    to: 'Vijayawada',
    departure: '09:00 PM',
    arrival: '06:00 AM',
    duration: '9h 00m',
    price: 900,
    seatsAvailable: 18,
    type: 'AC Seater',
    amenities: ['Charging Port', 'Water Bottle']
  },
  // Vijayawada to Visakhapatnam
  {
    id: '6',
    busName: 'Morning Star Travels',
    from: 'Vijayawada',
    to: 'Visakhapatnam',
    departure: '11:00 PM',
    arrival: '08:00 AM',
    duration: '9h 00m',
    price: 900,
    seatsAvailable: 10,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies']
  },
  // Hyderabad to Tirupati
  {
    id: '7',
    busName: 'Luxury Express',
    from: 'Hyderabad',
    to: 'Tirupati',
    departure: '07:00 PM',
    arrival: '07:00 AM',
    duration: '12h 00m',
    price: 1500,
    seatsAvailable: 8,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies']
  },
  // Tirupati to Hyderabad
  {
    id: '8',
    busName: 'Comfort Lines',
    from: 'Tirupati',
    to: 'Hyderabad',
    departure: '10:00 PM',
    arrival: '10:00 AM',
    duration: '12h 00m',
    price: 1500,
    seatsAvailable: 20,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket']
  },
  // Warangal to Hyderabad
  {
    id: '9',
    busName: 'Andhra Travels',
    from: 'Warangal',
    to: 'Hyderabad',
    departure: '06:00 AM',
    arrival: '10:00 AM',
    duration: '4h 00m',
    price: 400,
    seatsAvailable: 25,
    type: 'Non-AC Seater',
    amenities: ['Charging Port']
  },
  // Hyderabad to Warangal
  {
    id: '10',
    busName: 'Kaveri Travels',
    from: 'Hyderabad',
    to: 'Warangal',
    departure: '02:00 PM',
    arrival: '06:00 PM',
    duration: '4h 00m',
    price: 400,
    seatsAvailable: 16,
    type: 'Non-AC Seater',
    amenities: ['Charging Port']
  },
  // Guntur to Hyderabad
  {
    id: '11',
    busName: 'Royal Express',
    from: 'Guntur',
    to: 'Hyderabad',
    departure: '10:00 PM',
    arrival: '05:00 AM',
    duration: '7h 00m',
    price: 750,
    seatsAvailable: 12,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket']
  },
  // Hyderabad to Guntur
  {
    id: '12',
    busName: 'Dolphin Travels',
    from: 'Hyderabad',
    to: 'Guntur',
    departure: '08:00 PM',
    arrival: '03:00 AM',
    duration: '7h 00m',
    price: 750,
    seatsAvailable: 12,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket']
  },
  // Nizamabad to Hyderabad
  {
    id: '13',
    busName: 'Garuda Travels',
    from: 'Nizamabad',
    to: 'Hyderabad',
    departure: '02:00 PM',
    arrival: '06:00 PM',
    duration: '4h 00m',
    price: 350,
    seatsAvailable: 20,
    type: 'Non-AC Seater',
    amenities: ['Charging Port']
  },
  // Hyderabad to Nizamabad
  {
    id: '14',
    busName: 'Punjab Travels',
    from: 'Hyderabad',
    to: 'Nizamabad',
    departure: '06:00 AM',
    arrival: '10:00 AM',
    duration: '4h 00m',
    price: 350,
    seatsAvailable: 4,
    type: 'Non-AC Seater',
    amenities: ['Charging Port']
  },
  // Kurnool to Hyderabad
  {
    id: '15',
    busName: 'Himalaya Express',
    from: 'Kurnool',
    to: 'Hyderabad',
    departure: '08:30 PM',
    arrival: '04:00 AM',
    duration: '7h 30m',
    price: 650,
    seatsAvailable: 14,
    type: 'AC Sleeper',
    amenities: ['Water Bottle', 'Blanket']
  },
  // Hyderabad to Kurnool
  {
    id: '16',
    busName: 'Kerala Express',
    from: 'Hyderabad',
    to: 'Kurnool',
    departure: '10:00 PM',
    arrival: '05:30 AM',
    duration: '7h 30m',
    price: 650,
    seatsAvailable: 8,
    type: 'AC Sleeper',
    amenities: ['Water Bottle', 'Blanket']
  },
  // Inter-state routes
  {
    id: '17',
    busName: 'Morning Star Travels',
    from: 'Hyderabad',
    to: 'Chennai',
    departure: '11:00 PM',
    arrival: '11:00 AM',
    duration: '12h 00m',
    price: 1800,
    seatsAvailable: 10,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow']
  },
  {
    id: '18',
    busName: 'Karnataka Express',
    from: 'Hyderabad',
    to: 'Bangalore',
    departure: '10:00 PM',
    arrival: '08:00 AM',
    duration: '10h 00m',
    price: 1300,
    seatsAvailable: 20,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Water Bottle', 'Blanket']
  },
  {
    id: '19',
    busName: 'Royal Express',
    from: 'Hyderabad',
    to: 'Mumbai',
    departure: '06:00 PM',
    arrival: '06:00 AM',
    duration: '12h 00m',
    price: 2200,
    seatsAvailable: 8,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow', 'Reading Light']
  },
  {
    id: '20',
    busName: 'Dolphin Travels',
    from: 'Hyderabad',
    to: 'Pune',
    departure: '08:00 PM',
    arrival: '08:00 AM',
    duration: '12h 00m',
    price: 2000,
    seatsAvailable: 12,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies']
  },
  {
    id: '21',
    busName: 'Garuda Travels',
    from: 'Hyderabad',
    to: 'Delhi',
    departure: '04:00 PM',
    arrival: '04:00 PM',
    duration: '24h 00m',
    price: 3500,
    seatsAvailable: 6,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow', 'Reading Light', 'Hot Meals']
  },
  {
    id: '22',
    busName: 'Sahara Travels',
    from: 'Hyderabad',
    to: 'Ahmedabad',
    departure: '02:00 PM',
    arrival: '02:00 PM',
    duration: '24h 00m',
    price: 3200,
    seatsAvailable: 9,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow']
  },
  {
    id: '23',
    busName: 'Tamil Nadu Travels',
    from: 'Hyderabad',
    to: 'Chennai',
    departure: '09:00 PM',
    arrival: '09:00 AM',
    duration: '12h 00m',
    price: 1600,
    seatsAvailable: 14,
    type: 'AC Sleeper',
    amenities: ['Charging Port', 'Water Bottle', 'Blanket', 'Snacks']
  },
  {
    id: '24',
    busName: 'Maharashtra Travels',
    from: 'Hyderabad',
    to: 'Mumbai',
    departure: '07:00 PM',
    arrival: '07:00 AM',
    duration: '12h 00m',
    price: 2100,
    seatsAvailable: 11,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies']
  },
  {
    id: '25',
    busName: 'Gujarat Express',
    from: 'Hyderabad',
    to: 'Ahmedabad',
    departure: '03:00 PM',
    arrival: '03:00 PM',
    duration: '24h 00m',
    price: 3100,
    seatsAvailable: 7,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow']
  },
  {
    id: '26',
    busName: 'Rajasthan Royal',
    from: 'Hyderabad',
    to: 'Jaipur',
    departure: '01:00 PM',
    arrival: '01:00 PM',
    duration: '24h 00m',
    price: 3800,
    seatsAvailable: 5,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow', 'Reading Light', 'Hot Meals']
  },
  {
    id: '27',
    busName: 'Kerala Express',
    from: 'Hyderabad',
    to: 'Kochi',
    departure: '05:00 PM',
    arrival: '05:00 PM',
    duration: '24h 00m',
    price: 2900,
    seatsAvailable: 8,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow']
  },
  {
    id: '28',
    busName: 'Goa Beach Travels',
    from: 'Hyderabad',
    to: 'Goa',
    departure: '12:00 AM',
    arrival: '12:00 AM',
    duration: '24h 00m',
    price: 2800,
    seatsAvailable: 10,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow']
  },
  {
    id: '29',
    busName: 'West Bengal Express',
    from: 'Hyderabad',
    to: 'Kolkata',
    departure: '08:00 AM',
    arrival: '08:00 AM',
    duration: '24h 00m',
    price: 3600,
    seatsAvailable: 6,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow', 'Reading Light', 'Hot Meals']
  },
  {
    id: '30',
    busName: 'Punjab Travels',
    from: 'Hyderabad',
    to: 'Amritsar',
    departure: '06:00 AM',
    arrival: '06:00 AM',
    duration: '48h 00m',
    price: 4500,
    seatsAvailable: 4,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow', 'Reading Light', 'Hot Meals', 'Toilet']
  },
  // Additional travel companies and routes
  {
    id: '31',
    busName: 'APSRTC',
    from: 'Hyderabad',
    to: 'Visakhapatnam',
    departure: '06:00 AM',
    arrival: '04:00 PM',
    duration: '10h 00m',
    price: 600,
    seatsAvailable: 30,
    type: 'Non-AC Seater',
    amenities: ['Water Bottle']
  },
  {
    id: '32',
    busName: 'TSRTC',
    from: 'Hyderabad',
    to: 'Warangal',
    departure: '07:00 AM',
    arrival: '11:00 AM',
    duration: '4h 00m',
    price: 250,
    seatsAvailable: 35,
    type: 'Non-AC Seater',
    amenities: ['Charging Port']
  },
  {
    id: '33',
    busName: 'KPN Travels',
    from: 'Hyderabad',
    to: 'Tirupati',
    departure: '09:00 PM',
    arrival: '09:00 AM',
    duration: '12h 00m',
    price: 1400,
    seatsAvailable: 12,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies']
  },
  {
    id: '34',
    busName: 'SVR Tours & Travels',
    from: 'Hyderabad',
    to: 'Bangalore',
    departure: '11:00 PM',
    arrival: '09:00 AM',
    duration: '10h 00m',
    price: 1250,
    seatsAvailable: 18,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Water Bottle', 'Blanket']
  },
  {
    id: '35',
    busName: 'VRL Travels',
    from: 'Hyderabad',
    to: 'Mumbai',
    departure: '05:00 PM',
    arrival: '05:00 AM',
    duration: '12h 00m',
    price: 2150,
    seatsAvailable: 15,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow']
  },
  {
    id: '36',
    busName: 'Hans Travels',
    from: 'Hyderabad',
    to: 'Delhi',
    departure: '03:00 PM',
    arrival: '03:00 PM',
    duration: '24h 00m',
    price: 3400,
    seatsAvailable: 8,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow', 'Reading Light']
  },
  {
    id: '37',
    busName: 'Neeta Tours & Travels',
    from: 'Hyderabad',
    to: 'Pune',
    departure: '07:00 PM',
    arrival: '07:00 AM',
    duration: '12h 00m',
    price: 1950,
    seatsAvailable: 14,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies']
  },
  {
    id: '38',
    busName: 'Paulo Travels',
    from: 'Hyderabad',
    to: 'Goa',
    departure: '01:00 AM',
    arrival: '01:00 AM',
    duration: '24h 00m',
    price: 2750,
    seatsAvailable: 12,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow']
  },
  {
    id: '39',
    busName: 'Shatabdi Travels',
    from: 'Hyderabad',
    to: 'Chennai',
    departure: '10:00 PM',
    arrival: '10:00 AM',
    duration: '12h 00m',
    price: 1700,
    seatsAvailable: 16,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies']
  },
  {
    id: '40',
    busName: 'KSRTC',
    from: 'Hyderabad',
    to: 'Bangalore',
    departure: '08:00 PM',
    arrival: '06:00 AM',
    duration: '10h 00m',
    price: 1100,
    seatsAvailable: 25,
    type: 'AC Sleeper',
    amenities: ['Charging Port', 'Water Bottle', 'Blanket']
  },
  {
    id: '41',
    busName: 'MSRTC',
    from: 'Hyderabad',
    to: 'Mumbai',
    departure: '04:00 PM',
    arrival: '04:00 AM',
    duration: '12h 00m',
    price: 1900,
    seatsAvailable: 20,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket']
  },
  {
    id: '42',
    busName: 'GSRTC',
    from: 'Hyderabad',
    to: 'Ahmedabad',
    departure: '01:00 PM',
    arrival: '01:00 PM',
    duration: '24h 00m',
    price: 3000,
    seatsAvailable: 10,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies']
  },
  {
    id: '43',
    busName: 'RSRTC',
    from: 'Hyderabad',
    to: 'Jaipur',
    departure: '12:00 PM',
    arrival: '12:00 PM',
    duration: '24h 00m',
    price: 3700,
    seatsAvailable: 6,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow']
  },
  {
    id: '44',
    busName: 'UPSRTC',
    from: 'Hyderabad',
    to: 'Delhi',
    departure: '05:00 PM',
    arrival: '05:00 PM',
    duration: '24h 00m',
    price: 3300,
    seatsAvailable: 9,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow']
  },
  {
    id: '45',
    busName: 'WBTC',
    from: 'Hyderabad',
    to: 'Kolkata',
    departure: '07:00 AM',
    arrival: '07:00 AM',
    duration: '24h 00m',
    price: 3500,
    seatsAvailable: 7,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow']
  },
  {
    id: '46',
    busName: 'HRTC',
    from: 'Hyderabad',
    to: 'Shimla',
    departure: '09:00 AM',
    arrival: '09:00 AM',
    duration: '36h 00m',
    price: 4200,
    seatsAvailable: 5,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow', 'Reading Light']
  },
  {
    id: '47',
    busName: 'JKSRTC',
    from: 'Hyderabad',
    to: 'Srinagar',
    departure: '08:00 AM',
    arrival: '08:00 AM',
    duration: '48h 00m',
    price: 5000,
    seatsAvailable: 4,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow', 'Reading Light', 'Hot Meals']
  },
  {
    id: '48',
    busName: 'Kadamba Transport',
    from: 'Hyderabad',
    to: 'Panaji',
    departure: '11:00 PM',
    arrival: '11:00 PM',
    duration: '24h 00m',
    price: 2700,
    seatsAvailable: 11,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies']
  },
  {
    id: '49',
    busName: 'KTCL',
    from: 'Hyderabad',
    to: 'Mumbai',
    departure: '06:00 PM',
    arrival: '06:00 AM',
    duration: '12h 00m',
    price: 2050,
    seatsAvailable: 13,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies']
  },
  {
    id: '50',
    busName: 'SETC',
    from: 'Hyderabad',
    to: 'Chennai',
    departure: '08:00 PM',
    arrival: '08:00 AM',
    duration: '12h 00m',
    price: 1550,
    seatsAvailable: 18,
    type: 'AC Sleeper',
    amenities: ['Charging Port', 'Water Bottle', 'Blanket', 'Snacks']
  },
  // Additional new travels
  {
    id: '51',
    busName: 'RedBus Express',
    from: 'Hyderabad',
    to: 'Visakhapatnam',
    departure: '07:00 PM',
    arrival: '05:00 AM',
    duration: '10h 00m',
    price: 1150,
    seatsAvailable: 20,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Water Bottle', 'Blanket', 'Movies']
  },
  {
    id: '52',
    busName: 'MakeMyTrip Travels',
    from: 'Hyderabad',
    to: 'Bangalore',
    departure: '09:00 PM',
    arrival: '07:00 AM',
    duration: '10h 00m',
    price: 1350,
    seatsAvailable: 25,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Pillow']
  },
  {
    id: '53',
    busName: 'AbhiBus',
    from: 'Hyderabad',
    to: 'Chennai',
    departure: '10:00 PM',
    arrival: '10:00 AM',
    duration: '12h 00m',
    price: 1650,
    seatsAvailable: 15,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow']
  },
  {
    id: '54',
    busName: 'Yolo Bus',
    from: 'Hyderabad',
    to: 'Mumbai',
    departure: '08:00 PM',
    arrival: '08:00 AM',
    duration: '12h 00m',
    price: 2250,
    seatsAvailable: 10,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow', 'Reading Light']
  },
  {
    id: '55',
    busName: 'IntrCity SmartBus',
    from: 'Hyderabad',
    to: 'Delhi',
    departure: '05:00 PM',
    arrival: '05:00 PM',
    duration: '24h 00m',
    price: 3600,
    seatsAvailable: 8,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow', 'Reading Light', 'Hot Meals']
  },
  {
    id: '56',
    busName: 'EaseMyTrip',
    from: 'Hyderabad',
    to: 'Pune',
    departure: '09:00 PM',
    arrival: '09:00 AM',
    duration: '12h 00m',
    price: 2050,
    seatsAvailable: 12,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies']
  },
  {
    id: '57',
    busName: 'Cleartrip',
    from: 'Hyderabad',
    to: 'Ahmedabad',
    departure: '03:00 PM',
    arrival: '03:00 PM',
    duration: '24h 00m',
    price: 3150,
    seatsAvailable: 9,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow']
  },
  {
    id: '58',
    busName: 'TicketGoose',
    from: 'Hyderabad',
    to: 'Jaipur',
    departure: '02:00 PM',
    arrival: '02:00 PM',
    duration: '24h 00m',
    price: 3850,
    seatsAvailable: 6,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow', 'Reading Light', 'Hot Meals']
  },
  {
    id: '59',
    busName: 'Busbud',
    from: 'Hyderabad',
    to: 'Kochi',
    departure: '06:00 PM',
    arrival: '06:00 PM',
    duration: '24h 00m',
    price: 2950,
    seatsAvailable: 7,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow']
  },
  {
    id: '60',
    busName: 'FlixBus',
    from: 'Hyderabad',
    to: 'Goa',
    departure: '01:00 AM',
    arrival: '01:00 AM',
    duration: '24h 00m',
    price: 2850,
    seatsAvailable: 11,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow']
  },
  {
    id: '61',
    busName: 'MegaBus',
    from: 'Hyderabad',
    to: 'Kolkata',
    departure: '09:00 AM',
    arrival: '09:00 AM',
    duration: '24h 00m',
    price: 3650,
    seatsAvailable: 5,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow', 'Reading Light', 'Hot Meals']
  },
  {
    id: '62',
    busName: 'National Express',
    from: 'Hyderabad',
    to: 'Amritsar',
    departure: '07:00 AM',
    arrival: '07:00 AM',
    duration: '48h 00m',
    price: 4550,
    seatsAvailable: 4,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow', 'Reading Light', 'Hot Meals', 'Toilet']
  },
  {
    id: '63',
    busName: 'Green Line Travels',
    from: 'Hyderabad',
    to: 'Shimla',
    departure: '10:00 AM',
    arrival: '10:00 AM',
    duration: '36h 00m',
    price: 4250,
    seatsAvailable: 5,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow', 'Reading Light']
  },
  {
    id: '64',
    busName: 'Safar Express',
    from: 'Hyderabad',
    to: 'Srinagar',
    departure: '09:00 AM',
    arrival: '09:00 AM',
    duration: '48h 00m',
    price: 5050,
    seatsAvailable: 3,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow', 'Reading Light', 'Hot Meals']
  },
  {
    id: '65',
    busName: 'Volvo Buses',
    from: 'Hyderabad',
    to: 'Panaji',
    departure: '12:00 AM',
    arrival: '12:00 AM',
    duration: '24h 00m',
    price: 2750,
    seatsAvailable: 10,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow']
  },
  {
    id: '66',
    busName: 'Scania Travels',
    from: 'Hyderabad',
    to: 'Mumbai',
    departure: '07:00 PM',
    arrival: '07:00 AM',
    duration: '12h 00m',
    price: 2100,
    seatsAvailable: 14,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies']
  },
  {
    id: '67',
    busName: 'Mercedes Benz',
    from: 'Hyderabad',
    to: 'Chennai',
    departure: '09:00 PM',
    arrival: '09:00 AM',
    duration: '12h 00m',
    price: 1600,
    seatsAvailable: 16,
    type: 'AC Sleeper',
    amenities: ['Charging Port', 'Water Bottle', 'Blanket', 'Snacks']
  },
  {
    id: '68',
    busName: 'Ashok Leyland',
    from: 'Hyderabad',
    to: 'Bangalore',
    departure: '10:00 PM',
    arrival: '08:00 AM',
    duration: '10h 00m',
    price: 1200,
    seatsAvailable: 22,
    type: 'AC Sleeper',
    amenities: ['Charging Port', 'Water Bottle', 'Blanket']
  },
  {
    id: '69',
    busName: 'Tata Motors',
    from: 'Hyderabad',
    to: 'Delhi',
    departure: '04:00 PM',
    arrival: '04:00 PM',
    duration: '24h 00m',
    price: 3450,
    seatsAvailable: 8,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow']
  },
  {
    id: '70',
    busName: 'Bharat Benz',
    from: 'Hyderabad',
    to: 'Pune',
    departure: '08:00 PM',
    arrival: '08:00 AM',
    duration: '12h 00m',
    price: 2000,
    seatsAvailable: 13,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies']
  },
  // Reverse routes for new travels
  {
    id: '71',
    busName: 'RedBus Express',
    from: 'Visakhapatnam',
    to: 'Hyderabad',
    departure: '09:00 PM',
    arrival: '07:00 AM',
    duration: '10h 00m',
    price: 1150,
    seatsAvailable: 20,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Water Bottle', 'Blanket', 'Movies']
  },
  {
    id: '72',
    busName: 'MakeMyTrip Travels',
    from: 'Bangalore',
    to: 'Hyderabad',
    departure: '11:00 PM',
    arrival: '09:00 AM',
    duration: '10h 00m',
    price: 1350,
    seatsAvailable: 25,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Pillow']
  },
  {
    id: '73',
    busName: 'AbhiBus',
    from: 'Chennai',
    to: 'Hyderabad',
    departure: '12:00 AM',
    arrival: '12:00 PM',
    duration: '12h 00m',
    price: 1650,
    seatsAvailable: 15,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow']
  },
  {
    id: '74',
    busName: 'Yolo Bus',
    from: 'Mumbai',
    to: 'Hyderabad',
    departure: '10:00 PM',
    arrival: '10:00 AM',
    duration: '12h 00m',
    price: 2250,
    seatsAvailable: 10,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow', 'Reading Light']
  },
  {
    id: '75',
    busName: 'IntrCity SmartBus',
    from: 'Delhi',
    to: 'Hyderabad',
    departure: '07:00 PM',
    arrival: '07:00 PM',
    duration: '24h 00m',
    price: 3600,
    seatsAvailable: 8,
    type: 'AC Sleeper',
    amenities: ['WiFi', 'Charging Port', 'Snacks', 'Blanket', 'Movies', 'Pillow', 'Reading Light', 'Hot Meals']
  }
];

const BusSearch = () => {
  const [searchData, setSearchData] = useState({
    from: '',
    to: '',
    date: '',
    passengers: 1
  });
  const [buses, setBuses] = useState([]);
  const [filters, setFilters] = useState({
    busType: 'all',
    priceRange: [0, 2000],
    sortBy: 'departure'
  });
  const [isLoading, setIsLoading] = useState(false);

  const { selectBus } = useBooking();
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate API call delay
    setTimeout(() => {
      // Filter buses based on search criteria
      const filteredBuses = mockBuses.filter(bus =>
        bus.from.toLowerCase().includes(searchData.from.toLowerCase()) &&
        bus.to.toLowerCase().includes(searchData.to.toLowerCase())
      );

      setBuses(filteredBuses);
      setIsLoading(false);
    }, 1000);
  };

  const handleBook = (bus) => {
    if (!isAuthenticated) {
      alert('Please login to book a bus');
      navigate('/login');
      return;
    }
    selectBus(bus);
    navigate('/seat-selection');
  };

  const filteredBuses = buses.filter(bus => {
    if (filters.busType !== 'all' && bus.type !== filters.busType) {
      return false;
    }
    if (bus.price < filters.priceRange[0] || bus.price > filters.priceRange[1]) {
      return false;
    }
    return true;
  }).sort((a, b) => {
    switch (filters.sortBy) {
      case 'price':
        return a.price - b.price;
      case 'departure':
        return a.departure.localeCompare(b.departure);
      case 'duration':
        return a.duration.localeCompare(b.duration);
      default:
        return 0;
    }
  });

  // Get unique from cities for suggestions
  const fromCities = [...new Set(mockBuses.map(bus => bus.from))];
  // Get unique to cities for suggestions
  const toCities = [...new Set(mockBuses.map(bus => bus.to))];

  return (
    <div className="bus-search-container">
      {/* Header with Logout */}
      <div className="header-section">
        <div className="header-content">
          <h1 className="app-title">BusBooking</h1>
          <LogoutButton onLogout={logout} userName={user?.name} />
        </div>
      </div>

      <div className="search-form">
        <h2>Search Buses Across India</h2>
        <p className="search-subtitle">Book buses from Hyderabad to major cities across India</p>

        <form onSubmit={handleSearch}>
          <div className="form-row">
            <div className="form-group">
              <label>From</label>
              <input
                type="text"
                value={searchData.from}
                onChange={(e) => setSearchData({...searchData, from: e.target.value})}
                placeholder="Select departure city"
                list="from-cities"
                required
              />
              <datalist id="from-cities">
                {fromCities.map(city => (
                  <option key={city} value={city} />
                ))}
              </datalist>
            </div>

            <div className="form-group">
              <label>To</label>
              <input
                type="text"
                value={searchData.to}
                onChange={(e) => setSearchData({...searchData, to: e.target.value})}
                placeholder="Select arrival city"
                list="to-cities"
                required
              />
              <datalist id="to-cities">
                {toCities.map(city => (
                  <option key={city} value={city} />
                ))}
              </datalist>
            </div>

            <div className="form-group">
              <label>Journey Date</label>
              <input
                type="date"
                value={searchData.date}
                onChange={(e) => setSearchData({...searchData, date: e.target.value})}
                min={new Date().toISOString().split('T')[0]}
                required
              />
            </div>

            <div className="form-group">
              <label>Passengers</label>
              <select
                value={searchData.passengers}
                onChange={(e) => setSearchData({...searchData, passengers: parseInt(e.target.value)})}
              >
                {[1,2,3,4,5,6,7,8].map(num => (
                  <option key={num} value={num}>{num} {num === 1 ? 'Passenger' : 'Passengers'}</option>
                ))}
              </select>
            </div>
          </div>

          <button type="submit" className={`search-button ${isLoading ? 'loading' : ''}`} disabled={isLoading}>
            {isLoading ? (
              <>
                <div className="spinner"></div>
                Searching...
              </>
            ) : (
              <>
                <span className="search-icon">🔍</span>
                Search Buses
              </>
            )}
          </button>
        </form>

        {/* Popular Routes */}
        <div className="popular-routes">
          <h4>Popular Routes:</h4>
          <div className="route-tags">
            <button
              className="route-tag"
              onClick={() => setSearchData({...searchData, from: 'Hyderabad', to: 'Mumbai'})}
            >
              Hyderabad → Mumbai
            </button>
            <button
              className="route-tag"
              onClick={() => setSearchData({...searchData, from: 'Hyderabad', to: 'Delhi'})}
            >
              Hyderabad → Delhi
            </button>
            <button
              className="route-tag"
              onClick={() => setSearchData({...searchData, from: 'Hyderabad', to: 'Bangalore'})}
            >
              Hyderabad → Bangalore
            </button>
            <button
              className="route-tag"
              onClick={() => setSearchData({...searchData, from: 'Hyderabad', to: 'Chennai'})}
            >
              Hyderabad → Chennai
            </button>
            <button
              className="route-tag"
              onClick={() => setSearchData({...searchData, from: 'Hyderabad', to: 'Pune'})}
            >
              Hyderabad → Pune
            </button>
            <button
              className="route-tag"
              onClick={() => setSearchData({...searchData, from: 'Hyderabad', to: 'Goa'})}
            >
              Hyderabad → Goa
            </button>
            <button
              className="route-tag"
              onClick={() => setSearchData({...searchData, from: 'Visakhapatnam', to: 'Hyderabad'})}
            >
              Visakhapatnam → Hyderabad
            </button>
            <button
              className="route-tag"
              onClick={() => setSearchData({...searchData, from: 'Vijayawada', to: 'Hyderabad'})}
            >
              Vijayawada → Hyderabad
            </button>
          </div>
        </div>
      </div>

      {isLoading ? (
        <div className="loading-results">
          <div className="loading-spinner"></div>
          <p>Finding the best buses for you...</p>
        </div>
      ) : buses.length > 0 ? (
        <div className="results-container">
          <div className="results-header">
            <h3>Available Buses ({filteredBuses.length})</h3>
            <div className="filters">
              <select
                value={filters.busType}
                onChange={(e) => setFilters({...filters, busType: e.target.value})}
                className="filter-select"
              >
                <option value="all">All Bus Types</option>
                <option value="AC Sleeper">AC Sleeper</option>
                <option value="AC Seater">AC Seater</option>
                <option value="Non-AC Seater">Non-AC Seater</option>
              </select>

              <select
                value={filters.sortBy}
                onChange={(e) => setFilters({...filters, sortBy: e.target.value})}
                className="filter-select"
              >
                <option value="departure">Sort by Departure</option>
                <option value="price">Sort by Price (Low to High)</option>
                <option value="duration">Sort by Duration</option>
              </select>
            </div>
          </div>

          <div className="buses-list">
            {filteredBuses.map(bus => (
              <div key={bus.id} className="bus-card">
                <div className="bus-info">
                  <div className="bus-header">
                    <h3>{bus.busName}</h3>
                    <span className="bus-type-tag">{bus.type}</span>
                  </div>

                  <div className="bus-details">
                    <div className="route">
                      <div className="time-section">
                        <span className="time">{bus.departure}</span>
                        <span className="city">{bus.from}</span>
                      </div>

                      <div className="journey-info">
                        <div className="duration">{bus.duration}</div>
                        <div className="route-line">→</div>
                      </div>

                      <div className="time-section">
                        <span className="time">{bus.arrival}</span>
                        <span className="city">{bus.to}</span>
                      </div>
                    </div>
                  </div>

                  <div className="amenities">
                    {bus.amenities.map(amenity => (
                      <span key={amenity} className="amenity">
                        {amenity}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="bus-booking">
                  <div className="price-section">
                    <div className="price">₹{bus.price}</div>
                    <div className="price-note">per person</div>
                  </div>

                  <div className="seats-available">
                    {bus.seatsAvailable < 10 ? (
                      <span className="seats-low">{bus.seatsAvailable} seats left</span>
                    ) : (
                      <span className="seats-available-text">{bus.seatsAvailable} seats available</span>
                    )}
                  </div>

                  <button
                    onClick={() => handleBook(bus)}
                    className="book-button"
                  >
                    Select Seats
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : buses.length === 0 && searchData.from && searchData.to ? (
        <div className="no-results">
          <div className="no-results-icon">🚌</div>
          <h3>No buses found for this route</h3>
          <p>Try searching for different cities or check our popular routes above.</p>
          <div className="suggestions">
            <p><strong>Suggestions:</strong></p>
            <ul>
              <li>Check the spelling of city names</li>
              <li>Try nearby cities or alternative routes</li>
              <li>Consider different dates for your journey</li>
            </ul>
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default BusSearch;
