// Browser-backed marketplace store so ElectroMart works seamlessly out of the box without a Node/DB server.
const KEY = 'electromart_db_v2';

const seed = {
  users: [
    { id: 'u1', name: 'Demo Buyer', email: 'buyer@demo.com', password: 'demo123', role: 'buyer' },
    { id: 'u2', name: 'Apex Components Pune', email: 'seller@demo.com', password: 'demo123', role: 'seller' },
    { id: 'u3', name: 'CircuitHub Traders', email: 'circuithub@demo.com', password: 'demo123', role: 'seller' },
  ],
  products: [
    {
      id: 'p1',
      sellerId: 'u2',
      sellerName: 'Apex Components Pune',
      name: 'Arduino Uno R3 Development Board',
      category: 'Microcontrollers',
      price: 495,
      stock: 42,
      specs: '5V logic, ATmega328P, 14 Digital I/O (6 PWM), 6 Analog Inputs, USB-B',
      description: 'ATmega328P 8-bit microcontroller board with USB-B interface and preloaded bootloader. Ideal for rapid prototyping.',
      image: '',
    },
    {
      id: 'p2',
      sellerId: 'u2',
      sellerName: 'Apex Components Pune',
      name: 'ESP32 Wi-Fi + Bluetooth DevKit',
      category: 'Microcontrollers',
      price: 385,
      stock: 65,
      specs: '3.3V logic, 30 pins, Dual-core 240 MHz, Wi-Fi 802.11 b/g/n + BLE',
      description: 'Dual-core 32-bit MCU with integrated RF shield and PCB antenna for IoT, telemetry, and wireless robotics.',
      image: '',
    },
    {
      id: 'p3',
      sellerId: 'u2',
      sellerName: 'Apex Components Pune',
      name: 'HC-SR04 Ultrasonic Distance Sensor',
      category: 'Sensors',
      price: 95,
      stock: 110,
      specs: '4 pins: VCC (5V), Trig, Echo, GND · Range 2 cm – 400 cm',
      description: 'Non-contact 40 kHz ultrasonic ranging module with 3 mm resolution for robotics and level sensing.',
      image: '',
    },
    {
      id: 'p4',
      sellerId: 'u3',
      sellerName: 'CircuitHub Traders',
      name: 'DHT11 Temperature & Humidity Sensor',
      category: 'Sensors',
      price: 75,
      stock: 85,
      specs: '3 pins: VCC (3.3–5V), Data, GND · 0–50 °C / 20–90% RH',
      description: 'Calibrated digital temperature and relative humidity module on breakout PCB with pull-up resistor.',
      image: '',
    },
    {
      id: 'p5',
      sellerId: 'u2',
      sellerName: 'Apex Components Pune',
      name: 'MPU-6050 6-Axis Gyroscope & Accelerometer',
      category: 'Sensors',
      price: 145,
      stock: 28,
      specs: '8 pins: VCC, GND, SCL, SDA, XDA, XCL, AD0, INT · I2C',
      description: 'GY-521 breakout board combining a 3-axis MEMS gyroscope and 3-axis accelerometer with DMP.',
      image: '',
    },
    {
      id: 'p6',
      sellerId: 'u2',
      sellerName: 'Apex Components Pune',
      name: 'L298N Dual H-Bridge Motor Driver',
      category: 'Modules',
      price: 165,
      stock: 34,
      specs: '5V–35V motor supply, up to 2A/channel, onboard 5V regulator',
      description: 'Dual full-bridge high-current driver module with aluminum heatsink for driving 2 DC motors or 1 stepper.',
      image: '',
    },
    {
      id: 'p7',
      sellerId: 'u3',
      sellerName: 'CircuitHub Traders',
      name: '0.96-inch OLED Display (SSD1306)',
      category: 'Displays',
      price: 210,
      stock: 19,
      specs: '4 pins (I2C): GND, VCC (3.3–5V), SCL, SDA · 128×64 px',
      description: 'High-contrast monochrome I2C OLED display module requiring no backlight.',
      image: '',
    },
    {
      id: 'p8',
      sellerId: 'u2',
      sellerName: 'Apex Components Pune',
      name: '16x2 Character LCD Display (I2C)',
      category: 'Displays',
      price: 155,
      stock: 0,
      specs: '4 pins with I2C backpack: GND, VCC (5V), SDA, SCL',
      description: 'HD44780-compatible 16×2 LCD with pre-soldered PCF8574 I2C adapter and contrast trimmer.',
      image: '',
    },
    {
      id: 'p9',
      sellerId: 'u2',
      sellerName: 'Apex Components Pune',
      name: 'SG90 Micro Servo Motor (180°)',
      category: 'Modules',
      price: 115,
      stock: 54,
      specs: '3 wires: Brown (GND), Red (5V), Orange (50 Hz PWM) · 1.8 kg·cm',
      description: 'Lightweight 9g hobby servo motor with plastic gears and mounting horns for robotic arms.',
      image: '',
    },
    {
      id: 'p10',
      sellerId: 'u2',
      sellerName: 'Apex Components Pune',
      name: 'LM7805 5V Linear Voltage Regulator',
      category: 'Power',
      price: 18,
      stock: 600,
      specs: 'TO-220 package · Input 7–35V DC, Output 5V / 1.5A max',
      description: 'Classic 3-terminal positive 5V voltage regulator with thermal overload and short-circuit protection.',
      image: '',
    },
    {
      id: 'p11',
      sellerId: 'u2',
      sellerName: 'Apex Components Pune',
      name: 'ATmega328P-PU Microcontroller IC',
      category: 'Microcontrollers',
      price: 280,
      stock: 4,
      specs: 'DIP-28 · 32 KB Flash, 2 KB SRAM, 1 KB EEPROM, 20 MHz',
      description: '8-bit AVR RISC microcontroller in breadboard-friendly DIP-28 package.',
      image: '',
    },
    {
      id: 'p12',
      sellerId: 'u2',
      sellerName: 'Apex Components Pune',
      name: '1k Ohm Carbon Film Resistor (Pack of 100)',
      category: 'Passive',
      price: 45,
      stock: 90,
      specs: '1/4 W, ±5% tolerance, axial through-hole',
      description: 'Standard 1kΩ axial resistors with color bands (Brown-Black-Red-Gold) for LEDs and pull-ups.',
      image: '',
    },
    {
      id: 'p13',
      sellerId: 'u3',
      sellerName: 'CircuitHub Traders',
      name: 'MFRC522 RFID Reader + Tag Kit',
      category: 'Sensors',
      price: 190,
      stock: 23,
      specs: '3.3V SPI · 13.56 MHz contactless reader + 1 card + 1 keyfob',
      description: 'Contactless RFID/NFC reader/writer module for access control and smart attendance prototypes.',
      image: '',
    },
    {
      id: 'p14',
      sellerId: 'u2',
      sellerName: 'Apex Components Pune',
      name: '830-Point Solderless Breadboard',
      category: 'Tools',
      price: 90,
      stock: 47,
      specs: '830 tie-points · Dual +/- power rails · 2.54 mm pitch',
      description: 'Reusable prototyping breadboard with phosphor bronze spring clips and adhesive backing.',
      image: '',
    },
  ],
  requests: [
    {
      id: 'req1',
      buyerId: 'u1',
      buyerName: 'Demo Buyer',
      title: '16x2 Character LCD Display with I2C Backpack',
      quantity: 5,
      description: 'Need 5 units with blue backlight and pre-soldered I2C module for college robotics batch.',
      image: '',
      status: 'open',
      quotes: [
        {
          id: 'q1',
          sellerId: 'u3',
          sellerName: 'CircuitHub Traders',
          price: 148,
          deliveryDays: 2,
          message: 'Ready in stock, tested before dispatch. Bulk discount applied.',
        },
      ],
      acceptedQuoteId: null,
      createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    },
    {
      id: 'req2',
      buyerId: 'u1',
      buyerName: 'Demo Buyer',
      title: 'BME280 3.3V Barometric Pressure Sensor',
      quantity: 2,
      description: 'Prefer 6-pin I2C/SPI breakout (genuine Bosch BME280, not BMP280).',
      image: '',
      status: 'open',
      quotes: [],
      acceptedQuoteId: null,
      createdAt: new Date(Date.now() - 3600000 * 6).toISOString(),
    },
  ],
  notifications: [
    {
      id: 'n1',
      userId: 'u1',
      text: 'CircuitHub Traders sent a quote of ₹148/unit for "16x2 Character LCD Display with I2C Backpack"',
      read: false,
      createdAt: new Date(Date.now() - 3600000 * 18).toISOString(),
    },
    {
      id: 'n2',
      userId: 'u2',
      text: 'New buyer request: BME280 3.3V Barometric Pressure Sensor (qty 2)',
      read: false,
      createdAt: new Date(Date.now() - 3600000 * 6).toISOString(),
    },
  ],
};

function read() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* fall through to seed */
  }
  localStorage.setItem(KEY, JSON.stringify(seed));
  return JSON.parse(JSON.stringify(seed));
}

function write(db) {
  localStorage.setItem(KEY, JSON.stringify(db));
}

export const uid = () => Math.random().toString(36).slice(2, 10);
export const wait = (value) => new Promise((resolve) => setTimeout(() => resolve(value), 120));

export function notify(db, userId, text) {
  db.notifications.unshift({
    id: uid(),
    userId,
    text,
    read: false,
    createdAt: new Date().toISOString(),
  });
}

export const mockDb = { read, write };
