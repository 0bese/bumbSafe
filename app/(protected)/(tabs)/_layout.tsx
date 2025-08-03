import { router, Tabs } from "expo-router";
import {
  House,
  MessageCircle,
  Phone,
  User,
  BookOpen,
} from "@/lib/icons/Icons-cn";
import { Text } from "@/components/ui/text";
import AiChatHeader from "@/components/Ai-chatHeader";
import { Badge } from "@/components/ui/badge";
import EmergencyHeader from "@/components/EmergencyHeader";
import ProfileHeader from "@/components/ProfileHeader";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
          tabBarIcon: ({ size, color }) => <House color={color} />,
        }}
      />
      <Tabs.Screen
        name="aichat"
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
          tabBarIcon: ({ size, color }) => <MessageCircle color={color} />,
        }}
      />

      <Tabs.Screen
        name="emergency"
        options={{
          headerTitle: () => <EmergencyHeader />,
          tabBarIcon: ({ color }) => <Phone color={color} />,
        }}
      />
      <Tabs.Screen
        name="journal"
        options={{
          headerShown: false,
          tabBarIcon: ({ color }) => <BookOpen color={color} />,
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          headerShown: false,
          tabBarIcon: ({ color }) => <User color={color} />,
        }}
      />
    </Tabs>
  );
}
