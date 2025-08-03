import React, { useState, useRef, useEffect } from "react";
import { ScrollView, View, Pressable, Text as RNText } from "react-native"; // Import React Native components
// Assuming these are available and correctly configured for a React Native environment
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Text } from "@/components/ui/text"; // Assuming this is a custom Text component that wraps RNText

// Assuming these icons are React components that render SVG or similar, compatible with RN
import {
  Phone,
  MapPin,
  AlertTriangle,
  Heart,
  Siren,
  User,
  Hospital,
} from "@/lib/icons/Icons-cn";

export default function EmergencyPage() {
  const [emergencyActive, setEmergencyActive] = useState(false);
  const [countdown, setCountdown] = useState(3); // Initial countdown for press-and-hold
  const holdTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const countdownIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const isHoldingRef = useRef(false); // To track if the button is actively being held

  const emergencyContacts = [
    {
      name: "Dr. Sarah Johnson",
      role: "Primary OBGYN",
      phone: "+1 (555) 123-4567",
      available: true,
    },
    {
      name: "Emergency Services",
      role: "911",
      phone: "911",
      available: true,
      isEmergency: true,
    },
    {
      name: "St. Mary's Hospital",
      role: "Labor & Delivery",
      phone: "+1 (555) 987-6543",
      available: true,
    },
    {
      name: "Partner - John",
      role: "Emergency Contact",
      phone: "+1 (555) 456-7890",
      available: true,
    },
  ];

  const currentVitals = {
    fetalHeartRate: 142,
    maternalHeartRate: 78,
    bloodPressure: "118/76",
    lastMovement: "12 min ago",
    riskLevel: "low",
  };

  /**
   * Handles the start of a press (touch start) on the emergency button.
   * Initiates a countdown and sets a timeout for the emergency call.
   */
  const handlePressStart = () => {
    // Prevent multiple starts if already holding
    if (isHoldingRef.current) return;

    isHoldingRef.current = true;
    setCountdown(3); // Reset countdown on press start

    // Start countdown interval
    countdownIntervalRef.current = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(countdownIntervalRef.current!);
          return 0;
        }
        return prev - 1;
      });
    }, 1000) as any;

    // Set timeout for the actual emergency call after 3 seconds
    holdTimeoutRef.current = setTimeout(() => {
      setEmergencyActive(true);
      // In a real app, this would trigger actual emergency protocols
      console.log("Emergency call triggered!");
      // Clear interval and timeout immediately after triggering
      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
      }
      if (holdTimeoutRef.current) {
        clearTimeout(holdTimeoutRef.current);
      }
      isHoldingRef.current = false; // Reset holding state
      setCountdown(3); // Reset countdown display

      // Simulate emergency alert display duration
      setTimeout(() => {
        setEmergencyActive(false);
      }, 5000);
    }, 3000) as any; // 3 seconds hold
  };

  /**
   * Handles the end of a press (touch end or touch cancel)
   * on the emergency button. Clears any pending timeouts or intervals.
   */
  const handlePressEnd = () => {
    if (holdTimeoutRef.current) {
      clearTimeout(holdTimeoutRef.current);
      holdTimeoutRef.current = null;
    }
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }
    isHoldingRef.current = false;
    setCountdown(3); // Reset countdown display if not triggered
  };

  // Cleanup function to clear timeouts/intervals if component unmounts
  useEffect(() => {
    return () => {
      if (holdTimeoutRef.current) {
        clearTimeout(holdTimeoutRef.current);
      }
      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
      }
    };
  }, []);

  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      className="flex-1 bg-gradient-to-br from-red-50 via-pink-50 to-purple-50"
      contentContainerStyle={{ paddingBottom: 80 }}
    >
      <View className="p-6 gap-6">
        {/* Emergency Alert */}
        {emergencyActive && (
          <Card className="border-2 border-red-500 bg-red-50 animate-pulse">
            <CardContent className="p-6">
              <View className="flex-row items-center gap-4">
                <AlertTriangle className="w-8 h-8 text-red-600 flex-shrink-0" />
                <View className="flex-1">
                  <Text className="text-lg font-bold text-red-900 mb-2">
                    Emergency Alert Sent
                  </Text>
                  <Text className="text-base text-red-700 leading-5">
                    Your emergency contacts have been notified with your
                    location and vitals.
                  </Text>
                </View>
              </View>
            </CardContent>
          </Card>
        )}

        {/* Quick Emergency Button */}
        <Card className="border-red-200 bg-gradient-to-r from-red-50 to-pink-50">
          <CardContent className="p-8 items-center">
            <Pressable
              onPressIn={handlePressStart}
              onPressOut={handlePressEnd}
              className={`w-56 h-56 rounded-full bg-red-500 shadow-xl justify-center items-center mb-6
                ${emergencyActive ? "opacity-50" : ""}`}
              disabled={emergencyActive}
            >
              {emergencyActive ? (
                <View className="items-center">
                  <Siren className="w-12 h-12 mb-3 text-white animate-ping" />
                  <Text className="text-xl font-semibold text-white">
                    Calling...
                  </Text>
                </View>
              ) : (
                <View className="items-center">
                  <Phone className="w-12 h-12 mb-3 text-white" />
                  <Text className="text-2xl font-bold text-white text-center leading-7">
                    {isHoldingRef.current
                      ? `Release to cancel\n(${countdown})`
                      : "Emergency"}
                  </Text>
                </View>
              )}
            </Pressable>
            <Text className="text-base text-gray-600 text-center leading-5 max-w-xs">
              Press and hold for 3 seconds to call emergency services
            </Text>
          </CardContent>
        </Card>

        {/* Current Status */}
        <Card className="border-purple-100 bg-white/60 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center gap-3">
                <Heart className="w-6 h-6 text-pink-500" />
                <Text className="text-lg font-semibold text-gray-800">
                  Current Health Status
                </Text>
              </View>
              <Badge className="bg-green-100 px-3 py-1">
                <Text className="text-sm font-medium text-green-700">
                  {currentVitals.riskLevel.charAt(0).toUpperCase() +
                    currentVitals.riskLevel.slice(1)}{" "}
                  Risk
                </Text>
              </Badge>
            </View>
          </CardHeader>
          <CardContent className="pt-0">
            <View className="gap-4">
              <View className="flex-row gap-4">
                <View className="flex-1 bg-pink-50/50 rounded-lg p-4">
                  <Text className="text-base text-gray-600 mb-1">
                    Baby Heart Rate
                  </Text>
                  <View className="flex-row items-baseline gap-2">
                    <Text className="text-2xl font-bold text-gray-800">
                      {currentVitals.fetalHeartRate}
                    </Text>
                    <Text className="text-base text-gray-500">bpm</Text>
                  </View>
                </View>
                <View className="flex-1 bg-blue-50/50 rounded-lg p-4">
                  <Text className="text-base text-gray-600 mb-1">
                    Your Heart Rate
                  </Text>
                  <View className="flex-row items-baseline gap-2">
                    <Text className="text-2xl font-bold text-gray-800">
                      {currentVitals.maternalHeartRate}
                    </Text>
                    <Text className="text-base text-gray-500">bpm</Text>
                  </View>
                </View>
              </View>

              <View className="flex-row gap-4">
                <View className="flex-1 bg-purple-50/50 rounded-lg p-4">
                  <Text className="text-base text-gray-600 mb-1">
                    Blood Pressure
                  </Text>
                  <View className="flex-row items-baseline gap-2">
                    <Text className="text-xl font-bold text-gray-800">
                      {currentVitals.bloodPressure}
                    </Text>
                    <Text className="text-base text-gray-500">mmHg</Text>
                  </View>
                </View>
                <View className="flex-1 bg-green-50/50 rounded-lg p-4">
                  <Text className="text-base text-gray-600 mb-1">
                    Last Movement
                  </Text>
                  <Text className="text-xl font-bold text-gray-800">
                    {currentVitals.lastMovement}
                  </Text>
                </View>
              </View>
            </View>
          </CardContent>
        </Card>

        {/* Location */}
        <Card className="border-purple-100 bg-white/60 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center gap-3">
                <MapPin className="w-6 h-6 text-blue-500" />
                <Text className="text-lg font-semibold text-gray-800">
                  Current Location
                </Text>
              </View>
              <Badge variant="secondary" className="bg-green-100 px-3 py-1">
                <Text className="text-sm font-medium text-green-700">
                  GPS Active
                </Text>
              </Badge>
            </View>
          </CardHeader>
          <CardContent className="pt-0">
            <View className="bg-blue-50/50 rounded-lg p-4">
              <Text className="text-base font-semibold text-gray-900 mb-2">
                123 Main St, Anytown, ST 12345
              </Text>
              <Text className="text-sm text-gray-600 leading-5">
                Location automatically shared with all emergency contacts for
                faster response times
              </Text>
            </View>
          </CardContent>
        </Card>

        {/* Emergency Contacts */}
        <Card className="border-purple-100 bg-white/60 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-gray-800">
              Emergency Contacts
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <View className="gap-4">
              {emergencyContacts.map((contact, index) => (
                <View
                  key={index}
                  className="flex-row items-center gap-4 p-4 bg-white/80 rounded-xl border border-purple-100"
                >
                  <View className="w-12 h-12 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full items-center justify-center flex-shrink-0">
                    {contact.isEmergency ? (
                      <Siren className="w-6 h-6 text-red-600" />
                    ) : contact.role.includes("Hospital") ? (
                      <Hospital className="w-6 h-6 text-blue-600" />
                    ) : (
                      <User className="w-6 h-6 text-gray-600" />
                    )}
                  </View>
                  <View className="flex-1">
                    <Text className="text-base font-semibold text-gray-900 mb-1">
                      {contact.name}
                    </Text>
                    <Text className="text-sm text-gray-600 mb-1">
                      {contact.role}
                    </Text>
                    <Text className="text-sm text-gray-500">
                      {contact.phone}
                    </Text>
                  </View>
                  <View className="flex-row items-center gap-3 flex-shrink-0">
                    {contact.available && (
                      <View className="w-3 h-3 bg-green-500 rounded-full" />
                    )}
                    <Button
                      size="sm"
                      variant={contact.isEmergency ? "default" : "outline"}
                      className={`w-12 h-12 rounded-full ${
                        contact.isEmergency ? "bg-red-500" : ""
                      }`}
                    >
                      <Phone
                        className={`w-5 h-5 ${
                          contact.isEmergency ? "text-white" : "text-gray-600"
                        }`}
                      />
                    </Button>
                  </View>
                </View>
              ))}
            </View>
          </CardContent>
        </Card>

        {/* Emergency Instructions */}
        <Card className="border-purple-100 bg-white/60 backdrop-blur-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold text-gray-800">
              When to Call Emergency
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <View className="gap-4">
              {[
                "Severe abdominal pain or cramping",
                "Heavy bleeding or fluid leakage",
                "No fetal movement for 2+ hours",
                "Severe headache with vision changes",
                "Difficulty breathing or chest pain",
              ].map((instruction, index) => (
                <View key={index} className="flex-row items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                  <Text className="text-base text-gray-700 leading-6 flex-1">
                    {instruction}
                  </Text>
                </View>
              ))}
            </View>
          </CardContent>
        </Card>
      </View>
    </ScrollView>
  );
}
