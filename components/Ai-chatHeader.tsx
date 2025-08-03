import { View } from "react-native";
import { Bot, Sparkles } from "@/lib/icons/Icons-cn";
import { Text } from "./ui/text";

export default function AiChatHeader() {
  return (
    <View className="flex-row items-center gap-2 flex-1 pb-4">
      <View className="relative">
        <View className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
          <Bot className="w-5 h-5 text-black dark:text-purple-500 " />
        </View>
      </View>
      <View>
        <View className="flex-row items-center gap-2">
          <Text className="font-semibold">AI Health Assistant</Text>
          <Sparkles className="w-5 h-5 text-purple-500" />
        </View>
        <View className="flex-row items-center gap-2">
          <View className="w-2 h-2 bg-green-500 dark:bg-green-400 rounded-full animate-pulse" />
          <Text className="text-xs text-gray-500">
            Analyzing your health data
          </Text>
        </View>
      </View>
    </View>
  );
}
