import { View } from "react-native";
import { Siren } from "@/lib/icons/Icons-cn";
import { Text } from "./ui/text";
import { LinearGradient } from "expo-linear-gradient";

export default function EmergencyHeader() {
  return (
    <View className="flex-row items-center gap-8 p-4">
      <View className=" items-center gap-3 flex-1">
        <LinearGradient
          colors={["#ef4444", "#ec4899"]}
          start={{ x: 0, y: 0.5 }}
          end={{ x: 1, y: 0.5 }}
          style={{
            width: 32,
            height: 32,
            borderRadius: 16,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Siren className="w-4 h-4 text-white" />
        </LinearGradient>
      </View>
      <View>
        <Text className="font-semibold">Emergency Center</Text>
        <Text className="text-xs">Quick access to help when you need it</Text>
      </View>
    </View>
  );
}
