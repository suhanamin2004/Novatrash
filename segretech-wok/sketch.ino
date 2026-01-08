#include <WiFi.h>
#include <PubSubClient.h>
#include <ESP32Servo.h>

#define TRIG_PINA 12
#define TRIG_PINB 26
#define ECHO_PINA 14
#define ECHO_PINB 27

const char* ssid = "Wokwi-GUEST";
const char* password = "";

const char* mqtt_server = "broker.hivemq.com";
const int mqtt_port = 1883;

WiFiClient espClient;
PubSubClient client(espClient);

Servo servo1;
Servo servo2;

int s1Pin = 13;
int s2Pin = 25;

float lastPercentageA = -1;
float lastPercentageB = -1;


float distanceA, distanceB;
float percentage1, percentage2;

// Tank height in cm
const  float TANK_HEIGHTA = 400.0;
const  float TANK_HEIGHTB = 400.0;

float getDistanceA() {
  digitalWrite(TRIG_PINA, LOW);
  delayMicroseconds(5);
  digitalWrite(TRIG_PINA, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PINA, LOW);

  long duration = pulseIn(ECHO_PINA, HIGH, 30000);
  if (duration == 0) return -1;

  return duration * 0.0343 / 2.0;
}

float getDistanceB() {
  digitalWrite(TRIG_PINB, LOW);
  delayMicroseconds(5);
  digitalWrite(TRIG_PINB, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PINB, LOW);

  long duration = pulseIn(ECHO_PINB, HIGH, 30000);
  if (duration == 0) return -1;

  return duration * 0.0343 / 2.0;
}


void callback(char* topic, byte* payload, unsigned int length) {
  String msg = "";
  for (int i = 0; i < length; i++) msg += (char)payload[i];

  Serial.print("Topic: ");
  Serial.print(topic);
  Serial.print(" | Message: ");
  Serial.println(msg);

  // Servo 1 control
  if (String(topic) == "suhan/servo1") {
    if (msg == "OPEN") {
      servo1.write(90);
      Serial.println("Servo 1 → OPEN");
      delay(3000);
      servo1.write(0);
    } 
  }

  // Servo 2 control
  if (String(topic) == "suhan/servo2") {
    if (msg == "OPEN") {
      servo2.write(90);
      Serial.println("Servo 2 → OPEN");
       delay(3000);
      servo2.write(0);
    } 
  }
}

void publishBinStatus(float percentage, String binName) {
  String topic = "bins/" + binName;
  String payload = "{\"binId\":\"" + binName + "\",\"percentage\":" + String(percentage) + "}";

  client.publish(topic.c_str(), payload.c_str());

  Serial.print("PUBLISHED → ");
  Serial.println(payload);
}


void reconnect() {
  while (!client.connected()) {
    Serial.print("Attempting MQTT connection...");
    String clientId = "esp32-servo-";
    clientId += String(random(0xffff), HEX);

    if (client.connect(clientId.c_str())) {
      Serial.println("Connected!");

      client.subscribe("suhan/servo1");
      client.subscribe("suhan/servo2");

    } else {
      Serial.print("failed, rc=");
      Serial.print(client.state());
      Serial.println(" try again...");
      delay(2000);
    }
  }
}

void setup() {
  Serial.begin(115200);
   pinMode(TRIG_PINA, OUTPUT);
  pinMode(TRIG_PINB, OUTPUT);
  pinMode(ECHO_PINA, INPUT);
  pinMode(ECHO_PINB, INPUT);

  servo1.attach(s1Pin);
  servo2.attach(s2Pin);

  servo1.write(0);
  servo2.write(0);

  WiFi.begin(ssid, password);
  Serial.print("Connecting to WiFi");

  while (WiFi.status() != WL_CONNECTED) {
    delay(300);
    Serial.print(".");
  }

  Serial.println("\nWiFi Connected!");
  Serial.print("IP: ");
  Serial.println(WiFi.localIP());

  client.setServer(mqtt_server, mqtt_port);
  client.setCallback(callback);
}

void loop() {
  if (!client.connected()) reconnect();
  client.loop();

  distanceA = getDistanceA();
  delay(60);
  distanceB = getDistanceB();

  float waterLevel1 = TANK_HEIGHTA - distanceA;
  float waterLevel2 = TANK_HEIGHTB - distanceB;

  if (waterLevel1 < 0) waterLevel1 = 0;
  if (waterLevel1 > TANK_HEIGHTA) waterLevel1 = TANK_HEIGHTA;

  if (waterLevel2 < 0) waterLevel2 = 0;
  if (waterLevel2 > TANK_HEIGHTB) waterLevel2 = TANK_HEIGHTB;

  percentage1 = (waterLevel1 / TANK_HEIGHTA) * 100;
  percentage2 = (waterLevel2 / TANK_HEIGHTB) * 100;

  // MQTT Publishing when value changes
  if (abs(percentage1 - lastPercentageA) > 2) {
    publishBinStatus(percentage1, "Bin-A");
    lastPercentageA = percentage1;
  }

  if (abs(percentage2 - lastPercentageB) > 2) {
    publishBinStatus(percentage2, "Bin-B");
    lastPercentageB = percentage2;
  }

  // Optional Logs
  Serial.println("=== SENSOR A ===");
  Serial.print("Percentage A: ");
  Serial.println(percentage1);

  Serial.println("=== SENSOR B ===");
  Serial.print("Percentage B: ");
  Serial.println(percentage2);

  delay(15000);
}

  