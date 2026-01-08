#include <WiFi.h>
#include <PubSubClient.h>

#define TRIG_PINA 5
#define TRIG_PINB 27
#define ECHO_PINA 18
#define ECHO_PINB 32


float lastPercentageA = -1;
float lastPercentageB = -1;


float distanceA, distanceB;
float percentage1, percentage2;


const  float TANK_HEIGHTA = 400.0;
const  float TANK_HEIGHTB = 400.0;

const char* ssid = "Bajal";
const char* password = "8762113988";

const char* mqttServer = "broker.hivemq.com";
const int mqttPort = 1883;
const char* topic = "segtech/dustbin/trigger";

WiFiClient espClient;
PubSubClient client(espClient);

long duration;
int distance;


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

void publishBinStatus(float percentage, String binName) {
  String topic = "suhan/bins/" + binName;   // ✅ namespaced topic
  String payload = "{\"binId\":\"" + binName + "\",\"percentage\":" + String(percentage) + "}";

  client.publish(topic.c_str(), payload.c_str());

  Serial.print("📤 PUBLISHED → ");
  Serial.println(payload);
}

void callback(char* topic, byte* payload, unsigned int length) {
  Serial.print("📩 MQTT message on ");
  Serial.print(topic);
  Serial.print(" : ");

  for (int i = 0; i < length; i++) {
    Serial.print((char)payload[i]);
  }
  Serial.println();
}


void reconnect() {
  while (!client.connected()) {
    Serial.print("Connecting to MQTT...");
    if (client.connect("ESP32Client-Suhan")) {
      Serial.println("connected");
    } else {
      Serial.print("failed, rc=");
      Serial.print(client.state());
      Serial.println(" retrying...");
      delay(2000);
    }
  }
}
void setup() {
  Serial.begin(115200);

  pinMode(TRIG_PINA, OUTPUT);
  pinMode(TRIG_PINB, OUTPUT);
  pinMode(ECHO_PINA, INPUT);
  pinMode(ECHO_PINB, INPUT);;

  WiFi.begin(ssid, password);
  Serial.print("Connecting WiFi");

  while (WiFi.status() != WL_CONNECTED) {
    delay(300);
    Serial.print(".");
  }
  Serial.println("\nWiFi connected");

  client.setServer(mqttServer, mqttPort);
   client.setCallback(callback);

  while (!client.connected()) {
    Serial.print("Connecting MQTT...");
    String clientId = "ESP32-" + String(random(1000, 9999));


    if (client.connect(clientId.c_str())) {
      Serial.println(" connected");
    } else {
      Serial.println(" failed");
      delay(2000);
    }
  }
}

bool objectDetected = false;

bool sent = false;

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

  delay(5000);
}

