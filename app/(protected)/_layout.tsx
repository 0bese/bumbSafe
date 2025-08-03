import AiChatHeader from "@/components/Ai-chatHeader";
import { Badge } from "@/components/ui/badge";
import { Text } from "@/components/ui/text";
import { Stack } from "expo-router";

export default function ProtectedLayout() {
  return (
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      {/* <Stack.Screen
        name="aimesssging"
        options={{
          title: "",
          headerLeft: () => <AiChatHeader />,
          headerRight: () => {
            return (
              <Badge className="bg-purple-100 my-auto">
                <Text className="text-purple-700 text-xs">AI Powered</Text>
              </Badge>
            );
          },
        }}
      /> */}
    </Stack>
  );
}
