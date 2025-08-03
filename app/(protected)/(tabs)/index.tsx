import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Text } from "@/components/ui/text";
import { Heart, Baby, Activity, MessageCircle } from "@/lib/icons/Icons-cn";
import { useEffect, useState } from "react";
import { ScrollView, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { RiskAlert } from "@/components/Risk-alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { VitalsChart } from "@/components/Vitals-chart";
import { QuickActions } from "@/components/Quick-actions";

export default function HomePage() {
  const [fetalHeartRate, setFetalHeartRate] = useState(142);
  const [maternalHeartRate, setMaternalHeartRate] = useState(78);
  const [bloodPressure, setBloodPressure] = useState({
    systolic: 118,
    diastolic: 76,
  });
  const [riskLevel, setRiskLevel] = useState<"low" | "medium" | "high">("low");
  const [lastMovement, setLastMovement] = useState(12);

  // Simulate real-time data updates
  useEffect(() => {
    const interval = setInterval(() => {
      setFetalHeartRate((prev) => prev + (Math.random() - 0.5) * 4);
      setMaternalHeartRate((prev) => prev + (Math.random() - 0.5) * 2);
      setLastMovement((prev) => prev + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <SafeAreaView>
      <ScrollView className="max-h-screen" showsVerticalScrollIndicator={false}>
        <View className="gap-4 p-4 space-y-6">
          <RiskAlert level={riskLevel} />

          <View className="flex-row gap-5">
            <Card className="flex-1 p-0 border-purple-100 dark:border-slate-700 bg-white/60 dark:bg-slate-800/70 backdrop-blur-sm">
              <CardContent className="p-4">
                <View className="flex-row items-center gap-2 mb-2">
                  <Heart className="w-6 h-6 text-pink-500 dark:text-pink-400" />
                  <Text className="text-base font-semibold text-gray-700 dark:text-slate-300">
                    Baby's Heart
                  </Text>
                </View>
                <Text className="text-3xl font-extrabold text-gray-900 dark:text-slate-100">
                  {Math.round(fetalHeartRate)}
                </Text>
                <Text className="text-md text-gray-500 dark:text-slate-400 mt-1">
                  bpm • Normal
                </Text>
              </CardContent>
            </Card>

            <Card className="flex-1 border-purple-100 dark:border-slate-700 bg-white/60 dark:bg-slate-800/70 backdrop-blur-sm">
              <CardContent className="p-4">
                <View className="flex-row items-center gap-2 mb-2">
                  <Activity className="w-6 h-6 text-blue-500 dark:text-blue-400" />
                  <Text className="text-base font-semibold text-gray-700 dark:text-slate-300">
                    Your Heart
                  </Text>
                </View>
                <Text className="text-3xl font-extrabold text-gray-900 dark:text-slate-100">
                  {Math.round(maternalHeartRate)}
                </Text>
                <Text className="text-md text-gray-500 dark:text-slate-400 mt-1">
                  bpm • Good
                </Text>
              </CardContent>
            </Card>
          </View>

          {/* Blood Pressure */}
          <Card className="border-purple-100 dark:border-slate-700 bg-white/60 dark:bg-slate-800/70 backdrop-blur-sm">
            <CardContent className="p-4">
              <View className="flex-row items-center justify-between mb-3">
                <View className="flex-row items-center gap-3">
                  <View className="w-3 h-3 bg-green-500 dark:bg-green-400 rounded-full animate-pulse" />
                  <Text className="text-base font-semibold text-gray-700 dark:text-slate-300">
                    Blood Pressure
                  </Text>
                </View>
                <Badge
                  variant="secondary"
                  className="bg-green-100 dark:bg-green-900/40 border-0"
                >
                  <Text className="text-green-700 dark:text-green-300 text-sm">
                    Normal
                  </Text>
                </Badge>
              </View>
              <Text className="text-3xl font-extrabold text-gray-900 dark:text-slate-100">
                {bloodPressure.systolic}/{bloodPressure.diastolic}
              </Text>
              <Text className="text-md text-gray-500 dark:text-slate-400 mt-2">
                Last reading: 2 min ago
              </Text>
            </CardContent>
          </Card>

          {/* Movement Tracker */}
          <Card className="border-purple-100 dark:border-slate-700 bg-white/60 dark:bg-slate-800/70 backdrop-blur-sm">
            <CardContent className="p-4">
              <View className="flex-row items-center justify-between mb-4">
                <View className="flex-row items-center gap-3">
                  <Baby className="w-6 h-6 text-purple-500 dark:text-purple-400" />
                  <Text className="text font-semibold text-gray-700 dark:text-slate-300">
                    Baby Movement
                  </Text>
                </View>
                <Button
                  variant="outline"
                  size="sm"
                  className="text-sm border-slate-300 dark:border-slate-600"
                >
                  <Text className="text-xs">Log Kick</Text>
                </Button>
              </View>
              <View className="gap-2">
                <View className="flex-row justify-between">
                  <Text className="text-sm text-gray-600 dark:text-slate-400">
                    Today's kicks: 8
                  </Text>
                  <Text className="text-sm text-gray-500 dark:text-slate-500">
                    Goal: 10
                  </Text>
                </View>
                <Progress value={80} className="h-2" />
                <Text className="text-sm text-gray-500 dark:text-slate-400">
                  Last movement: {lastMovement} min ago
                </Text>
              </View>
            </CardContent>
          </Card>

          {/* Vitals Chart */}
          <VitalsChart />

          {/* Quick Actions */}
          <QuickActions />

          {/* AI Insights */}
          <Card className="border-purple-100 dark:border-slate-700 bg-gradient-to-r from-purple-50 to-pink-50 dark:from-slate-800/80 dark:to-indigo-900/80">
            <CardHeader className="pb-4">
              <CardTitle className="text-base font-semibold text-gray-700 dark:text-slate-300 flex-row items-center gap-2">
                <View className="w-3 h-3 bg-purple-500 dark:bg-indigo-400 rounded-full" />
                <Text>AI Health Insights</Text>
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 space-y-4">
              <View className="p-4 bg-white/60 dark:bg-slate-800/60 rounded-lg border border-purple-100 dark:border-slate-600">
                <Text className="text-base text-gray-700 dark:text-slate-300 mb-3">
                  Your vitals look great today! Baby's heart rate is within the
                  healthy range.
                </Text>
                <View className="flex-row justify-center items-center gap-2">
                  <Badge
                    variant="secondary"
                    className="bg-green-100 dark:bg-green-900/40 border-0"
                  >
                    <Text className="text-green-700 dark:text-green-300 text-sm">
                      Low Risk
                    </Text>
                  </Badge>
                  <Text className="text-sm text-gray-500 dark:text-slate-400">
                    Generated 5 min ago
                  </Text>
                </View>
              </View>
              <Button variant="ghost" className="flex-row">
                <MessageCircle className="w-6 h-6 mr-2 text-purple-600 dark:text-indigo-400" />
                <Text className="text-base text-purple-600 dark:text-indigo-400">
                  Ask AI Assistant
                </Text>
              </Button>
            </CardContent>
          </Card>
        </View>
        
      </ScrollView>
    </SafeAreaView>
  );
}
