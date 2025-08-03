import { useState, useEffect } from "react";
import { View, TouchableOpacity } from "react-native";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Text } from "@/components/ui/text";
import { TrendingDown, TrendingUp, Minus } from "@/lib/icons/Icons-cn";
import { cn } from "@/lib/utils";
import Svg, {
  Defs,
  LinearGradient,
  Stop,
  Polyline,
  Polygon,
  Circle,
} from "react-native-svg";

export function VitalsChart() {
  const [chartData, setChartData] = useState<number[]>([]);
  const [timeRange, setTimeRange] = useState("1h");

  useEffect(() => {
    const data = Array.from(
      { length: 20 },
      (_, i) => 140 + Math.sin(i * 0.5) * 10 + (Math.random() - 0.5) * 8
    );
    setChartData(data);
  }, [timeRange]);

  const maxValue = Math.max(...chartData);
  const minValue = Math.min(...chartData);
  const currentValue = chartData[chartData.length - 1] || 142;
  const previousValue = chartData[chartData.length - 2] || 142;
  const trend =
    currentValue > previousValue
      ? "up"
      : currentValue < previousValue
      ? "down"
      : "stable";

  const getTrendIcon = () => {
    switch (trend) {
      case "up":
        return (
          <TrendingUp className="w-5 h-5 text-green-600 dark:text-emerald-400" />
        );
      case "down":
        return (
          <TrendingDown className="w-5 h-5 text-red-600 dark:text-rose-400" />
        );
      default:
        return <Minus className="w-5 h-5 text-gray-600 dark:text-slate-400" />;
    }
  };

  const getTrendColor = () => {
    switch (trend) {
      case "up":
        return "text-green-600 dark:text-emerald-400";
      case "down":
        return "text-red-600 dark:text-rose-400";
      default:
        return "text-gray-600 dark:text-slate-400";
    }
  };

  return (
    <Card className="border-purple-100 dark:border-slate-700 bg-white/60 dark:bg-slate-800/70 backdrop-blur-sm transition-all duration-300">
      <CardHeader className="pb-3">
        <View className="flex-row items-center justify-between">
          <CardTitle className="text-base font-semibold text-gray-700 dark:text-slate-300">
            Fetal Heart Rate Trend
          </CardTitle>
          <View className="flex-row gap-1">
            {["1h", "6h", "24h"].map((range) => (
              <TouchableOpacity
                key={range}
                onPress={() => setTimeRange(range)}
                className={cn(
                  "h-6 px-2 rounded justify-center items-center transition-all",
                  timeRange === range
                    ? "bg-indigo-600 dark:bg-indigo-500"
                    : "bg-transparent active:bg-slate-100 dark:active:bg-slate-700"
                )}
              >
                <Text
                  className={cn(
                    "text-xs",
                    timeRange === range
                      ? "text-white"
                      : "text-gray-600 dark:text-slate-400"
                  )}
                >
                  {range}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </CardHeader>
      <CardContent className="pt-0">
        <View className="gap-4">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-2">
              <Text className="text-2xl font-bold text-gray-900 dark:text-slate-100">
                {Math.round(currentValue)}
              </Text>
              <Text className="text-sm text-gray-500 dark:text-slate-400">
                bpm
              </Text>
              <View className="flex-row items-center gap-1">
                {getTrendIcon()}
                <Text className={cn("text-xs font-medium", getTrendColor())}>
                  {Math.abs(currentValue - previousValue).toFixed(1)}
                </Text>
              </View>
            </View>
            <Badge className="bg-green-100 dark:bg-emerald-900/40  border-0">
              <Text className="text-green-700 dark:text-emerald-300">
                {" "}
                Normal Range
              </Text>
            </Badge>
          </View>

          <View className="relative h-28 bg-gradient-to-t from-purple-50 to-transparent dark:from-slate-800/50 dark:to-transparent rounded-lg overflow-hidden">
            <Svg className="w-full h-full" viewBox="0 0 400 96">
              <Defs>
                <LinearGradient
                  id="chartGradient"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <Stop
                    offset="0%"
                    stopColor="rgb(99, 102, 241)"
                    stopOpacity="0.4"
                  />
                  <Stop
                    offset="100%"
                    stopColor="rgb(99, 102, 241)"
                    stopOpacity="0.1"
                  />
                </LinearGradient>
                <LinearGradient
                  id="chartGradientDark"
                  x1="0%"
                  y1="0%"
                  x2="0%"
                  y2="100%"
                >
                  <Stop
                    offset="0%"
                    stopColor="rgb(129, 140, 248)"
                    stopOpacity="0.6"
                  />
                  <Stop
                    offset="100%"
                    stopColor="rgb(129, 140, 248)"
                    stopOpacity="0.1"
                  />
                </LinearGradient>
              </Defs>

              <Polyline
                fill="none"
                stroke="rgb(99, 102, 241)"
                strokeWidth="2.5"
                points={chartData
                  .map((value, index) => {
                    const x = (index / (chartData.length - 1)) * 380 + 10;
                    const y =
                      80 - ((value - minValue) / (maxValue - minValue)) * 60;
                    return `${x},${y}`;
                  })
                  .join(" ")}
              />

              <Polygon
                fill="url(#chartGradient)"
                points={[
                  ...chartData.map((value, index) => {
                    const x = (index / (chartData.length - 1)) * 380 + 10;
                    const y =
                      80 - ((value - minValue) / (maxValue - minValue)) * 60;
                    return `${x},${y}`;
                  }),
                  "390,80",
                  "10,80",
                ].join(" ")}
              />

              {chartData.map((value, index) => {
                const x = (index / (chartData.length - 1)) * 380 + 10;
                const y =
                  80 - ((value - minValue) / (maxValue - minValue)) * 60;
                return (
                  <Circle
                    key={index}
                    cx={x}
                    cy={y}
                    r="2"
                    fill="rgb(99, 102, 241)"
                  />
                );
              })}
            </Svg>

            <View className="absolute top-2 right-2 flex-row items-center gap-1">
              <View className="w-2 h-2 bg-green-500 dark:bg-emerald-400 rounded-full animate-pulse" />
              <Text className="text-xs text-gray-600 dark:text-slate-400">
                Live
              </Text>
            </View>
          </View>

          <View className="flex-row justify-between">
            <Text className="text-sm text-gray-500 dark:text-slate-400">
              Range: {Math.round(minValue)}-{Math.round(maxValue)} bpm
            </Text>
            <Text className="text-sm text-gray-500 dark:text-slate-400">
              Normal: 110-160 bpm
            </Text>
          </View>
        </View>
      </CardContent>
    </Card>
  );
}
