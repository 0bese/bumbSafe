import React, { useState, useRef, useEffect } from "react";
import {
  View,
  TextInput,
  TouchableOpacity,
  Pressable,
  Text,
  Animated,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Plus, X, Play, ArrowUp, Mic } from "@/lib/icons/Icons-cn";

interface ChatInputProps {
  onSend: (message?: string) => void;
  onQuickQuestion?: (question: string) => void;
}

const InputField = ({ onSend, onQuickQuestion }: ChatInputProps) => {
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
      onSend();
      setInputValue("");
    }
  };

  const showSendButton = hasRecordedAudio || inputValue.trim().length > 0;

  return (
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
                  <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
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
              <TouchableOpacity
                onPress={handleSend}
                className="w-10 h-10 rounded-full bg-blue-500 items-center justify-center"
              >
                <ArrowUp size={20} color="white" />
              </TouchableOpacity>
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
  );
};

export default InputField;
