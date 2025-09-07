import express from "express";
const app = express();
const port = 3000;
const cors = require("cors");

app.use(express.json())

const corsOptions = {
  origin: "*",
  credentials: true,
};

app.use(cors(corsOptions));

const { initializeDatabase } = require("./db/db.connect");
const Category = require("./models/category.model");
const Products = require("./models/product.model");

initializeDatabase();

const productsData = {
  products: [
    {
      imageURL:
        "https://m.media-amazon.com/images/S/aplus-media/sota/da5653a7-3d39-4516-865b-8f2c12e73452.__CR0,0,1464,600_PT0_SX1464_V1___.png",
      category: "Computers & Accessories",
      name: "Amazon Basics Laptop Cooling Pad",
      rating: 4.3,
      price: 4799,
      discount: 10,
      description: [
        "USB-powered cooling pad with 4 fans, ergonomic design, and dual USB ports.",
        "Powered via USB for easy plug-and-play setup—no external power required",
        "Equipped with 4 high-speed fans to enhance airflow and keep your laptop cool",
        "Ergonomic design improves typing posture and reduces neck strain",
        "Dual USB ports allow you to connect additional devices without losing a slot",
        "Compatible with most laptops up to 17 inches in size",
        "Operates quietly, making it ideal for work, gaming, or streaming environments",
      ],
    },
    {
      imageURL:
        "https://m.media-amazon.com/images/I/610FM4aIYZL._AC_SL1500_.jpg",
      category: "Computers & Accessories",
      name: "UK Company Adjustable Laptop Stand",
      rating: 4.1,
      price: 299,
      discount: 5,
      description: [
        "Home office laptop stand with adjustable angles and sturdy build.",
        "Ergonomic design helps improve posture and reduce neck strain during long hours",
        "Adjustable angles allow for customized viewing and typing comfort",
        "Built with sturdy materials to support laptops securely without wobble",
        "Compatible with most laptops up to 15.6 inches",
        "Lightweight and portable—easy to carry between home and office setups",
        "Ventilated base helps prevent overheating and improves airflow",
      ],
    },
    {
      imageURL:
        "https://tse1.explicit.bing.net/th/id/OIP.pnqd_GUzNAhnKC1CGGUO0QHaHa?r=0&cb=thfc1ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
      category: "Computers & Accessories",
      name: "Club Bollywood Adjustable Mouse Pad",
      rating: 4.5,
      price: 6108,
      discount: 15,
      description: [
        "Clip-on mouse pad with rotatable tray and space-saving design.",
        "Clip-on design easily attaches to desks or laptop stands for flexible placement.",
        "Rotatable tray allows smooth angle adjustments for wrist comfort and precision.",
        "Ergonomic support helps reduce strain during long hours of mouse use.",
        "Space-saving build ideal for compact workstations or mobile setups.",
        "Durable construction ensures stability and long-term usability.",
        "Compatible with most standard-sized mice and adjustable for both left and right-handed users.",
      ],
    },
    {
      imageURL:
        "https://tse4.mm.bing.net/th/id/OIP.5dTzPJWxwjW0xIMKSJ9WlwHaHa?r=0&cb=thfc1ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
      category: "Computers & Accessories",
      name: "HP Wired USB Keyboard",
      rating: 4.2,
      price: 899,
      discount: 20,
      description: [
        "Standard full-size keyboard layout for comfortable typing.",
        "USB plug-and-play connectivity with no driver installation needed.",
        "Compatible with Windows, macOS, and Linux systems.",
        "Durable keycaps with responsive tactile feedback.",
        "Spill-resistant design for added protection.",
        "Ideal for both office and home use.",
      ],
    },
    {
      imageURL: "https://m.media-amazon.com/images/I/61jqeM4fVlL._AC_.jpg",
      category: "Computers & Accessories",
      name: "JD FRESH Adjustable Laptop Stand",
      rating: 4.4,
      price: 999,
      discount: 12,
      description: [
        "Multi-angle adjustment for ergonomic viewing and typing.",
        "Detachable mouse pad tray for added convenience.",
        "Built-in mobile slot to hold your phone upright.",
        "Foldable and lightweight for portability.",
        "Anti-slip pads to prevent sliding and scratching.",
        "Compatible with laptops up to 17 inches.",
      ],
    },
    {
      imageURL: "https://m.media-amazon.com/images/I/61c5ZYOjrzL._AC_.jpg",
      category: "Computers & Accessories",
      name: "KYQEE Ergonomic Laptop Riser",
      rating: 4.6,
      price: 3289,
      discount: 18,
      description: [
        "Aluminum alloy body for durability and heat dissipation.",
        "Ventilated design improves airflow and prevents overheating.",
        "Supports MacBooks, notebooks, and ultrabooks.",
        "Height and angle adjustable for better posture.",
        "Rubber pads for stability and scratch protection.",
        "Sleek, minimalist design fits modern workspaces.",
      ],
    },

    {
      imageURL:
        "https://m.media-amazon.com/images/I/71uEuIyjbVS._AC_SL1500_.jpg",
      category: "Mobiles & Tablets",
      name: "PRITOM Android 13 Tablet",
      rating: 4.3,
      price: 9036,
      discount: 10,
      description: [
        "10.1-inch HD display for immersive viewing.",
        "Powered by Octa-Core processor for smooth performance.",
        "8GB RAM and 64GB ROM for multitasking and storage.",
        "Android 13 OS with enhanced privacy and features.",
        "Dual cameras for video calls and photography.",
        "Supports Wi-Fi and Bluetooth connectivity.",
      ],
    },
    {
      imageURL: "https://m.media-amazon.com/images/I/614J37kXOaL._AC_.jpg",
      category: "Mobiles & Tablets",
      name: "IKALL N20 4G Calling Tablet",
      rating: 4.1,
      price: 14999,
      discount: 15,
      description: [
        "10.1-inch IPS display with vibrant colors.",
        "4GB RAM and 64GB internal storage.",
        "Supports 4G calling and dual SIM slots.",
        "Runs on Android 12 for smooth navigation.",
        "Expandable memory up to 128GB.",
        "Ideal for entertainment, study, and work.",
      ],
    },
    {
      imageURL:
        "https://tse2.mm.bing.net/th/id/OIP.hL67rH2SUmZpCQy3afQlnwAAAA?r=0&cb=thfc1ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
      category: "Mobiles & Tablets",
      name: "Redmi 9A 6GB RAM 128GB Internal Memory 50MP Sony Camera OIS",
      rating: 4.0,
      price: 9699,
      discount: 12,
      description: [
        "6-inch screen with HD resolution.",
        "6GB RAM and 128GB ROM for efficient performance.",
        "Supports 4G SIM and voice calling.",
        "Android OS with user-friendly interface.",
        "Expandable storage via microSD card.",
        "Front and rear cameras for basic photography.",
      ],
    },

    {
      imageURL:
        "https://www.devicespecifications.com/images/model/6d3d5178/320/main.jpg",
      category: "Mobiles & Tablets",
      name: "Vivo Y19e (Titanium Silver, 4GB RAM, 64GB Storage) with No Cost EMI/Additional Exchange Offers",
      rating: 4.2,
      price: 9299,
      discount: 10,
      description: [
        "10-inch HD display for clear visuals and media playback.",
        "Supports 4G SIM for calling and internet access.",
        "Expandable memory for storing apps, files, and media.",
        "Android OS with intuitive interface and app support.",
        "Dual cameras for video calls and casual photography.",
        "Long battery life suitable for study and entertainment.",
      ],
    },
    {
      imageURL:
        "https://tse3.mm.bing.net/th/id/OIP.Jl2L9gFC0UZxROKm8Ie0FAHaHa?r=0&cb=thfc1ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
      category: "Mobiles & Tablets",
      name: "OPPO Reno14 5G (Forest Green, 8GB RAM, 256GB Storage) with No Cost EMI/Additional Exchange Offers",
      rating: 4.3,
      price: 9057,
      discount: 14,
      description: [
        "Green variant with stylish design and slim profile.",
        "4GB RAM and 64GB ROM for smooth multitasking.",
        "Supports 4G calling and dual SIM functionality.",
        "Android OS with access to Google Play Store.",
        "Expandable storage via microSD card.",
        "Ideal for students, professionals, and casual users.",
      ],
    },
    {
      imageURL:
        "https://tse4.mm.bing.net/th/id/OIP.2qbztiTIn0hiubxrkwTMpgHaHa?r=0&cb=thfc1ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3",
      category: "Mobiles & Tablets",
      name: "Nokia T10 Android Tablet",
      rating: 4.5,
      price: 9720,
      discount: 20,
      description: [
        "8-inch HD display with vibrant colors and clarity.",
        "3GB RAM and 32GB internal storage.",
        "AI face unlock for secure and fast access.",
        "Android OS with regular updates and clean UI.",
        "Compact and lightweight for portability.",
        "Ideal for reading, browsing, and video calls.",
      ],
    },

    {
      imageURL:
        "https://tse1.explicit.bing.net/th/id/OIP.9F8rPtJ5RbstC6-P_MBpPgHaFn?r=0&cb=thfc1ucfimg=1&rs=1&pid=ImgDetMain&o=7&rm=3https://amazon.in/images/milton-electric-tiffin.jpg",
      category: "Home & Kitchen Appliances",
      name: "Milton Electron Electric Tiffin",
      rating: 4.2,
      price: 1299,
      discount: 10,
      description:
        "Electric lunch box with stainless steel containers and heating base.",
    },
    {
      imageURL: "https://m.media-amazon.com/images/I/61G2USexrDL._SX569_.jpg",
      category: "Home & Kitchen Appliances",
      name: "Milton Rapid Electric Kettle 1.8L | 1500 Watts | Stainless Steel Hot Water portable Electric Kettle for Home, Office | Auto Cut-Off with Wide Mouth | Cool-touch Handle and Single-Touch Lid Lock",
      rating: 4.2,
      price: 1299,
      discount: 10,
      description: [
        "Electric heating base for warm meals anytime.",
        "Includes stainless steel containers for durability.",
        "Compact design ideal for office and school use.",
        "Leak-proof lids to prevent spills.",
        "Energy-efficient and easy to clean.",
        "Convenient carry handle for portability.",
      ],
    },
    {
      imageURL: "https://m.media-amazon.com/images/I/41q4KIebFZL._SX569_.jpg",
      category: "Home & Kitchen Appliances",
      name: "PHILIPS Digital Airfryer with Touch Panel, 4.1L, with RapidAir Technology,with additional 1 Yr Warranty by Philips, 7 Pre-set Menu (HD9252/90)(Black), Large",
      rating: 4.5,
      price: 8999,
      discount: 15,
      description: [
        "Rapid air technology for oil-free cooking.",
        "Touchscreen controls for easy operation.",
        "Preset modes for fries, chicken, and baking.",
        "Dishwasher-safe basket for easy cleaning.",
        "Compact design fits modern kitchens.",
        "Ideal for health-conscious cooking.",
      ],
    },
    {
      imageURL: "https://m.media-amazon.com/images/I/71+18JpxhOL._SX569_.jpg",
      category: "Home & Kitchen Appliances",
      name: "Prestige PIC 20 1600 Watts Induction Cooktop |Indian Menu Option |High Voltage Surge Protection| Automatic Power & Temperature Adjustment|1 year Warranty |Black",
      rating: 4.3,
      price: 2899,
      discount: 12,
      description: [
        "Energy-efficient induction technology.",
        "Automatic voltage regulator for safety.",
        "Preset cooking modes for convenience.",
        "Digital display with timer and temperature control.",
        "Compact and portable design.",
        "Compatible with induction-friendly cookware.",
      ],
    },
    {
      imageURL: "https://m.media-amazon.com/images/I/51NNA+k9S0L._SX569_.jpg",
      category: "Home & Kitchen Appliances",
      name: "Bajaj GX-1 Mixer Grinder 500W | Superior Mixie For Kitchen | 2-In-1 For Dry Grinding | Blade Function With Titan Motor | 3 Stainless Steel Mixer Jars | 1 Year Product Warranty By Bajaj 【Black】",
      rating: 4.1,
      price: 3499,
      discount: 18,
      description: [
        "500W motor for powerful grinding and blending.",
        "Includes 3 stainless steel jars for versatility.",
        "Multi-speed control for different textures.",
        "Overload protection for safety.",
        "Easy-grip handles and spill-proof lids.",
        "Ideal for chutneys, smoothies, and spices.",
      ],
    },
    {
      imageURL:
        "https://m.media-amazon.com/images/I/416oQmrXiWL._SX300_SY300_QL70_FMwebp_.jpg",
      category: "Home & Kitchen Appliances",
      name: "Eureka Forbes Compact 700 Watts Powerful Suction & Blower Vacuum Cleaner with Washable HEPA Filter & 6 Accessories,Compact,1 Year Warranty,Light Weight & Easy to use (Red & Black)",
      rating: 4.4,
      price: 5999,
      discount: 20,
      description: [
        "Compact design with powerful suction.",
        "Blower function for cleaning hard-to-reach areas.",
        "Multiple attachments for versatile cleaning.",
        "Dust bag full indicator for convenience.",
        "Easy to store and maneuver.",
        "Ideal for homes, cars, and upholstery.",
      ],
    },
    {
      imageURL:
        "https://m.media-amazon.com/images/I/311rWo6LGWS._SX300_SY300_QL70_FMwebp_.jpg",
      category: "Home & Kitchen Appliances",
      name: "Orpat Climate Control Element Heaters For Home Room Heater Fan Heater (Ajanta LLP) Blower,White",
      rating: 4.2,
      price: 1899,
      discount: 10,
      description: [
        "Fan heater with adjustable thermostat.",
        "Thermal cut-off for safety.",
        "Compact and lightweight design.",
        "Ideal for small rooms and personal use.",
        "Easy to operate with rotary knobs.",
        "Energy-efficient heating solution.",
      ],
    },

    {
      imageURL:
        "https://m.media-amazon.com/images/I/41zkWjkTIUL._SX300_SY300_QL70_FMwebp_.jpg",
      category: "Audio & Videos",
      name: "boAt Airdopes 141 Elite ANC (2025), ANC(~35dB), 4Mics ENx Tech, 42 Hrs Battery, Fast Charge, Low Latency, IPX5, Bluetooth Earbuds, TWS Ear Buds Wireless Earphones with mic(Black)",
      rating: 4.4,
      price: 1299,
      discount: 25,
      description: [
        "True wireless earbuds with immersive stereo sound.",
        "Up to 42 hours of playback with charging case.",
        "ENx technology for clear voice calls.",
        "Fast charging—10 minutes gives 75 minutes of playtime.",
        "IPX4 water resistance for workouts and outdoor use.",
        "Bluetooth 5.0 for stable connectivity.",
      ],
    },
    {
      imageURL:
        "https://m.media-amazon.com/images/I/41gDSgSVFfL._SY300_SX300_QL70_FMwebp_.jpg",
      category: "Audio & Videos",
      name: "JBL Go 3 Wireless Portable Bluetooth Mini Speaker, Small Speaker with Pro Sound, Vibrant Colors with Rugged Fabric Design, Lightweight IP67 Waterproof, Type C Interface (Without Mic, Black)",
      rating: 4.6,
      price: 3499,
      discount: 20,
      description: [
        "Ultra-portable design with bold JBL Pro Sound.",
        "IP67 waterproof and dustproof for outdoor use.",
        "5-hour battery life on a single charge.",
        "Integrated loop for easy carrying.",
        "USB-C charging for convenience.",
        "Vibrant color options to match your style.",
      ],
    },
    {
      imageURL:
        "https://m.media-amazon.com/images/I/318RvHnDwHL._SX300_SY300_QL70_FMwebp_.jpg",
      category: "Audio & Videos",
      name: "Sony WH-CH520 Wireless Bluetooth Headphones On Ear with Mic, Up to 50Hrs Battery, Quick Charge, DSEE Upscale, Multipoint Connectivity, Voice Assistant, Customized EQ-Black",
      rating: 4.5,
      price: 4999,
      discount: 15,
      description: [
        "Up to 50 hours of battery life for extended listening.",
        "Multipoint connection to switch between devices easily.",
        "Voice assistant support for hands-free control.",
        "Customizable sound via Sony Headphones Connect app.",
        "Lightweight and comfortable for all-day wear.",
        "Clear call quality with built-in mic.",
      ],
    },
    {
      imageURL:
        "https://m.media-amazon.com/images/I/41NAEoNGavL._SX300_SY300_QL70_FMwebp_.jpg",
      category: "Audio & Videos",
      name: "ZEBRONICS 90 Watts, Compact Soundbar, Home Theatre, Dual Driver Soundbar, 11.43cm Subwoofer, HDMI ARC, Bluetooth v5.1, Wall Mountable, Glossy Finish (Juke BAR 200A)",
      rating: 4.3,
      price: 5999,
      discount: 18,
      description: [
        "2.1 channel soundbar with subwoofer for deep bass.",
        "Bluetooth, AUX, USB, and HDMI ARC connectivity.",
        "LED display and remote control for easy operation.",
        "Wall-mountable design for space-saving setup.",
        "Ideal for TVs, laptops, and mobile devices.",
        "Powerful audio output for cinematic experience.",
      ],
    },
    {
      imageURL:
        "https://m.media-amazon.com/images/I/41SIwAalecL._SY300_SX300_.jpg",
      category: "Audio & Videos",
      name: "Amazon Fire TV Stick HD | TV power & volume controls, Alexa voice search | Fast streaming in HD (newest model)",
      rating: 4.7,
      price: 2999,
      discount: 10,
      description: [
        "Stream content in Full HD from Prime Video, Netflix, and more.",
        "Alexa voice remote for hands-free control.",
        "Dual-band Wi-Fi for faster streaming.",
        "Parental controls and app management.",
        "Compact and portable—plug and play.",
        "Supports Dolby Atmos for immersive sound.",
      ],
    },
    {
      imageURL:
        "https://m.media-amazon.com/images/I/51TSQJxNpcL._SX300_SY300_QL70_FMwebp_.jpg",
      category: "Audio & Videos",
      name: "Xiaomi MI 125 cm (50 inches) X Series 4K LED Smart Google TV L50MA-AUIN (Black)",
      rating: 4.4,
      price: 14999,
      discount: 22,
      description: [
        "32-inch HD Ready LED display with vivid visuals.",
        "PatchWall UI with 700,000+ hours of content.",
        "Dolby Audio for rich sound experience.",
        "Multiple ports: HDMI, USB, AV, and Ethernet.",
        "Google Assistant and Chromecast built-in.",
        "Sleek bezel-less design for modern aesthetics.",
      ],
    },

    {
      imageURL:
        "https://m.media-amazon.com/images/I/41PgjB6ZvAL._SX300_SY300_QL70_FMwebp_.jpg",
      category: "Wearables",
      name: "Noise ColorFit Pulse 3 with 1.96 Biggest Display Bluetooth Calling Smart Watch, Premium Build, Auto Sport Detection & 170+ Watch Faces Smartwatch for Men & Women - Midnight Black",
      rating: 4.3,
      price: 1499,
      discount: 20,
      description: [
        "Tracks heart rate, steps, sleep, and calories burned.",
        "Customizable watch faces to match your style.",
        "IP68 water resistance for daily wear and workouts.",
        "Up to 10-day battery life on a single charge.",
        "Compatible with Android and iOS devices.",
        "Lightweight design for all-day comfort.",
      ],
    },
    {
      imageURL:
        "https://m.media-amazon.com/images/I/41RCVsQkYDL._SX300_SY300_QL70_FMwebp_.jpg",
      category: "Wearables",
      name: "Fire-Boltt Ninja Call Pro Plus Smart Watch 1.83” HD Display, Bluetooth Calling, AI Voice Assistant, 100 Sports Modes, IP67 Waterproof, SpO2 Monitor, Smart Watch for Man & Woman- Black",
      rating: 4.5,
      price: 1799,
      discount: 25,
      description: [
        "Bluetooth calling with built-in speaker and mic.",
        "AI voice assistant for hands-free control.",
        "Tracks multiple sports and health metrics.",
        "Large HD display with touch controls.",
        "Water-resistant and durable build.",
        "Supports notifications and music control.",
      ],
    },
    {
      imageURL: "https://m.media-amazon.com/images/I/617zpOd5lSL._SX679_.jpg",
      category: "Wearables",
      name: "boAt New Launch SmartRing Active Plus, Auto Heart Rate, Sleep, SpO2, Stress & Skin Temperature Monitor, Stainless-Steel Build, Lightweight, 30-Days Battery, Magnetic Charging Case(10, Radiant Silver)",
      rating: 4.2,
      price: 4999,
      discount: 50,
      description: [
        "Compact smart ring with gesture control features.",
        "Tracks heart rate, SpO2, and sleep quality.",
        "Water-resistant and scratch-proof design.",
        "Compatible with Android and iOS.",
        "Ideal for fitness tracking and smart navigation.",
        "Long battery life with magnetic charging.",
      ],
    },
    {
      imageURL:
        "https://m.media-amazon.com/images/I/41eyc45vZBL._SX300_SY300_QL70_FMwebp_.jpg",
      category: "Wearables",
      name: "GOBOULT Drift+ Smart Watch 1.85''HD Screen, Bluetooth Calling, IP68, 500 Nits Brightness,150+ Watchfaces, AI Voice Assistant, SpO2 Monitoring, 100+ Sports Mode Smartwatch (Black Coffee)",
      rating: 4.4,
      price: 8540,
      discount: 60,
      description: [
        "Bluetooth calling with dial pad and contact sync.",
        "28 sport modes for fitness tracking.",
        "Monitors heart rate, SpO2, and sleep patterns.",
        "Customizable watch faces and themes.",
        "Water-resistant design for active use.",
        "Long battery life with fast charging.",
      ],
    },
    {
      imageURL:
        "https://m.media-amazon.com/images/I/41KkZm4Ta8L._SX300_SY300_QL70_FMwebp_.jpg",
      category: "Wearables",
      name: "Parsonver Smart Watch for iOS and Android Phones(Answer/Make Calls), HD Screen Watches for Men Women, IP68 Waterproof Fitness Tracker Watch with Heart Rate Sleep Monitor, Steps Calories Counter, Black",
      rating: 4.5,
      price: 11819,
      discount: 70,
      description: [
        "HD display with vibrant colors and smooth touch.",
        "100+ sport modes for comprehensive tracking.",
        "Heart rate, sleep, and SpO2 monitoring.",
        "IP68 waterproof rating for swimming and rain.",
        "Smart notifications and music control.",
        "Compatible with Android and iOS.",
      ],
    },
    {
      imageURL:
        "https://m.media-amazon.com/images/I/51i92brggHL._SX300_SY300_QL70_FMwebp_.jpg",
      category: "Wearables",
      name: "Smart Watch for Women, 1.85 HD Smartwatch Compatible iPhone/Samsung/Android (Answer/Make Calls), 100+ Sport Modes Fitness Tracker with Heart Rate/Sleep/SpO2 Monitor, IP68 Waterproof, Metal Band",
      rating: 4.6,
      price: 17548,
      discount: 80,
      description: [
        "Bluetooth calling with high-quality speaker.",
        "100+ sport modes and health tracking features.",
        "Large HD display with customizable UI.",
        "5-year warranty for peace of mind.",
        "Water-resistant and durable build.",
        "Supports voice assistant and app sync.",
      ],
    },

    {
      imageURL:
        "https://m.media-amazon.com/images/I/41PIAoxj-YL._SX300_SY300_QL70_FMwebp_.jpg",
      category: "Personal Care",
      name: "Philips India'S No.1 Men'S Trimmer | Self Sharpening Blades | Single Stroke Grooming I 9 In1 Face, Nose And Body I 3 Year Warranty | Powerful Motor | No Oil Needed I 60 Min Runtime I Mg3710/65,Black",
      rating: 4.5,
      price: 1299,
      discount: 30,
      description: [
        "Cordless operation with up to 45 minutes runtime.",
        "10 length settings for precise trimming.",
        "Self-sharpening blades for consistent performance.",
        "Ergonomic grip for easy handling.",
        "USB charging for convenience.",
        "Skin-friendly rounded tips for comfort.",
      ],
    },
    {
      imageURL:
        "https://m.media-amazon.com/images/I/41GAENzKRSL._SX300_SY300_QL70_FMwebp_.jpg",
      category: "Personal Care",
      name: "Veet Expert All-in-One Women's Trimmer | Full Body, Face & Eyebrow Grooming Trimmer Electric Shaver,Gray",
      rating: 4.2,
      price: 999,
      discount: 20,
      description: [
        "Designed for face, bikini, and underarms.",
        "Gentle trimming with no fear of cuts.",
        "Multiple attachments for precision styling.",
        "Compact and travel-friendly design.",
        "Battery-operated for cordless use.",
        "Ideal for quick touch-ups and grooming.",
      ],
    },
    {
      imageURL:
        "https://m.media-amazon.com/images/I/31VDZ92SpWL._SX300_SY300_QL70_FMwebp_.jpg",
      category: "Personal Care",
      name: "Havells HD3151 1200 W Foldable Hair Dryer; 3 Heat (Hot/Cool/Warm) Settings including Cool Shot button; Heat Balance Technology (Turquoise)",
      rating: 4.3,
      price: 1499,
      discount: 10,
      description: [
        "1200W power for quick and efficient drying.",
        "Cool shot button to set hairstyles.",
        "Foldable handle for easy storage.",
        "Heat balance technology for safe use.",
        "Two speed settings for styling control.",
        "Lightweight and travel-friendly.",
      ],
    },
    {
      imageURL:
        "https://m.media-amazon.com/images/I/21ij01bkqHL._SX300_SY300_QL70_FMwebp_.jpg",
      category: "Personal Care",
      name: "MI Xiaomi Beard Trimmer 2C With High Precision Trimming | 2 Beard Comb | USB Type-C | Fast Charging | 0.5mm Precision | 40 Length Settings | 90 Min Run Time, Black",
      rating: 4.4,
      price: 1399,
      discount: 12,
      description: [
        "40 length settings for precision grooming.",
        "Waterproof body for easy cleaning.",
        "Travel lock for safety during transit.",
        "Cordless use with USB charging.",
        "Stainless steel blades for durability.",
        "Up to 90 minutes of runtime.",
      ],
    },
    {
      imageURL:
        "https://m.media-amazon.com/images/I/41V--fPledL._SX300_SY300_QL70_FMwebp_.jpg",
      category: "Personal Care",
      name: "Oral-B Vitality Pro with Sensitive Plus Rechargeable Electric Toothbrush for Adults, 3 Brushing Modes (Daily, Sensitive, Sensitive Plus), 2 Min Timer with Quadpacer, 2 Year Warranty by Oral B, IPX7 Water Resistant, Round Brush Head (Lilac)",
      rating: 4.6,
      price: 1899,
      discount: 18,
      description: [
        "Rechargeable brush with long battery life.",
        "Pressure sensor to protect gums.",
        "Built-in timer for optimal brushing time.",
        "Soft bristles for gentle cleaning.",
        "Compatible with multiple brush heads.",
        "Compact and travel-ready design.",
      ],
    },
    {
      imageURL:
        "https://m.media-amazon.com/images/I/519s+YhKGdL._SY300_SX300_.jpg",
      category: "Personal Care",
      name: "Gillette All Purpose Styler: Battery Powered Beard Trimmer, Men's Razor & Edger - Fusion Razors For Men/Styler",
      rating: 4.5,
      price: 1699,
      discount: 15,
      description: [
        "Trimmer, shaver, and edger in one device.",
        "Waterproof design for wet and dry use.",
        "Includes three combs for different lengths.",
        "Precision blades for clean styling.",
        "Battery-powered for cordless convenience.",
        "Ergonomic grip for easy control.",
      ],
    },

    {
      imageURL:
        "https://m.media-amazon.com/images/I/41nf1pWdiNL._SX300_SY300_QL70_FMwebp_.jpg",
      category: "Gaming",
      name: "Gvyugke Gaming Headset Wireless 2.4GHz for PS5, PS4 Fortnite/Call of Duty/FPS Gamers, PC, Switch, Bluetooth 5.3 Gaming Headphones with ENC Microphone, Surround Sound, 40+H Battery (Black)",
      rating: 4.5,
      price: 7499,
      discount: 19,
      description: [
        "Bluetooth 5.3 for stable wireless connection.",
        "ENC mic for clear voice communication.",
        "Surround sound for immersive gameplay.",
        "40+ hour battery life for extended sessions.",
        "Compatible with PS5, PC, and Nintendo Switch.",
        "Comfortable ear cushions for long wear.",
      ],
    },
    {
      imageURL:
        "https://m.media-amazon.com/images/I/41wKrXxOIFL._SX300_SY300_QL70_FMwebp_.jpg",
      category: "Gaming",
      name: "PunnkFunnk BattleKiller Gaming Headset Multi-Platform Compatible with PS4, Xbox One, PC, Nintendo Switch, Mobile, 50mm Surround Sound, Noise-Canceling Mic, LED Lights(Black)",
      rating: 4.4,
      price: 17000,
      discount: 40,
      description: [
        "7.1 surround sound for directional audio.",
        "Noise reduction mic for clear team chat.",
        "LED lights for a stylish gaming setup.",
        "Compatible with PS4, PS5, Xbox, and PC.",
        "Adjustable headband for comfort.",
        "Durable build for long-term use.",
      ],
    },
    {
      imageURL:
        "https://m.media-amazon.com/images/I/41UiUQ17hBL._SX300_SY300_QL70_FMwebp_.jpg",
      category: "Gaming",
      name: "Amazon Basics RGB Wired Gaming On Ear Gaming Headphone, 2 Meter Braided Cable, with Mic, Breathable Fabric Earcups, Sleek Design, 3.5mm Connector (USB A only for RGB, Black)",
      rating: 4.2,
      price: 2499,
      discount: 15,
      description: [
        "RGB lighting for immersive ambiance.",
        "7.1 surround sound for enhanced gameplay.",
        "Noise-canceling mic for clear communication.",
        "Remote control for volume and mute.",
        "Refurbished model with full functionality.",
        "Comfortable fit for long gaming sessions.",
      ],
    },
    {
      imageURL:
        "https://m.media-amazon.com/images/I/31yap-qI6eL._SX300_SY300_QL70_FMwebp_.jpg",
      category: "Gaming",
      name: "pTron Studio Sports Wireless BT Gaming Over-Ear Headphones, 30MS Low-Latency for Thrilling Gaming Experience, RGB Lights, Boom HD Mic w/AI ENC, 60Hr Playtime, Punchy Sound, Type-C Fast Charging(Black)",
      rating: 4.6,
      price: 9583,
      discount: 18,
      description: [
        "60-hour battery life for uninterrupted play.",
        "ENC mic and Bluetooth 5.3 for clear audio.",
        "Noise-canceling mic for clear communication.",
        "Remote control for volume and mute.",
        "Refurbished model with full functionality.",
      ],
    },
  ],
};

const addProducts = async () => {
  try {
    const newData = new Products(productsData);
    const savedData = await newData.save();
    console.log("Data saved successfully", savedData);
  } catch (error) {
    console.log("Error in saving data");
  }
};

//addProducts();

// set all routes

app.get("/products", async (req, res) => {
  try {
    const products = await Products.find();
    if (Products.length != 0) {
      res.json(products);
    } else {
      res.status(404).json({ error: "Failed to fetch products " });
    }
  } catch (error) {}
});

app.get("/products/:productId", async (req, res) => {
  const productId = req.params.productId;
  try {
    const products = await Products.findOne();

    const product = products.products.id(productId);

    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ error: "Product not found" });
    }
  } catch (error) {
    console.log("Falied to fetch product.");
  }
});

app.get("/categories", async (req, res) => {
  try {
    const categories = await Category.findOne();
    if (categories) {
      res.json(categories);
    } else {
      res.status(404).json({ error: "Categories does not exists" });
    }
  } catch (error) {
    console.log("Falied to fetch categories");
  }
});

app.get("/categories/:categoryId", async (req, res) => {
  const categoryId = req.params.categoryId;
  try {
    const categories = await Category.findOne();

    const category = categories.categories.id(categoryId);

    if (category) {
      res.json(category);
    } else {
      res.status(404).json({ error: "Category not found." });
    }
  } catch (error) {
    console.log("Falied to fetch categories");
  }
});

app.get("/", (req, res) => {
  res.send("Hello CodeSandbox!");
});

app.listen(port, () => {
  console.log(`Sandbox listening on port ${port}`);
});
