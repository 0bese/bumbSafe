import { View } from "react-native";
import { User } from "@/lib/icons/Icons-cn";
import { Text } from "./ui/text";
import { LinearGradient } from "expo-linear-gradient";

export default function ProfileHeader() {
  return (
    <View className="flex-row items-center gap-3 flex-1">
      <View className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full items-center justify-center">
        <User className="w-4 h-4 text-white" />
      </View>
      <View>
        <Text className="font-semibold text-gray-900 dark:text-gray-100">
          Profile
        </Text>
        <Text className="text-xs text-gray-500 dark:text-gray-400">
          Manage your information
        </Text>
      </View>
    </View>
  );
}
