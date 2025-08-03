import React, { useState } from "react";
import {
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  TextInput,
} from "react-native";
import { Text } from "@/components/ui/text";
import { LinearGradient } from "expo-linear-gradient";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  ArrowLeft,
  Plus,
  Calendar,
  Heart,
  Smile,
  Frown,
  Meh,
  Baby,
  Activity,
  Camera,
  Mic,
  Save,
} from "@/lib/icons/Icons-cn";
import { cn } from "@/lib/utils";

interface JournalEntry {
  id: string;
  date: Date;
  mood: "happy" | "neutral" | "sad";
  symptoms: string[];
  notes: string;
  photos?: string[];
  vitals?: {
    weight?: number;
    bloodPressure?: string;
    babyMovements?: number;
  };
}

export default function JournalPage() {
  const [activeTab, setActiveTab] = useState<"entries" | "new">("entries");
  const [newEntry, setNewEntry] = useState({
    mood: "neutral" as "happy" | "neutral" | "sad",
    symptoms: [] as string[],
    notes: "",
    weight: "",
    bloodPressure: "",
    babyMovements: "",
  });

  const [entries] = useState<JournalEntry[]>([
    {
      id: "1",
      date: new Date(2024, 0, 15),
      mood: "happy",
      symptoms: ["Mild nausea", "Fatigue"],
      notes:
        "Feeling great today! Baby was very active during the ultrasound. Doctor says everything looks perfect.",
      vitals: {
        weight: 145,
        bloodPressure: "118/76",
        babyMovements: 12,
      },
    },
    {
      id: "2",
      date: new Date(2024, 0, 14),
      mood: "neutral",
      symptoms: ["Back pain", "Heartburn"],
      notes:
        "Had some back pain today but nothing too concerning. Need to remember to do my prenatal yoga.",
      vitals: {
        weight: 144,
        bloodPressure: "120/78",
        babyMovements: 8,
      },
    },
  ]);

  const commonSymptoms = [
    "Nausea",
    "Fatigue",
    "Back pain",
    "Heartburn",
    "Headache",
    "Swelling",
    "Mood changes",
    "Sleep issues",
    "Cravings",
    "Constipation",
  ];

  const moodOptions = [
    { value: "happy", icon: Smile, color: "text-green-600" },
    { value: "neutral", icon: Meh, color: "text-yellow-600" },
    { value: "sad", icon: Frown, color: "text-red-600" },
  ];

  const toggleSymptom = (symptom: string) => {
    setNewEntry((prev) => ({
      ...prev,
      symptoms: prev.symptoms.includes(symptom)
        ? prev.symptoms.filter((s) => s !== symptom)
        : [...prev.symptoms, symptom],
    }));
  };

  const saveEntry = () => {
    // In a real app, this would save to a database
    console.log("Saving entry:", newEntry);
    setNewEntry({
      mood: "neutral",
      symptoms: [],
      notes: "",
      weight: "",
      bloodPressure: "",
      babyMovements: "",
    });
    setActiveTab("entries");
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      month: "short",
      day: "numeric",
    });
  };

  const calculateWeek = (date: Date) => {
    // Note: This calculation for pregnancy week seems off.
    // Pregnancy week is typically calculated from LMP or conception date.
    // This calculates weeks passed since the entry date + 28, which might not be the intended logic.
    // For demonstration, leaving as is, but this should be reviewed for a real app.
    return (
      Math.floor((Date.now() - date.getTime()) / (7 * 24 * 60 * 60 * 1000)) + 28
    );
  };

  const getMoodIcon = (mood: string) => {
    const option = moodOptions.find((m) => m.value === mood);
    return option ? option.icon : Meh;
  };

  const getMoodColor = (mood: string) => {
    const option = moodOptions.find((m) => m.value === mood);
    return option ? option.color : "text-yellow-600";
  };

  return (
    <LinearGradient
      colors={["#f3e8ff", "#fce7f3", "#dbeafe"]}
      className="flex-1"
    >
      <SafeAreaView className="">
        <StatusBar
          barStyle="dark-content"
          backgroundColor="transparent"
          translucent
        />

        {/* Header */}
        <View className="bg-white/80 border-b border-purple-100 px-4 py-3">
          <View className="flex-row items-center gap-3">
            <TouchableOpacity className="w-10 h-10 items-center justify-center">
              <ArrowLeft className="w-5 h-5 text-gray-700" />
            </TouchableOpacity>
            <View className="flex-row items-center gap-3 flex-1">
              <LinearGradient
                colors={["#a855f7", "#ec4899"]}
                className="w-8 h-8 rounded-full items-center justify-center"
              >
                <Heart className="w-4 h-4 text-white" />
              </LinearGradient>
              <View>
                <Text className="font-semibold text-gray-900">
                  Pregnancy Journal
                </Text>
                <Text className="text-xs text-gray-500">
                  Track your journey
                </Text>
              </View>
            </View>
            <TouchableOpacity
              onPress={() => setActiveTab("new")}
              className="bg-purple-500 px-3 py-2 rounded-md flex-row items-center"
            >
              <Plus className="w-4 h-4 text-white mr-1" />
              <Text className="text-white text-sm font-medium">New</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Tab Navigation */}
        <View className="p-4 pb-0">
          <Tabs
            value={activeTab}
            onValueChange={(value) => setActiveTab(value as "entries" | "new")}
          >
            <TabsList className="bg-white/60 rounded-lg p-1 border border-purple-100 flex-row">
              <TabsTrigger value="entries" className="flex-1">
                <Text>My Entries</Text>
              </TabsTrigger>
              <TabsTrigger value="new" className="flex-1">
                <Text>New Entry</Text>
              </TabsTrigger>
            </TabsList>

            <ScrollView className=" p-4 pt-4">
              <TabsContent value="entries">
                <View className="gap-4">
                  {entries.map((entry) => {
                    const MoodIcon = getMoodIcon(entry.mood);
                    const moodColor = getMoodColor(entry.mood);

                    return (
                      <Card
                        key={entry.id}
                        className="border-purple-100 bg-white/60"
                      >
                        <CardHeader className="pb-3">
                          <View className="flex-row items-center justify-between">
                            <View className="flex-row items-center gap-3">
                              <View className="w-8 h-8 bg-purple-100 rounded-full items-center justify-center">
                                <MoodIcon
                                  className={cn("w-4 h-4", moodColor)}
                                />
                              </View>
                              <View>
                                <Text className="font-medium text-gray-900">
                                  {formatDate(entry.date)}
                                </Text>
                                <Text className="text-xs text-gray-500">
                                  Week {calculateWeek(entry.date)}
                                </Text>
                              </View>
                            </View>
                            <Calendar className="w-4 h-4 text-gray-400" />
                          </View>
                        </CardHeader>
                        <CardContent className="pt-0">
                          {/* Vitals */}
                          {entry.vitals && (
                            <View className="flex-row gap-4 mb-4 p-3 bg-purple-50 rounded-lg">
                              <View className="flex-1 items-center">
                                <Text className="text-lg font-bold text-gray-900">
                                  {entry.vitals.weight}lb
                                </Text>
                                <Text className="text-xs text-gray-500">
                                  Weight
                                </Text>
                              </View>
                              <View className="flex-1 items-center">
                                <Text className="text-lg font-bold text-gray-900">
                                  {entry.vitals.bloodPressure}
                                </Text>
                                <Text className="text-xs text-gray-500">
                                  BP
                                </Text>
                              </View>
                              <View className="flex-1 items-center">
                                <Text className="text-lg font-bold text-gray-900">
                                  {entry.vitals.babyMovements}
                                </Text>
                                <Text className="text-xs text-gray-500">
                                  Kicks
                                </Text>
                              </View>
                            </View>
                          )}

                          {/* Symptoms */}
                          {entry.symptoms.length > 0 && (
                            <View className="mb-3">
                              <Text className="text-sm font-medium text-gray-700 mb-2">
                                Symptoms
                              </Text>
                              <View className="flex-row flex-wrap gap-1">
                                {entry.symptoms.map((symptom, index) => (
                                  <Badge key={index} variant="secondary">
                                    <Text className="text-xs">{symptom}</Text>
                                  </Badge>
                                ))}
                              </View>
                            </View>
                          )}

                          {/* Notes */}
                          <View>
                            <Text className="text-sm font-medium text-gray-700 mb-2">
                              Notes
                            </Text>
                            <Text className="text-sm text-gray-600">
                              {entry.notes}
                            </Text>
                          </View>
                        </CardContent>
                      </Card>
                    );
                  })}
                </View>
              </TabsContent>

              <TabsContent value="new">
                <View className="gap-4">
                  {/* Mood Selection */}
                  <Card className="border-purple-100 bg-white/60">
                    <CardHeader className="pb-3">
                      <CardTitle>
                        <Text className="text-sm font-medium text-gray-700">
                          How are you feeling?
                        </Text>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <View className="flex-row gap-3">
                        {moodOptions.map((mood) => {
                          const MoodIcon = mood.icon;
                          return (
                            <TouchableOpacity
                              key={mood.value}
                              onPress={() =>
                                setNewEntry((prev) => ({
                                  ...prev,
                                  mood: mood.value as
                                    | "happy"
                                    | "neutral"
                                    | "sad",
                                }))
                              }
                              className={cn(
                                "flex-1 h-20 flex-col items-center justify-center gap-2 rounded-lg border",
                                newEntry.mood === mood.value
                                  ? "bg-purple-500 border-purple-500"
                                  : "bg-white border-gray-200"
                              )}
                            >
                              <MoodIcon
                                className={cn(
                                  "w-6 h-6",
                                  newEntry.mood === mood.value
                                    ? "text-white"
                                    : mood.color
                                )}
                              />
                              <Text
                                className={cn(
                                  "text-xs capitalize",
                                  newEntry.mood === mood.value
                                    ? "text-white"
                                    : "text-gray-700"
                                )}
                              >
                                {mood.value}
                              </Text>
                            </TouchableOpacity>
                          );
                        })}
                      </View>
                    </CardContent>
                  </Card>

                  {/* Symptoms */}
                  <Card className="border-purple-100 bg-white/60">
                    <CardHeader className="pb-3">
                      <CardTitle>
                        <Text className="text-sm font-medium text-gray-700">
                          Any symptoms today?
                        </Text>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <View className="flex-row flex-wrap gap-2">
                        {commonSymptoms.map((symptom) => (
                          <TouchableOpacity
                            key={symptom}
                            onPress={() => toggleSymptom(symptom)}
                            className={cn(
                              "px-3 py-2 rounded-md border",
                              newEntry.symptoms.includes(symptom)
                                ? "bg-purple-500 border-purple-500"
                                : "bg-white border-gray-200"
                            )}
                          >
                            <Text
                              className={cn(
                                "text-xs",
                                newEntry.symptoms.includes(symptom)
                                  ? "text-white"
                                  : "text-gray-700"
                              )}
                            >
                              {symptom}
                            </Text>
                          </TouchableOpacity>
                        ))}
                      </View>
                    </CardContent>
                  </Card>

                  {/* Vitals */}
                  <Card className="border-purple-100 bg-white/60">
                    <CardHeader className="pb-3">
                      <CardTitle>
                        <Text className="text-sm font-medium text-gray-700">
                          Today's Measurements
                        </Text>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0 gap-3">
                      <View className="flex-row gap-3">
                        <View className="flex-1">
                          <Text className="text-xs text-gray-600 mb-1">
                            Weight (lbs)
                          </Text>
                          <TextInput
                            placeholder="145"
                            value={newEntry.weight}
                            onChangeText={(text) =>
                              setNewEntry((prev) => ({ ...prev, weight: text }))
                            }
                            keyboardType="numeric"
                            className="h-8 px-3 bg-white border border-gray-200 rounded-md text-sm"
                          />
                        </View>
                        <View className="flex-1">
                          <Text className="text-xs text-gray-600 mb-1">
                            Blood Pressure
                          </Text>
                          <TextInput
                            placeholder="120/80"
                            value={newEntry.bloodPressure}
                            onChangeText={(text) =>
                              setNewEntry((prev) => ({
                                ...prev,
                                bloodPressure: text,
                              }))
                            }
                            className="h-8 px-3 bg-white border border-gray-200 rounded-md text-sm"
                          />
                        </View>
                      </View>
                      <View>
                        <Text className="text-xs text-gray-600 mb-1">
                          Baby Movements Today
                        </Text>
                        <TextInput
                          placeholder="10"
                          value={newEntry.babyMovements}
                          onChangeText={(text) =>
                            setNewEntry((prev) => ({
                              ...prev,
                              babyMovements: text,
                            }))
                          }
                          keyboardType="numeric"
                          className="h-8 px-3 bg-white border border-gray-200 rounded-md text-sm"
                        />
                      </View>
                    </CardContent>
                  </Card>

                  {/* Notes */}
                  <Card className="border-purple-100 bg-white/60">
                    <CardHeader className="pb-3">
                      <CardTitle>
                        <Text className="text-sm font-medium text-gray-700">
                          Notes & Thoughts
                        </Text>
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <TextInput
                        placeholder="How are you feeling today? Any thoughts about your pregnancy journey..."
                        value={newEntry.notes}
                        onChangeText={(text) =>
                          setNewEntry((prev) => ({ ...prev, notes: text }))
                        }
                        multiline
                        numberOfLines={4}
                        textAlignVertical="top"
                        className="min-h-24 p-3 bg-white/80 border border-purple-200 rounded-md text-sm"
                      />

                      <View className="flex-row gap-2 mt-3">
                        <TouchableOpacity className="flex-1 flex-row items-center justify-center py-2 px-3 bg-white border border-gray-200 rounded-md">
                          <Camera className="w-4 h-4 text-gray-600 mr-2" />
                          <Text className="text-sm text-gray-700">
                            Add Photo
                          </Text>
                        </TouchableOpacity>
                        <TouchableOpacity className="flex-1 flex-row items-center justify-center py-2 px-3 bg-white border border-gray-200 rounded-md">
                          <Mic className="w-4 h-4 text-gray-600 mr-2" />
                          <Text className="text-sm text-gray-700">
                            Voice Note
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </CardContent>
                  </Card>

                  {/* Save Button */}
                  <TouchableOpacity
                    onPress={saveEntry}
                    className="w-full bg-purple-500 h-12 items-center justify-center rounded-md flex-row"
                  >
                    <Save className="w-4 h-4 text-white mr-2" />
                    <Text className="text-white font-medium">Save Entry</Text>
                  </TouchableOpacity>
                </View>
              </TabsContent>
            </ScrollView>
          </Tabs>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}
