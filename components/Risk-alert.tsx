import { View, TouchableOpacity } from "react-native";
import { Text } from "@/components/ui/text";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle } from "@/lib/icons/Icons-cn";
import { AlertTriangle, AlertCircle, Phone } from "lucide-react-native";
import { cn } from "@/lib/utils";

interface RiskAlertProps {
  level: "low" | "medium" | "high";
}

export function RiskAlert({ level }: RiskAlertProps) {
  const getRiskConfig = () => {
    switch (level) {
      case "low":
        return {
          icon: CheckCircle,
          title: "All Good",
          message:
            "Your vitals are within normal ranges. Keep up the great work!",
          bgColor:
            "bg-green-50 border-green-200 dark:bg-emerald-900/20 dark:border-emerald-800",
          iconColor: "text-green-600 dark:text-emerald-400",
          badgeColor:
            "bg-green-100 text-green-800 dark:bg-emerald-900/40 dark:text-emerald-300 border-0",
        };
      case "medium":
        return {
          icon: AlertCircle,
          title: "Monitor Closely",
          message:
            "Some readings need attention. Consider contacting your healthcare provider.",
          bgColor:
            "bg-yellow-50 border-yellow-200 dark:bg-amber-900/20 dark:border-amber-800",
          iconColor: "text-yellow-600 dark:text-amber-400",
          badgeColor:
            "bg-yellow-100 text-yellow-800 dark:bg-amber-900/40 dark:text-amber-300 border-0",
        };
      case "high":
        return {
          icon: AlertTriangle,
          title: "Immediate Attention",
          message:
            "Critical readings detected. Contact your healthcare provider immediately.",
          bgColor:
            "bg-red-50 border-red-200 dark:bg-rose-900/20 dark:border-rose-800",
          iconColor: "text-red-600 dark:text-rose-400",
          badgeColor:
            "bg-red-100 text-red-800 dark:bg-rose-900/40 dark:text-rose-300 border-0",
        };
    }
  };

  const config = getRiskConfig();
  const Icon = config.icon;

  return (
    <Card
      className={cn("border-2 transition-all duration-300", config.bgColor)}
    >
      <CardContent className="p-4">
        <View className="flex-row items-start gap-3">
          <Icon className={cn("w-6 h-6 mt-0.5", config.iconColor)} />
          <View className="flex-1 gap-2">
            <View className="flex-row items-center justify-between">
              <Text className="font-semibold text-gray-900 dark:text-slate-100">
                {config.title}
              </Text>
              <Badge className={config.badgeColor}>
                <Text className={config.badgeColor}>
                  {level.charAt(0).toUpperCase() + level.slice(1)} Risk
                </Text>
              </Badge>
            </View>
            <Text className="text-sm text-gray-700 dark:text-slate-300">
              {config.message}
            </Text>

            {level === "high" && (
              <View className="flex-row gap-2 pt-2">
                <TouchableOpacity className="flex-row items-center px-3 py-2 rounded-md bg-red-600 active:bg-red-700 dark:bg-rose-700">
                  <Phone className="w-6 h-6 mr-2 text-white" />
                  <Text className="text-sm font-medium text-white">
                    Call Doctor
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity className="flex-row items-center px-3 py-2 rounded-md border border-red-300 dark:border-rose-600 active:bg-red-50 dark:active:bg-rose-900/20">
                  <Text className="text-sm font-medium text-red-700 dark:text-rose-300">
                    Emergency
                  </Text>
                </TouchableOpacity>
              </View>
            )}

            {level === "medium" && (
              <TouchableOpacity className="flex-row items-center justify-center px-3 py-2 mt-2 rounded-md border border-yellow-300 dark:border-amber-600 active:bg-yellow-50 dark:active:bg-amber-900/20">
                <Text className="text-sm font-medium text-yellow-700 dark:text-amber-300">
                  Schedule Appointment
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </CardContent>
    </Card>
  );
}
