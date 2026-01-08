#include <WiFi.h>
#include <PubSubClient.h>

#define TRIG_PIN 5
#define ECHO_PIN 18

const char* ssid = "Wokwi-GUEST";
const char* password = "";

const char* mqttServer = "broker.hivemq.com";
const int mqttPort = 1883;
const char* topic = "segtech/dustbin/trigger";

WiFiClient espClient;
PubSubClient client(espClient);

long duration;
int distance;

void setup() {
  Serial.begin(115200);

  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);

  WiFi.begin(ssid, password);
  Serial.print("Connecting WiFi");

  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }
  Serial.println("\nWiFi connected");

  client.setServer(mqttServer, mqttPort);

  while (!client.connected()) {
    Serial.print("Connecting MQTT...");
    if (client.connect("ESP32_WOKWI")) {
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
  client.loop();

  // measure distance
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);

  duration = pulseIn(ECHO_PIN, HIGH, 25000);
  distance = duration * 0.034 / 2;

  if (distance > 0 && distance < 15 && !sent) {
    sent = true;
    client.publish("segtech/dustbin/trigger", "OBJECT_DETECTED");
    Serial.println("MQTT SENT");
  }

  // RESET when object goes away
  if (distance > 40) {
    sent = false;
  }

  delay(500);
}
