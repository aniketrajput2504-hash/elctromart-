import axios from 'axios';

const AI_BASE_URL = import.meta.env.VITE_AI_API_URL || '/ai-api';

const aiClient = axios.create({
  baseURL: AI_BASE_URL,
  timeout: 30000,
});

// Built-in fallback catalog mirror so users can browse supported components even if the Python CLIP server is stopped.
export const FALLBACK_AI_CATALOG = [
  { id: 'hc_sr04', name: 'HC-SR04 Ultrasonic Distance Sensor', category: 'Sensor', description: 'Measures distance from 2 cm to 400 cm using 40 kHz ultrasonic pulses.', pins_or_specs: '4 pins: VCC (5V), Trig, Echo, GND' },
  { id: 'dht11', name: 'DHT11 Temperature & Humidity Sensor', category: 'Sensor', description: 'Digital temperature (0-50 C) and relative humidity (20-90%) sensor.', pins_or_specs: '3 or 4 pins: VCC (3.3-5V), Data, (NC), GND' },
  { id: 'pir_hcsr501', name: 'HC-SR501 PIR Motion Sensor', category: 'Sensor', description: 'Detects human/animal infrared motion up to ~7 meters.', pins_or_specs: '3 pins: VCC (5-12V), OUT (Digital), GND' },
  { id: 'mpu6050', name: 'MPU-6050 6-Axis Gyroscope & Accelerometer', category: 'Sensor', description: '3-axis accelerometer + 3-axis gyroscope over I2C.', pins_or_specs: '8 pins: VCC, GND, SCL, SDA, XDA, XCL, AD0, INT' },
  { id: 'bmp280', name: 'BMP280 / BME280 Barometric Pressure Sensor', category: 'Sensor', description: 'Measures barometric pressure, altitude, and temperature via I2C/SPI.', pins_or_specs: '4 or 6 pins: VCC (3.3V), GND, SCL, SDA, CSB, SDO' },
  { id: 'rfid_rc522', name: 'MFRC522 RFID Reader Module', category: 'Sensor', description: '13.56 MHz contactless RFID/NFC card reader/writer over SPI.', pins_or_specs: '8 pins: SDA, SCK, MOSI, MISO, IRQ, GND, RST, 3.3V' },
  { id: 'arduino_uno', name: 'Arduino Uno R3 Development Board', category: 'Microcontroller', description: 'ATmega328P 8-bit microcontroller board with 14 digital & 6 analog pins.', pins_or_specs: '5V logic, 14 Digital I/O (6 PWM), 6 Analog Inputs, USB-B' },
  { id: 'arduino_nano', name: 'Arduino Nano Development Board', category: 'Microcontroller', description: 'Breadboard-friendly ATmega328P microcontroller board.', pins_or_specs: '5V logic, 30 pins, Mini-USB / USB-C' },
  { id: 'esp32', name: 'ESP32 Wi-Fi + Bluetooth DevKit', category: 'Microcontroller', description: 'Dual-core 32-bit MCU with built-in Wi-Fi and Bluetooth LE.', pins_or_specs: '3.3V logic, 30/38 pins, Micro-USB or USB-C' },
  { id: 'esp8266_nodemcu', name: 'ESP8266 NodeMCU Wi-Fi Board', category: 'Microcontroller', description: 'Low-cost Wi-Fi microcontroller board popular for IoT prototypes.', pins_or_specs: '3.3V logic, Micro-USB, 11 digital I/O, 1 analog input' },
  { id: 'raspberry_pi', name: 'Raspberry Pi Single-Board Computer', category: 'Microcontroller / SBC', description: 'ARM Linux single-board computer with 40-pin GPIO header.', pins_or_specs: '5V USB power, 40-pin 3.3V GPIO, HDMI, USB, Wi-Fi' },
  { id: 'l298n', name: 'L298N Dual H-Bridge Motor Driver', category: 'Driver / Module', description: 'Drives up to 2 DC motors or 1 stepper motor up to 2A per channel.', pins_or_specs: '12V/5V/GND terminals, OUT1-OUT4, IN1-IN4, ENA, ENB' },
  { id: 'relay_module', name: 'Electromechanical Relay Module', category: 'Driver / Module', description: 'Opto-isolated switch allowing low-voltage MCUs to control AC/DC loads.', pins_or_specs: 'Control: VCC, GND, IN | Load: COM, NO, NC' },
  { id: 'servo_sg90', name: 'SG90 / MG90S Micro Servo Motor', category: 'Actuator', description: '180-degree positional micro servo controlled via 50 Hz PWM signal.', pins_or_specs: '3 wires: Brown (GND), Red (5V), Orange/Yellow (PWM)' },
  { id: 'lcd_16x2', name: '16x2 Character LCD Display', category: 'Display', description: 'Displays 2 rows of 16 ASCII characters (parallel or with I2C backpack).', pins_or_specs: '16 pins (VSS..K) or 4 pins with I2C backpack' },
  { id: 'oled_ssd1306', name: '0.96-inch OLED Display (SSD1306)', category: 'Display', description: '128x64 monochrome graphical OLED display over I2C or SPI.', pins_or_specs: '4 pins (I2C): GND, VCC (3.3-5V), SCL, SDA' },
  { id: 'resistor', name: 'Axial Carbon / Metal Film Resistor', category: 'Passive Component', description: 'Limits electric current and divides voltage; value encoded in color bands.', pins_or_specs: '2 non-polarized leads, 1/4W or 1/2W axial package' },
  { id: 'mosfet_to220', name: 'Power MOSFET / Voltage Regulator (TO-220)', category: 'Semiconductor', description: 'High-current power MOSFET (e.g., IRFZ44N) or linear regulator (e.g., LM7805).', pins_or_specs: '3 thick pins + metal tab' },
  { id: 'dip_ic', name: 'Dual In-line Package IC (DIP Chip)', category: 'Integrated Circuit', description: 'Through-hole integrated circuit (e.g., NE555, LM358, ATmega328P).', pins_or_specs: '8 to 40 pins; notch/dot marks Pin 1' },
  { id: 'breadboard', name: 'Solderless Prototyping Breadboard', category: 'Prototyping', description: 'Reusable solderless matrix for quickly wiring and testing circuits.', pins_or_specs: '5-hole terminal strips + side +/- power buses' },
];

export async function checkAiHealth() {
  try {
    const { data } = await aiClient.get('/health', { timeout: 2500 });
    return { online: data?.status === 'ready', ...data };
  } catch {
    return { online: false, status: 'offline' };
  }
}

export async function getAiCatalog() {
  try {
    const { data } = await aiClient.get('/catalog', { timeout: 3000 });
    return { fromBackend: true, components: data?.components || [] };
  } catch {
    return { fromBackend: false, components: FALLBACK_AI_CATALOG };
  }
}

function localFilenameIdentify(file, customLabels = '', topK = 5) {
  const words = (file?.name || '')
    .replace(/\.[^.]+$/, '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 2);

  const customSpecs = customLabels
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
    .map((name, idx) => ({
      id: `custom_${idx}`,
      name,
      category: 'Custom Component',
      description: 'User-provided custom label.',
      pins_or_specs: 'Custom entry',
    }));

  const pool = [...FALLBACK_AI_CATALOG, ...customSpecs];
  const scored = pool
    .map((item) => {
      const hay = `${item.id} ${item.name} ${item.category} ${item.description}`.toLowerCase();
      const hits = words.filter((w) => hay.includes(w)).length;
      return { item, hits };
    })
    .filter((x) => x.hits > 0)
    .sort((a, b) => b.hits - a.hits)
    .slice(0, topK);

  if (scored.length === 0) {
    return {
      source: 'local-fallback',
      backendOffline: true,
      is_electronic: true,
      electronic_confidence: 0,
      message: 'CLIP AI backend is offline and the filename did not match a catalog part. Start backend/app.py for real image vision.',
      predictions: [],
      raw_top_match: null,
    };
  }

  const totalHits = scored.reduce((sum, s) => sum + s.hits, 0) || 1;
  const predictions = scored.map((s, idx) => ({
    ...s.item,
    confidence: Number((s.hits / totalHits).toFixed(4)),
    similarity: Number((0.28 - idx * 0.03).toFixed(4)),
  }));

  return {
    source: 'local-fallback',
    backendOffline: true,
    is_electronic: true,
    electronic_confidence: 0.85,
    message: `Matched from filename (${predictions[0].name}). Start the Python AI server for full CLIP image vision.`,
    predictions,
    raw_top_match: null,
  };
}

export async function identifyComponent(file, { customLabels = '', topK = 5 } = {}) {
  const form = new FormData();
  form.append('file', file);
  form.append('custom_labels', customLabels);
  form.append('top_k', String(topK));

  try {
    const { data } = await aiClient.post('/identify', form, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return {
      source: 'clip-ai',
      backendOffline: false,
      ...data,
    };
  } catch (err) {
    // Only fall back when the Python backend isn't reachable / proxy failed; bubble up genuine 4xx validation errors.
    const status = err?.response?.status;
    if (status && status >= 400 && status < 500) {
      throw new Error(err.response?.data?.detail || 'Could not process image.');
    }
    return localFilenameIdentify(file, customLabels, topK);
  }
}

// Maps backend/catalog categories into marketplace SearchBar categories.
export function mapAiCategoryToMarket(aiCategory = '') {
  const c = aiCategory.toLowerCase();
  if (c.includes('sensor')) return 'Sensors';
  if (c.includes('microcontroller') || c.includes('sbc')) return 'Microcontrollers';
  if (c.includes('display')) return 'Displays';
  if (c.includes('passive')) return 'Passive';
  if (c.includes('semiconductor') || c.includes('integrated')) return 'Semiconductors';
  if (c.includes('driver') || c.includes('actuator')) return 'Modules';
  if (c.includes('prototyping')) return 'Tools';
  return '';
}
