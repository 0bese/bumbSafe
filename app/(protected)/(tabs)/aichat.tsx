import { useState, useRef, useEffect } from "react";
import { LinearGradient } from "expo-linear-gradient";
import {
  View,
  TouchableOpacity,
  TextInput,
  Animated,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
} from "react-native";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Text } from "@/components/ui/text";
import {
  Send,
  Mic,
  Bot,
  Plus,
  Heart,
  AlertCircle,
  CheckCircle,
  Activity,
  Baby,
  Clock,
  X,
  MessageSquare,
  Phone,
  ArrowUp,
  Play,
} from "@/lib/icons/Icons-cn";
import { cn } from "@/lib/utils";
import InputField from "@/components/InputField";

// Interfaces (Message, HealthContext) remain the same
interface Message {
  id: string;
  type: "user" | "ai";
  content: string;
  timestamp: Date;
  context?: {
    heartRate?: number;
    riskLevel?: string;
    suggestions?: string[];
    vitals?: {
      fetalHR: number;
      maternalHR: number;
      bloodPressure: string;
      movements: number;
    };
    aiConfidence?: number;
    actionRequired?: boolean;
  };
}

interface HealthContext {
  fetalHeartRate: number;
  maternalHeartRate: number;
  bloodPressure: string;
  lastMovement: number;
  riskLevel: "low" | "medium" | "high";
  currentWeek: number;
  symptoms: string[];
  recentTrends: {
    heartRateStable: boolean;
    movementNormal: boolean;
    pressureNormal: boolean;
  };
}

export default function AiChatPage() {
  const [inputValue, setInputValue] = useState("");
  const [isRecording, setIsRecording] = useState(false);
  const [hasRecordedAudio, setHasRecordedAudio] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);

  const pulseAnim = useRef(new Animated.Value(1)).current;
  const recordingTimer = useRef<NodeJS.Timeout | null>(null);

  // Helper to format time as MM:SS
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
      .toString()
      .padStart(2, "0");
    const secs = (seconds % 60).toString().padStart(2, "0");
    return `${mins}:${secs}`;
  };

  // Effect for handling the recording timer and animation
  useEffect(() => {
    // Define a looping animation
    const loopingPulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.15,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
      ])
    );

    if (isRecording) {
      // Start timer
      recordingTimer.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000) as any;
      // Start animation
      loopingPulse.start();
    } else {
      // Stop timer and animation
      if (recordingTimer.current) {
        clearInterval(recordingTimer.current);
      }
      loopingPulse.stop();
      pulseAnim.setValue(1); // Reset animation value
    }

    // Cleanup on unmount
    return () => {
      if (recordingTimer.current) {
        clearInterval(recordingTimer.current);
      }
    };
  }, [isRecording, pulseAnim]);

  // A dummy audio visualizer for display
  const AudioVisualizer = () => (
    <View className="flex-row items-center gap-px h-6">
      {[...Array(50)].map((_, i) => (
        <View
          key={i}
          className="w-0.5 bg-blue-500 rounded-full"
          style={{ height: Math.floor(Math.random() * 20) + 4 }}
        />
      ))}
    </View>
  );

  const handleStartRecording = () => {
    setIsRecording(true);
    setHasRecordedAudio(false);
    setRecordingTime(0);
    console.log("Recording started");
  };

  const handleStopRecording = () => {
    if (!isRecording) return;
    setIsRecording(false);
    // Only set hasRecordedAudio if the recording is longer than a second
    if (recordingTime > 0) {
      setHasRecordedAudio(true);
      console.log("Recording ended, audio saved.");
    } else {
      console.log("Recording too short, discarded.");
    }
  };

  const handleCancelRecording = () => {
    setIsRecording(false);
    setHasRecordedAudio(false);
    setRecordingTime(0);
    console.log("Recording cancelled.");
  };

  const handleDeleteRecording = () => {
    setHasRecordedAudio(false);
    setRecordingTime(0);
    console.log("Recorded audio deleted.");
  };

  const handleSend = () => {
    if (hasRecordedAudio) {
      console.log(`Sending audio message of ${recordingTime}s`);
      // Reset audio state after sending
      setHasRecordedAudio(false);
      setRecordingTime(0);
    } else if (inputValue.trim()) {
      console.log("Sending text message:", inputValue);
      setInputValue("");
    }
  };

  const showSendButton = hasRecordedAudio || inputValue.trim().length > 0;

  // State and refs are unchanged
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      type: "ai",
      content:
        "Hello! I'm your AI pregnancy assistant powered by advanced health monitoring. I can see your current vitals and provide personalized guidance. How can I help you today?",
      timestamp: new Date(),
      context: {
        heartRate: 142,
        riskLevel: "low",
        vitals: {
          fetalHR: 142,
          maternalHR: 78,
          bloodPressure: "118/76",
          movements: 8,
        },
        aiConfidence: 95,
      },
    },
  ]);

  const [isTyping, setIsTyping] = useState(false);
  const [healthContext] = useState<HealthContext>({
    fetalHeartRate: 142,
    maternalHeartRate: 78,
    bloodPressure: "118/76",
    lastMovement: 12,
    riskLevel: "low",
    currentWeek: 28,
    symptoms: ["mild fatigue"],
    recentTrends: {
      heartRateStable: true,
      movementNormal: true,
      pressureNormal: true,
    },
  });

  const flatListRef = useRef<FlatList>(null);

  // Effects and other functions (generateAIResponse, etc.) are unchanged
  useEffect(() => {
    const pulse = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    );
    pulse.start();
    return () => pulse.stop();
  }, [pulseAnim]);

  useEffect(() => {
    if (flatListRef.current) {
      flatListRef.current.scrollToEnd({ animated: true });
    }
  }, [messages]);

  const generateAIResponse = (
    input: string
  ): { content: string; context: any } => {
    const lowerInput = input.toLowerCase();
    const isUrgent =
      lowerInput.includes("pain") || lowerInput.includes("bleeding");
    const isMovementConcern =
      lowerInput.includes("kick") || lowerInput.includes("movement");
    const isVitalsConcern =
      lowerInput.includes("heart") || lowerInput.includes("pressure");
    const isMoodConcern =
      lowerInput.includes("tired") || lowerInput.includes("anxious");

    let response = "";
    let suggestions: string[] = [];
    let actionRequired = false;
    let aiConfidence = 90;

    if (isUrgent) {
      response =
        "Based on your symptoms, it's important to be cautious. Your vitals appear stable, but severe pain or bleeding requires immediate medical attention. Please contact your doctor.";
      suggestions = ["Call your doctor now", "Go to emergency room if severe"];
      actionRequired = true;
      aiConfidence = 98;
    } else if (isMovementConcern) {
      response = `At ${healthContext.currentWeek} weeks, consistent movement is key. Your baby's heart rate is a healthy ${healthContext.fetalHeartRate} bpm. You should feel about 10 movements in 2 hours. Your baby might just be resting.`;
      suggestions = [
        "Try drinking cold water",
        "Lie on your left side",
        "Count kicks for an hour",
      ];
      aiConfidence = 92;
    } else if (isVitalsConcern) {
      response = `Your vitals look great! Baby's heart rate is ${healthContext.fetalHeartRate} bpm, and your blood pressure is ${healthContext.bloodPressure}, both in the normal range for this stage of pregnancy.`;
      suggestions = [
        "Continue regular monitoring",
        "Stay hydrated",
        "Maintain a balanced diet",
      ];
      aiConfidence = 96;
    } else if (isMoodConcern) {
      response = `It's completely normal to feel this way. Pregnancy is a big journey emotionally and physically. Your health markers are stable, which is great news. Let's focus on some relaxation techniques.`;
      suggestions = [
        "Practice deep breathing",
        "Try a short, gentle walk",
        "Talk to someone you trust",
      ];
      aiConfidence = 88;
    } else {
      response = `Thank you for reaching out! Based on your current health data, everything looks stable. Is there anything specific about your pregnancy or symptoms you'd like to discuss?`;
      suggestions = [
        "Ask about nutrition",
        "Discuss safe exercises",
        "Plan for delivery",
      ];
    }

    return {
      content: response,
      context: {
        riskLevel: healthContext.riskLevel,
        suggestions,
        vitals: {
          fetalHR: healthContext.fetalHeartRate,
          maternalHR: healthContext.maternalHeartRate,
          bloodPressure: healthContext.bloodPressure,
          movements: 8,
        },
        aiConfidence,
        actionRequired,
      },
    };
  };

  // --- MODIFIED FUNCTION ---
  // Now accepts an optional 'message' parameter.
  const handleSendMessage = async (message: string) => {
    // Trim and check message or audio
    const trimmedMessage = message.trim();

    if (!trimmedMessage && !hasRecordedAudio) return;

    // Clear input
    setInputValue("");

    // If there's a recorded audio, handle it first
    if (hasRecordedAudio) {
      console.log("Audio recorded. You could upload or process it here.");
      setHasRecordedAudio(false);
      setRecordingTime(0);

      const audioMessage: Message = {
        id: Date.now().toString(),
        type: "user",
        content: "[Voice Note]",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, audioMessage]);
      setIsTyping(true);

      // Fake AI response
      setTimeout(() => {
        const aiResponseData = generateAIResponse("[Voice Note]");
        const aiResponse: Message = {
          id: (Date.now() + 1).toString(),
          type: "ai",
          content: aiResponseData.content,
          timestamp: new Date(),
          context: aiResponseData.context,
        };
        setMessages((prev) => [...prev, aiResponse]);
        setIsTyping(false);
      }, 1500 + Math.random() * 1000);

      return;
    }

    // Normal text message
    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: trimmedMessage,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setIsTyping(true);

    setTimeout(() => {
      const aiResponseData = generateAIResponse(trimmedMessage);
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: "ai",
        content: aiResponseData.content,
        timestamp: new Date(),
        context: aiResponseData.context,
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500 + Math.random() * 1000);
  };

  const quickQuestions = [
    { text: "Is my baby moving enough?", icon: Baby },
    { text: "Are my vitals normal?", icon: Heart },
    { text: "What should I eat today?", icon: Activity },
    { text: "When should I call my doctor?", icon: Phone },
  ];

  // The renderMessageItem function is unchanged
  const renderMessageItem = ({ item: message }: { item: Message }) => (
    <View
      className={cn(
        "flex-row gap-3 my-2",
        message.type === "user" ? "justify-end" : "justify-start"
      )}
    >
      <View
        className={cn(
          "max-w-[80%] rounded-2xl p-4 shadow-sm",
          message.type === "user"
            ? "bg-purple-500 rounded-br-none"
            : "bg-white/80 backdrop-blur-sm border border-purple-100 rounded-bl-none"
        )}
      >
        <Text
          className={cn(
            "text-base leading-relaxed",
            message.type === "user" ? "text-white" : "text-gray-900"
          )}
        >
          {message.content}
        </Text>
        {message.context && message.type === "ai" && (
          <View className="mt-3 pt-3 border-t border-purple-200 gap-3">
            {message.context.suggestions && (
              <View className="gap-2">
                <View className="flex-row items-center gap-1">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <Text className="text-sm font-medium text-gray-700">
                    Recommendations:
                  </Text>
                </View>
                {message.context.suggestions.map((suggestion, index) => (
                  <View key={index} className="flex-row items-start gap-2">
                    <View className="w-1.5 h-1.5 bg-purple-400 rounded-full mt-2" />
                    <Text className="text-sm text-gray-600 flex-1">
                      {suggestion}
                    </Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        )}
        <View className="mt-2 flex-row items-center justify-end gap-1">
          <Clock className="w-3 h-3 text-gray-400" />
          <Text
            className={cn(
              "text-xs",
              message.type === "user" ? "text-purple-100" : "text-gray-500"
            )}
          >
            {message.timestamp.toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <View className="flex-1 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessageItem}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16, paddingVertical: 12 }}
        ListHeaderComponent={
          <>
            {/* Health Status Card is unchanged */}
            <Card className="border-purple-100 bg-white/60 backdrop-blur-sm mb-4">
              <CardContent className="p-5">
                <View className="flex-row items-center justify-between mb-4">
                  <View className="flex-row items-center gap-2">
                    <Activity className="w-6 h-6 text-purple-500" />
                    <Text className="text-lg font-semibold text-gray-700">
                      Live Health Data
                    </Text>
                  </View>
                  <Badge className="bg-green-100 px-3 py-1">
                    <Text className="text-green-700 text-base font-medium">
                      All Normal
                    </Text>
                  </Badge>
                </View>
                <View className="gap-4">
                  <View className="flex-row gap-4">
                    <View className="flex-1 bg-purple-50/50 rounded-lg p-3">
                      <Text className="text-base text-gray-600 mb-1">
                        Baby's Heart Rate
                      </Text>
                      <View className="flex-row items-baseline gap-2">
                        <Text className="text-2xl font-bold text-gray-800">
                          {healthContext.fetalHeartRate}
                        </Text>
                        <Text className="text-base text-gray-500">bpm</Text>
                      </View>
                    </View>
                    <View className="flex-1 bg-blue-50/50 rounded-lg p-3">
                      <Text className="text-base text-gray-600 mb-1">
                        Your Heart Rate
                      </Text>
                      <View className="flex-row items-baseline gap-2">
                        <Text className="text-2xl font-bold text-gray-800">
                          {healthContext.maternalHeartRate}
                        </Text>
                        <Text className="text-base text-gray-500">bpm</Text>
                      </View>
                    </View>
                  </View>
                </View>
              </CardContent>
            </Card>

            {/* --- MODIFIED SECTION --- */}
            {/* Quick Questions now call handleSendMessage directly */}
            <View className="mb-6">
              <View className="flex-row items-center gap-3 mb-4">
                <MessageSquare className="w-5 h-5 text-purple-500" />
                <Text className="text-lg font-semibold text-gray-700">
                  Quick Questions
                </Text>
              </View>
              <View className="gap-3">
                {Array.from({
                  length: Math.ceil(quickQuestions.length / 2),
                }).map((_, rowIndex) => (
                  <View key={rowIndex} className="flex-row gap-3">
                    {quickQuestions
                      .slice(rowIndex * 2, rowIndex * 2 + 2)
                      .map((question, index) => (
                        <TouchableOpacity
                          key={index}
                          // Directly call handleSendMessage with the question's text
                          onPress={() => handleSendMessage(question.text)}
                          className="flex-1 flex-row items-center gap-3 p-4 bg-white/70 border border-purple-200 rounded-xl active:bg-purple-50"
                        >
                          <question.icon className="w-5 h-5 text-purple-600" />
                          <Text className="text-base flex-1 font-medium text-gray-800">
                            {question.text}
                          </Text>
                        </TouchableOpacity>
                      ))}
                    {quickQuestions.slice(rowIndex * 2, rowIndex * 2 + 2)
                      .length === 1 && <View className="flex-1" />}
                  </View>
                ))}
              </View>
            </View>
          </>
        }
        ListFooterComponent={
          isTyping ? (
            <View className="flex-row items-center my-2">
              <View className="bg-white/80 backdrop-blur-sm border border-purple-100 rounded-2xl p-4 shadow-sm">
                <View className="flex-row items-center gap-2">
                  <Animated.View
                    style={{ transform: [{ scale: pulseAnim }] }}
                    className="w-2 h-2 bg-purple-400 rounded-full"
                  />
                  <Animated.View
                    style={{ transform: [{ scale: pulseAnim }], opacity: 0.7 }}
                    className="w-2 h-2 bg-purple-400 rounded-full"
                  />
                  <Animated.View
                    style={{ transform: [{ scale: pulseAnim }], opacity: 0.5 }}
                    className="w-2 h-2 bg-purple-400 rounded-full"
                  />
                </View>
              </View>
            </View>
          ) : null
        }
      />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        // This offset might need tweaking depending on your app's header height
        keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
      >
        <View className="p-2 bg-white border-t border-gray-200">
          <View className="flex-row items-end gap-2">
            {/* Attachment Button */}

            {hasRecordedAudio ? (
              <TouchableOpacity
                onPress={handleDeleteRecording}
                className="w-10 h-10 rounded-full bg-gray-100 items-center justify-center self-center"
              >
                <X size={16} color="#6B7280" />
              </TouchableOpacity>
            ) : (
              <TouchableOpacity className="w-10 h-10 rounded-full bg-gray-100 items-center justify-center self-center">
                <Plus size={20} color="#4B5563" />
              </TouchableOpacity>
            )}

            {/* Main Input Area */}
            <View className="flex-1 bg-gray-100 rounded-2xl border border-gray-200 min-h-[48px] justify-center">
              {isRecording ? (
                // --- RECORDING VIEW ---
                <View className="flex-row items-center justify-between px-4">
                  <View className="flex-row items-center gap-2">
                    <Animated.View
                      style={{ transform: [{ scale: pulseAnim }] }}
                    >
                      <View className="w-3 h-3 bg-red-500 rounded-full" />
                    </Animated.View>
                    <Text className="text-base font-mono text-gray-700 w-14">
                      {formatTime(recordingTime)}
                    </Text>
                  </View>
                  <TouchableOpacity onPress={handleCancelRecording}>
                    <Text className="text-base text-blue-500 font-semibold">
                      Cancel
                    </Text>
                  </TouchableOpacity>
                </View>
              ) : hasRecordedAudio ? (
                // --- RECORDED AUDIO VIEW ---
                <View className="flex-row items-center justify-between px-2 h-[48px]">
                  <View className="flex-row items-center gap-2 flex-1">
                    <TouchableOpacity className="w-8 h-8 bg-blue-500 rounded-full items-center justify-center">
                      <Play size={16} color="white" style={{ marginLeft: 2 }} />
                    </TouchableOpacity>
                    <AudioVisualizer />
                  </View>
                  <Text className="text-base font-mono text-gray-600">
                    {formatTime(recordingTime)}
                  </Text>
                </View>
              ) : (
                // --- TEXT INPUT VIEW ---
                <TextInput
                  value={inputValue}
                  onChangeText={setInputValue}
                  placeholder="Ask anything about your pregnancy..."
                  className="text-base text-gray-900 px-4 py-3"
                  placeholderTextColor="#9CA3AF"
                  onSubmitEditing={handleSend}
                  returnKeyType="send"
                  multiline
                  textAlignVertical="center"
                  style={{ maxHeight: 120 }}
                />
              )}
            </View>

            {/* Send or Record Button */}
            <View className="w-10 h-10">
              {showSendButton ? (
                <Pressable
                  onPress={() => handleSendMessage(inputValue)}
                  className="w-10 h-10 rounded-full bg-blue-500 items-center justify-center"
                >
                  <ArrowUp size={20} color="white" />
                </Pressable>
              ) : (
                <Pressable
                  onPressIn={handleStartRecording}
                  onPressOut={handleStopRecording}
                >
                  <Animated.View
                    className="w-10 h-10 rounded-full bg-gray-200 items-center justify-center"
                    style={{ transform: [{ scale: isRecording ? 1.1 : 1 }] }}
                  >
                    <Mic size={20} color="#4B5563" />
                  </Animated.View>
                </Pressable>
              )}
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}
