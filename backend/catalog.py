"""Electronic component & sensor catalog with CLIP prompt ensembles and non-electronic guard prompts."""

from dataclasses import dataclass


@dataclass(frozen=True)
class ComponentSpec:
    id: str
    name: str
    category: str
    prompts: tuple[str, ...]
    description: str
    pins_or_specs: str


COMPONENT_CATALOG: tuple[ComponentSpec, ...] = (
    # --- Sensors ---
    ComponentSpec(
        id="hc_sr04",
        name="HC-SR04 Ultrasonic Distance Sensor",
        category="Sensor",
        prompts=(
            "an HC-SR04 ultrasonic distance sensor module with two silver metal transducer cylinders",
            "an electronic ultrasonic sensor with two round speaker-like transducers on a blue PCB",
        ),
        description="Measures distance from 2 cm to 400 cm using 40 kHz ultrasonic pulses.",
        pins_or_specs="4 pins: VCC (5V), Trig, Echo, GND",
    ),
    ComponentSpec(
        id="dht11",
        name="DHT11 Temperature & Humidity Sensor",
        category="Sensor",
        prompts=(
            "a DHT11 blue plastic grid temperature and humidity sensor module",
            "a small blue perforated cube DHT11 humidity sensor on a PCB",
        ),
        description="Digital temperature (0-50 C) and relative humidity (20-90%) sensor.",
        pins_or_specs="3 or 4 pins: VCC (3.3-5V), Data, (NC), GND",
    ),
    ComponentSpec(
        id="dht22",
        name="DHT22 (AM2302) Precision Temp & Humidity Sensor",
        category="Sensor",
        prompts=(
            "a white plastic grid DHT22 AM2302 temperature and humidity sensor",
            "a white perforated rectangular DHT22 electronic sensor",
        ),
        description="Higher-accuracy digital temperature and humidity sensor (-40 to 80 C).",
        pins_or_specs="3 or 4 pins: VCC (3.3-6V), Data, GND",
    ),
    ComponentSpec(
        id="pir_hcsr501",
        name="HC-SR501 PIR Motion Sensor",
        category="Sensor",
        prompts=(
            "an HC-SR501 PIR motion sensor with a white plastic Fresnel dome lens",
            "a passive infrared motion detector module with a white golf-ball dome cap",
        ),
        description="Detects human/animal infrared motion up to ~7 meters.",
        pins_or_specs="3 pins: VCC (5-12V), OUT (Digital), GND + sensitivity/delay pots",
    ),
    ComponentSpec(
        id="ir_obstacle",
        name="IR Infrared Obstacle Avoidance Sensor",
        category="Sensor",
        prompts=(
            "an IR infrared obstacle avoidance sensor module with one black and one clear LED and blue potentiometer",
            "an infrared proximity sensor board with two IR LEDs pointing forward",
        ),
        description="Short-range obstacle/line reflection sensor using IR emitter & photodiode.",
        pins_or_specs="3 pins: VCC (3.3-5V), GND, OUT (Digital)",
    ),
    ComponentSpec(
        id="mq_gas",
        name="MQ-Series Gas / Smoke Sensor (MQ-2 / MQ-135)",
        category="Sensor",
        prompts=(
            "an MQ-2 or MQ-135 gas sensor module with a cylindrical stainless steel mesh cap",
            "a round metal mesh gas detector sensor soldered onto a small PCB",
        ),
        description="Detects LPG, smoke, alcohol, CO, or air quality gases depending on MQ variant.",
        pins_or_specs="4 pins: VCC (5V), GND, DO (Digital), AO (Analog)",
    ),
    ComponentSpec(
        id="soil_moisture",
        name="Soil Moisture Sensor",
        category="Sensor",
        prompts=(
            "a two-pronged fork-shaped soil moisture sensor probe with comparator board",
            "a YL-69 or capacitive soil moisture sensor blade electronic module",
        ),
        description="Measures volumetric moisture in soil for smart irrigation projects.",
        pins_or_specs="4 pins on comparator: VCC, GND, DO, AO",
    ),
    ComponentSpec(
        id="ldr_module",
        name="LDR Photoresistor / Light Sensor",
        category="Sensor",
        prompts=(
            "an LDR light dependent resistor photoresistor with wavy orange-red serpentine track on top",
            "a small round photoresistor light sensor or LDR module",
        ),
        description="Variable resistor whose resistance decreases as ambient light increases.",
        pins_or_specs="2 leads (non-polarized) or 3-4 pin comparator module",
    ),
    ComponentSpec(
        id="mpu6050",
        name="MPU-6050 6-Axis Gyroscope & Accelerometer",
        category="Sensor",
        prompts=(
            "a small blue GY-521 MPU6050 gyroscope accelerometer IMU breakout board",
            "an MPU-6050 8-pin I2C inertial measurement unit sensor module",
        ),
        description="3-axis accelerometer + 3-axis gyroscope over I2C.",
        pins_or_specs="8 pins: VCC, GND, SCL, SDA, XDA, XCL, AD0, INT",
    ),
    ComponentSpec(
        id="bmp280",
        name="BMP280 / BME280 Barometric Pressure Sensor",
        category="Sensor",
        prompts=(
            "a tiny purple or blue BMP280 BME280 pressure sensor breakout with small silver metal lid",
            "a barometric pressure temperature sensor module with tiny square metal sensor chip",
        ),
        description="Measures barometric pressure, altitude, and temperature via I2C/SPI.",
        pins_or_specs="4 or 6 pins: VCC (3.3V), GND, SCL, SDA, CSB, SDO",
    ),
    ComponentSpec(
        id="water_level",
        name="Rain / Water Level Depth Sensor",
        category="Sensor",
        prompts=(
            "a red water level depth sensor PCB with parallel copper trace strips",
            "a raindrop or water level detection sensor board with exposed parallel lines",
        ),
        description="Detects water depth or rain droplets across parallel exposed traces.",
        pins_or_specs="3 pins: + (VCC), - (GND), S (Analog Signal)",
    ),
    ComponentSpec(
        id="sound_sensor",
        name="KY-037 / LM393 Sound Microphone Sensor",
        category="Sensor",
        prompts=(
            "a microphone sound sensor module with an electret mic cylinder and blue potentiometer",
            "a small PCB sound detector with cylindrical condenser microphone capsule",
        ),
        description="Detects sound intensity / claps via electret microphone + comparator.",
        pins_or_specs="3 or 4 pins: VCC, GND, DO, (AO)",
    ),
    ComponentSpec(
        id="flame_sensor",
        name="IR Flame Detection Sensor Module",
        category="Sensor",
        prompts=(
            "a flame sensor module with a black round 5mm IR receiver LED and LM393 comparator",
            "an infrared fire flame detector board with black LED bulb at the tip",
        ),
        description="Detects 760-1100 nm infrared light emitted by flames.",
        pins_or_specs="3 or 4 pins: VCC, GND, DO, AO",
    ),
    ComponentSpec(
        id="hx711_loadcell",
        name="Load Cell Weight Sensor & HX711",
        category="Sensor",
        prompts=(
            "an aluminum bar strain gauge load cell weight sensor with white silicone patch and wires",
            "an HX711 load cell amplifier board or aluminum beam weight sensor",
        ),
        description="Measures weight/force via Wheatstone bridge strain gauges + 24-bit ADC.",
        pins_or_specs="4 wires (E+, E-, A+, A-) to HX711 -> DT, SCK, VCC, GND",
    ),
    ComponentSpec(
        id="rfid_rc522",
        name="MFRC522 RFID Reader Module",
        category="Sensor",
        prompts=(
            "a blue RC522 RFID reader PCB with rectangular spiral copper antenna traces",
            "an MFRC522 13.56MHz RFID module board with printed PCB antenna coil",
        ),
        description="13.56 MHz contactless RFID/NFC card reader/writer over SPI.",
        pins_or_specs="8 pins: SDA, SCK, MOSI, MISO, IRQ, GND, RST, 3.3V",
    ),
    ComponentSpec(
        id="hall_sensor",
        name="Hall Effect Magnetic Sensor",
        category="Sensor",
        prompts=(
            "a Hall effect magnetic sensor module or 3-pin black TO-92 A3144 sensor on PCB",
            "a magnetic field Hall sensor breakout board with small 3-legged black sensor",
        ),
        description="Detects magnetic fields for RPM counting, door sensors, and motor feedback.",
        pins_or_specs="3 pins: VCC, GND, Signal/OUT",
    ),
    ComponentSpec(
        id="gps_neo6m",
        name="NEO-6M GPS Module",
        category="Sensor",
        prompts=(
            "a NEO-6M GPS receiver module with square ceramic patch antenna",
            "a blue GPS module connected to a square beige ceramic antenna",
        ),
        description="Receives satellite GPS coordinates via UART serial.",
        pins_or_specs="4 pins: VCC, RX, TX, GND",
    ),
    ComponentSpec(
        id="max30102",
        name="MAX30102 Pulse Oximeter & Heart Rate Sensor",
        category="Sensor",
        prompts=(
            "a small MAX30100 or MAX30102 pulse oximeter heart rate sensor breakout board",
            "a finger pulse heart rate optical sensor module with glossy dual optical window",
        ),
        description="Optical PPG heart-rate and SpO2 blood oxygen sensor over I2C.",
        pins_or_specs="VIN, SCL, SDA, INT, GND",
    ),
    # --- Microcontrollers & Boards ---
    ComponentSpec(
        id="arduino_uno",
        name="Arduino Uno R3 Development Board",
        category="Microcontroller",
        prompts=(
            "a teal blue Arduino Uno microcontroller development board with USB-B port and black pin headers",
            "an Arduino Uno R3 circuit board with ATmega328P DIP chip and barrel power jack",
        ),
        description="ATmega328P 8-bit microcontroller board with 14 digital & 6 analog pins.",
        pins_or_specs="5V logic, 14 Digital I/O (6 PWM), 6 Analog Inputs, USB-B",
    ),
    ComponentSpec(
        id="arduino_nano",
        name="Arduino Nano Development Board",
        category="Microcontroller",
        prompts=(
            "a compact narrow blue Arduino Nano microcontroller board with mini or USB-C port and dual pin rows",
            "an Arduino Nano breadboard-friendly microcontroller PCB",
        ),
        description="Breadboard-friendly ATmega328P microcontroller board.",
        pins_or_specs="5V logic, 30 pins, Mini-USB / USB-C",
    ),
    ComponentSpec(
        id="esp32",
        name="ESP32 Wi-Fi + Bluetooth DevKit",
        category="Microcontroller",
        prompts=(
            "an ESP32 development board with silver RF shield can and black PCB Wi-Fi antenna",
            "a black ESP32 DevKit microcontroller module with metallic ESP-WROOM-32 shield",
        ),
        description="Dual-core 32-bit MCU with built-in Wi-Fi and Bluetooth LE.",
        pins_or_specs="3.3V logic, 30/38 pins, Micro-USB or USB-C, ADC/DAC/PWM/I2C/SPI",
    ),
    ComponentSpec(
        id="esp8266_nodemcu",
        name="ESP8266 NodeMCU Wi-Fi Board",
        category="Microcontroller",
        prompts=(
            "an ESP8266 NodeMCU development board with zig-zag gold PCB antenna and silver ESP-12E shield",
            "a NodeMCU ESP8266 Wi-Fi microcontroller board",
        ),
        description="Low-cost Wi-Fi microcontroller board popular for IoT prototypes.",
        pins_or_specs="3.3V logic, Micro-USB, 11 digital I/O, 1 analog input",
    ),
    ComponentSpec(
        id="raspberry_pi",
        name="Raspberry Pi Single-Board Computer",
        category="Microcontroller / SBC",
        prompts=(
            "a green Raspberry Pi single board computer with 40 GPIO pins USB ports and Ethernet jack",
            "a Raspberry Pi circuit board with metal Broadcom processor and dual USB ports",
        ),
        description="ARM Linux single-board computer with 40-pin GPIO header.",
        pins_or_specs="5V USB power, 40-pin 3.3V GPIO, HDMI, USB, Wi-Fi",
    ),
    # --- Drivers, Displays & Actuators ---
    ComponentSpec(
        id="l298n",
        name="L298N Dual H-Bridge Motor Driver",
        category="Driver / Module",
        prompts=(
            "a red L298N motor driver module with large black finned aluminum heatsink and blue screw terminals",
            "an L298N dual H-bridge DC motor controller PCB with big black heatsink",
        ),
        description="Drives up to 2 DC motors or 1 stepper motor up to 2A per channel.",
        pins_or_specs="12V/5V/GND terminals, OUT1-OUT4, IN1-IN4, ENA, ENB",
    ),
    ComponentSpec(
        id="relay_module",
        name="Electromechanical Relay Module",
        category="Driver / Module",
        prompts=(
            "a blue plastic rectangular Songle relay module on a PCB with green or blue screw terminals",
            "a 1-channel or multi-channel 5V relay switching module with blue relay cube",
        ),
        description="Opto-isolated switch allowing low-voltage MCUs to control AC/DC loads.",
        pins_or_specs="Control: VCC, GND, IN | Load: COM, NO, NC",
    ),
    ComponentSpec(
        id="servo_sg90",
        name="SG90 / MG90S Micro Servo Motor",
        category="Actuator",
        prompts=(
            "a small translucent blue SG90 micro servo motor with white plastic horn arm and 3-wire ribbon cable",
            "a miniature hobby servo motor with gear box and orange/red/brown wire connector",
        ),
        description="180-degree positional micro servo controlled via 50 Hz PWM signal.",
        pins_or_specs="3 wires: Brown (GND), Red (5V), Orange/Yellow (PWM Signal)",
    ),
    ComponentSpec(
        id="lcd_16x2",
        name="16x2 Character LCD Display",
        category="Display",
        prompts=(
            "a green or blue 16x2 character LCD screen module with 16 pin header holes on top",
            "an HD44780 16x2 liquid crystal display electronic module",
        ),
        description="Displays 2 rows of 16 ASCII characters (parallel or with I2C backpack).",
        pins_or_specs="16 pins (VSS..K) or 4 pins with I2C backpack (GND, VCC, SDA, SCL)",
    ),
    ComponentSpec(
        id="oled_ssd1306",
        name="0.96-inch OLED Display (SSD1306)",
        category="Display",
        prompts=(
            "a tiny 0.96 inch black glass OLED display screen on a blue PCB with 4 pins",
            "an SSD1306 miniature I2C OLED display module",
        ),
        description="128x64 monochrome graphical OLED display over I2C or SPI.",
        pins_or_specs="4 pins (I2C): GND, VCC (3.3-5V), SCL, SDA",
    ),
    ComponentSpec(
        id="seven_segment",
        name="7-Segment LED Numeric Display",
        category="Display",
        prompts=(
            "a 7-segment LED digital numeric display module showing figure-8 segments",
            "a black face 7-segment electronic digit display component",
        ),
        description="Displays decimal digits 0-9 using 7 individual LED segments + decimal point.",
        pins_or_specs="10 pins (single digit, common cathode or common anode)",
    ),
    ComponentSpec(
        id="dc_motor",
        name="DC Brushed Motor / BO Gear Motor",
        category="Actuator",
        prompts=(
            "a small cylindrical brushed DC electric motor or yellow plastic BO gear motor",
            "a miniature DC hobby motor with metal shaft",
        ),
        description="Converts DC electrical power into continuous rotational motion.",
        pins_or_specs="2 terminals (+ / -), speed controlled via PWM / motor driver",
    ),
    ComponentSpec(
        id="buzzer",
        name="Active / Passive Piezo Buzzer",
        category="Actuator",
        prompts=(
            "a small round black cylindrical piezo buzzer with sound hole in the center",
            "a black circular electronic buzzer component with top acoustic pinhole",
        ),
        description="Produces alert tones or melodies from DC voltage or PWM signal.",
        pins_or_specs="2 pins (+ and -) or 3-pin buzzer module",
    ),
    # --- Discrete Electronic Components ---
    ComponentSpec(
        id="resistor",
        name="Axial Carbon / Metal Film Resistor",
        category="Passive Component",
        prompts=(
            "a beige or blue axial through-hole resistor with colored tolerance bands and two metal wire leads",
            "electronic axial resistors with color code stripes",
        ),
        description="Limits electric current and divides voltage; value encoded in color bands.",
        pins_or_specs="2 non-polarized leads, 1/4W or 1/2W axial package",
    ),
    ComponentSpec(
        id="electrolytic_capacitor",
        name="Electrolytic Capacitor",
        category="Passive Component",
        prompts=(
            "a cylindrical aluminum electrolytic capacitor with black or blue sleeve and silver top vent",
            "a polarized radial barrel capacitor with voltage and uF markings on the side",
        ),
        description="High-capacitance polarized capacitor for power-supply filtering & decoupling.",
        pins_or_specs="2 polarized leads: longer = Anode (+), stripe side = Cathode (-)",
    ),
    ComponentSpec(
        id="ceramic_capacitor",
        name="Ceramic Disc / Multilayer Capacitor",
        category="Passive Component",
        prompts=(
            "a small orange-tan ceramic disc capacitor with two wire legs",
            "a flat round yellow or brown ceramic capacitor electronic component",
        ),
        description="Non-polarized low-capacitance capacitor for high-frequency bypassing & timing.",
        pins_or_specs="2 non-polarized leads, marked with 3-digit code (e.g., 104 = 100nF)",
    ),
    ComponentSpec(
        id="inductor",
        name="Inductor / Toroidal Coil",
        category="Passive Component",
        prompts=(
            "a copper wire wound toroidal inductor coil or drum core choke inductor",
            "an electronic inductor component with visible enameled copper windings",
        ),
        description="Stores energy in a magnetic field; used in filters, buck/boost converters.",
        pins_or_specs="2 terminals, measured in microhenries (uH) or millihenries (mH)",
    ),
    ComponentSpec(
        id="diode",
        name="PN Junction / Zener Diode",
        category="Semiconductor",
        prompts=(
            "a small black cylindrical axial diode like 1N4007 with silver cathode band",
            "an electronic axial rectifier diode with grey stripe at one end",
        ),
        description="Allows current to flow primarily in one direction (anode to cathode).",
        pins_or_specs="2 polarized leads: Anode -> Cathode (marked by silver/white band)",
    ),
    ComponentSpec(
        id="led",
        name="Light Emitting Diode (LED)",
        category="Optoelectronic",
        prompts=(
            "a 5mm domed colored plastic LED light emitting diode with two metal legs",
            "a red green blue or clear domed through-hole LED component",
        ),
        description="Emits light when forward biased; requires a current-limiting resistor.",
        pins_or_specs="2 polarized leads: Longer = Anode (+), Flat-edge/shorter = Cathode (-)",
    ),
    ComponentSpec(
        id="transistor_to92",
        name="BJT Transistor (TO-92 Package)",
        category="Semiconductor",
        prompts=(
            "a small black half-cylinder D-shaped TO-92 transistor with three wire legs",
            "a three-legged black TO-92 BJT transistor like BC547 or 2N2222",
        ),
        description="Small-signal bipolar junction transistor for switching and amplification.",
        pins_or_specs="3 pins (Emitter, Base, Collector — check datasheet for exact pinout)",
    ),
    ComponentSpec(
        id="mosfet_to220",
        name="Power MOSFET / Voltage Regulator (TO-220)",
        category="Semiconductor",
        prompts=(
            "a black TO-220 package MOSFET or 7805 voltage regulator with silver metal mounting tab hole and three legs",
            "a three-pin TO-220 power transistor with metal heatsink tab on top",
        ),
        description="High-current power MOSFET (e.g., IRFZ44N) or linear regulator (e.g., LM7805).",
        pins_or_specs="3 thick pins + metal tab; read printed part code on front face",
    ),
    ComponentSpec(
        id="dip_ic",
        name="Dual In-line Package IC (DIP Chip)",
        category="Integrated Circuit",
        prompts=(
            "a black rectangular DIP integrated circuit microchip with two parallel rows of metal pins",
            "a black dual in-line package IC chip like 555 timer or LM358 op-amp",
        ),
        description="Through-hole integrated circuit (e.g., NE555, LM358, 74HC595, ATmega).",
        pins_or_specs="8 to 40 pins; notch/dot marks Pin 1 (counter-clockwise numbering)",
    ),
    ComponentSpec(
        id="potentiometer",
        name="Rotary Potentiometer (Variable Resistor)",
        category="Passive Component",
        prompts=(
            "a rotary potentiometer variable resistor with metal shaft and three terminals",
            "a knob-turnable potentiometer electronic component",
        ),
        description="Three-terminal variable resistor used for volume, contrast, or analog input.",
        pins_or_specs="3 pins: End A, Wiper (center), End B",
    ),
    ComponentSpec(
        id="push_button",
        name="Tactile Push Button Switch",
        category="Electromechanical",
        prompts=(
            "a miniature square 4-pin tactile push button switch with round black cap",
            "a small PCB tactile momentary push button electronic switch",
        ),
        description="Momentary SPST switch used for user input and reset buttons.",
        pins_or_specs="4 pins (2 internally connected pairs)",
    ),
    ComponentSpec(
        id="breadboard",
        name="Solderless Prototyping Breadboard",
        category="Prototyping",
        prompts=(
            "a white plastic solderless breadboard with grid of pin holes and red blue power rails",
            "an electronic prototyping breadboard",
        ),
        description="Reusable solderless matrix for quickly wiring and testing circuits.",
        pins_or_specs="5-hole terminal strips + side +/- power buses",
    ),
)


# Used to reject non-electronic uploads ("only electronic components").
NON_ELECTRONIC_PROMPTS: tuple[str, ...] = (
    "a photo of a person, face, hand, or selfie without electronics",
    "an animal, dog, cat, bird, or wildlife",
    "food, fruit, vegetable, drink, or meal on a plate",
    "a car, motorcycle, bicycle, airplane, or vehicle",
    "furniture, chair, table, sofa, bed, or household room",
    "clothing, shoes, bag, watch, or fashion item",
    "nature landscape, tree, flower, sky, mountain, or water",
    "a random text document, screenshot, meme, or cartoon drawing",
)
