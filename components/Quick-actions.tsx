import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Timer,
  Baby,
  Calendar,
  MessageCircle,
  Camera,
  Pill,
  Activity,
  Heart,
} from "@/lib/icons/Icons-cn";

import { Text } from "./ui/text";
import { TouchableOpacity, View } from "react-native";

export function QuickActions() {
  const actions = [
    {
      icon: Timer,
      label: "Contraction Timer",
      bg_color: "bg-pink-100 dark:bg-rose-900/30 ",
      txt_color: "text-pink-700 dark:text-rose-300",
      action: () => console.log("Start contraction timer"),
    },
    {
      icon: Baby,
      label: "Log Kick",
      bg_color: "bg-purple-100 dark:bg-indigo-900/30  ",
      txt_color: "text-purple-700 dark:text-indigo-300",
      action: () => console.log("Log baby kick"),
    },
    {
      icon: Calendar,
      label: "Appointment",
      bg_color: "bg-blue-100 dark:bg-sky-900/30",
      txt_color: "text-blue-700 dark:text-sky-300",
      action: () => console.log("Schedule appointment"),
    },
    {
      icon: MessageCircle,
      label: "AI Chat",
      bg_color: "bg-green-100 dark:bg-emerald-900/30",
      txt_color: "text-green-700 dark:text-emerald-300",
      action: () => console.log("Open AI chat"),
    },
    {
      icon: Camera,
      label: "Belly Photo",
      bg_color: "bg-orange-100 dark:bg-amber-900/30",
      txt_color: "text-orange-700 dark:text-amber-300",
      action: () => console.log("Take belly photo"),
    },
    {
      icon: Pill,
      label: "Medication",
      bg_color: "bg-indigo-100 dark:bg-violet-900/30",
      txt_color: "text-indigo-700 dark:text-violet-300",
      action: () => console.log("Log medication"),
    },
    {
      icon: Activity,
      label: "Symptoms",
      bg_color: "bg-yellow-100  dark:bg-yellow-900/30",
      txt_color: "text-yellow-700 dark:text-yellow-300",
      action: () => console.log("Log symptoms"),
    },
    {
      icon: Heart,
      label: "Mood Check",
      bg_color: "bg-rose-100 dark:bg-pink-900/30",
      txt_color: "text-rose-700 dark:text-pink-300",
      action: () => console.log("Log mood"),
    },
  ];

  return (
    <Card className="border-purple-100 dark:border-slate-700 bg-white/60 dark:bg-slate-800/70 backdrop-blur-sm transition-all duration-300">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold text-gray-700 dark:text-slate-300">
          Quick Actions
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <View className="flex-row flex-wrap">
          {actions.map((action, index) => (
            <View key={index} className="w-1/2 p-2">
              <TouchableOpacity
                onPress={action.action}
                className={`h-auto flex flex-col items-center gap-2 p-3 rounded-xl transition-all duration-200 ${action.bg_color}`}
              >
                <action.icon className={`w-6 h-6 ${action.txt_color}`} />
                <Text
                  className={`text-xs font-medium text-center leading-tight ${action.txt_color}`}
                >
                  {action.label}
                </Text>
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </CardContent>
    </Card>
  );
}
