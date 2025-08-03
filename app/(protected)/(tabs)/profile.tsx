import { useState } from "react";
import {
  View,
  ScrollView,
  TouchableOpacity,
  Pressable,
  TextInput,
} from "react-native";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import {
  ArrowLeft,
  User,
  Baby,
  Calendar,
  Phone,
  Mail,
  MapPin,
  Bell,
  Shield,
  Settings,
  Heart,
  Edit,
  Camera,
} from "@/lib/icons/Icons-cn";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Text } from "@/components/ui/text";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfilePage() {
  const [editMode, setEditMode] = useState(false);
  const [notifications, setNotifications] = useState({
    vitals: true,
    appointments: true,
    medications: false,
    emergency: true,
  });

  const [profile, setProfile] = useState({
    name: "Sarah Johnson",
    email: "sarah.johnson@email.com",
    phone: "+1 (555) 123-4567",
    address: "123 Main St, Anytown, ST 12345",
    dueDate: "2024-08-15",
    babyName: "Emma",
    currentWeek: 28,
    bloodType: "O+",
    allergies: "None",
    emergencyContact: "John Johnson - +1 (555) 456-7890",
  });

  const pregnancyStats = {
    totalDays: 196,
    daysLeft: 84,
    trimester: 3,
    appointments: 12,
    journalEntries: 45,
  };

  return (
    <SafeAreaView className="flex-1 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <View className="flex-1">
        {/* Header */}
        <View className="bg-white/80 border-b border-purple-100 px-4 py-3">
          <View className="flex-row items-center gap-3">
            <TouchableOpacity className="p-2 rounded-lg">
              <ArrowLeft size={20} className="text-gray-600" />
            </TouchableOpacity>

            <View className="flex-row items-center gap-3 flex-1">
              <View className="w-8 h-8 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full items-center justify-center">
                <User size={16} className="text-white" />
              </View>
              <View>
                <Text className="text-base font-semibold text-gray-900">
                  Profile
                </Text>
                <Text className="text-xs text-gray-500">
                  Manage your information
                </Text>
              </View>
            </View>

            <TouchableOpacity
              onPress={() => setEditMode(!editMode)}
              className="flex-row items-center px-3 py-1.5 border border-gray-300 rounded-md bg-white"
            >
              <Edit size={16} className="text-gray-600" />
              <Text className="ml-1 text-sm text-gray-600">
                {editMode ? "Save" : "Edit"}
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        <ScrollView
          className="flex-1 px-4"
          contentContainerClassName="py-4 gap-4"
        >
          {/* Profile Picture & Basic Info */}
          <Card className="border-purple-100 bg-white/60">
            <CardContent className="p-6 items-center">
              <View className="relative mb-4">
                <View className="w-20 h-20 bg-purple-200 rounded-full items-center justify-center">
                  <User size={40} className="text-purple-600" />
                </View>
                {editMode && (
                  <TouchableOpacity className="absolute -bottom-1 -right-1 w-6 h-6 bg-purple-500 rounded-full items-center justify-center">
                    <Camera size={12} className="text-white" />
                  </TouchableOpacity>
                )}
              </View>

              <Text className="text-xl font-bold text-gray-900 mb-1">
                {profile.name}
              </Text>

              <Text className="text-sm text-gray-600 mb-3">
                Week {profile.currentWeek} • Expecting {profile.babyName}
              </Text>

              <View className="flex-row justify-center gap-8">
                <View className="items-center">
                  <Text className="text-lg font-bold text-purple-600">
                    {pregnancyStats.daysLeft}
                  </Text>
                  <Text className="text-xs text-gray-500">Days Left</Text>
                </View>
                <View className="items-center">
                  <Text className="text-lg font-bold text-pink-600">
                    {pregnancyStats.trimester}
                  </Text>
                  <Text className="text-xs text-gray-500">Trimester</Text>
                </View>
                <View className="items-center">
                  <Text className="text-lg font-bold text-blue-600">
                    {pregnancyStats.journalEntries}
                  </Text>
                  <Text className="text-xs text-gray-500">Journal Entries</Text>
                </View>
              </View>
            </CardContent>
          </Card>

          {/* Personal Information */}
          <Card className="border-purple-100 bg-white/60">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm font-medium text-gray-700">
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0 gap-4">
              <View className="gap-3">
                <View className="flex-row items-center gap-3">
                  <Mail size={16} className="text-gray-500" />
                  <View className="flex-1">
                    <Text className="text-xs text-gray-600">Email</Text>
                    {editMode ? (
                      <TextInput
                        value={profile.email}
                        onChangeText={(text) =>
                          setProfile((prev) => ({ ...prev, email: text }))
                        }
                        className="h-8 mt-1 border border-gray-300 rounded-md px-2 bg-white"
                      />
                    ) : (
                      <Text className="text-sm text-gray-900">
                        {profile.email}
                      </Text>
                    )}
                  </View>
                </View>

                <View className="flex-row items-center gap-3">
                  <Phone size={16} className="text-gray-500" />
                  <View className="flex-1">
                    <Text className="text-xs text-gray-600">Phone</Text>
                    {editMode ? (
                      <TextInput
                        value={profile.phone}
                        onChangeText={(text) =>
                          setProfile((prev) => ({ ...prev, phone: text }))
                        }
                        className="h-8 mt-1 border border-gray-300 rounded-md px-2 bg-white"
                      />
                    ) : (
                      <Text className="text-sm text-gray-900">
                        {profile.phone}
                      </Text>
                    )}
                  </View>
                </View>

                <View className="flex-row items-center gap-3">
                  <MapPin size={16} className="text-gray-500" />
                  <View className="flex-1">
                    <Text className="text-xs text-gray-600">Address</Text>
                    {editMode ? (
                      <TextInput
                        value={profile.address}
                        onChangeText={(text) =>
                          setProfile((prev) => ({ ...prev, address: text }))
                        }
                        className="h-8 mt-1 border border-gray-300 rounded-md px-2 bg-white"
                      />
                    ) : (
                      <Text className="text-sm text-gray-900">
                        {profile.address}
                      </Text>
                    )}
                  </View>
                </View>
              </View>
            </CardContent>
          </Card>

          {/* Pregnancy Information */}
          <Card className="border-purple-100 bg-white/60">
            <CardHeader className="pb-3">
              <View className="flex-row items-center gap-2">
                <Baby size={16} className="text-pink-500" />
                <Text className="text-sm font-medium text-gray-700">
                  Pregnancy Details
                </Text>
              </View>
            </CardHeader>
            <CardContent className="pt-0 gap-4">
              <View className="flex-row gap-4">
                <View className="flex-1">
                  <Text className="text-xs text-gray-600">Due Date</Text>
                  {editMode ? (
                    <TextInput
                      value={profile.dueDate}
                      onChangeText={(text) =>
                        setProfile((prev) => ({ ...prev, dueDate: text }))
                      }
                      className="h-8 mt-1 border border-gray-300 rounded-md px-2 bg-white"
                    />
                  ) : (
                    <Text className="text-sm text-gray-900">
                      {new Date(profile.dueDate).toLocaleDateString()}
                    </Text>
                  )}
                </View>
                <View className="flex-1">
                  <Text className="text-xs text-gray-600">Baby's Name</Text>
                  {editMode ? (
                    <TextInput
                      value={profile.babyName}
                      onChangeText={(text) =>
                        setProfile((prev) => ({ ...prev, babyName: text }))
                      }
                      className="h-8 mt-1 border border-gray-300 rounded-md px-2 bg-white"
                    />
                  ) : (
                    <Text className="text-sm text-gray-900">
                      {profile.babyName}
                    </Text>
                  )}
                </View>
              </View>

              <View className="flex-row gap-4">
                <View className="flex-1">
                  <Text className="text-xs text-gray-600">Blood Type</Text>
                  {editMode ? (
                    <TextInput
                      value={profile.bloodType}
                      onChangeText={(text) =>
                        setProfile((prev) => ({ ...prev, bloodType: text }))
                      }
                      className="h-8 mt-1 border border-gray-300 rounded-md px-2 bg-white"
                    />
                  ) : (
                    <Text className="text-sm text-gray-900">
                      {profile.bloodType}
                    </Text>
                  )}
                </View>
                <View className="flex-1">
                  <Text className="text-xs text-gray-600">Current Week</Text>
                  <Text className="text-sm text-gray-900">
                    {profile.currentWeek}
                  </Text>
                </View>
              </View>

              <View>
                <Text className="text-xs text-gray-600">Allergies</Text>
                {editMode ? (
                  <TextInput
                    value={profile.allergies}
                    onChangeText={(text) =>
                      setProfile((prev) => ({ ...prev, allergies: text }))
                    }
                    className="h-8 mt-1 border border-gray-300 rounded-md px-2 bg-white"
                  />
                ) : (
                  <Text className="text-sm text-gray-900">
                    {profile.allergies}
                  </Text>
                )}
              </View>
            </CardContent>
          </Card>

          {/* Emergency Contact */}
          <Card className="border-purple-100 bg-white/60">
            <CardHeader className="pb-3">
              <View className="flex-row items-center gap-2">
                <Shield size={16} className="text-red-500" />
                <Text className="text-sm font-medium text-gray-700">
                  Emergency Contact
                </Text>
              </View>
            </CardHeader>
            <CardContent className="pt-0">
              <View>
                <Text className="text-xs text-gray-600">Primary Contact</Text>
                {editMode ? (
                  <TextInput
                    value={profile.emergencyContact}
                    onChangeText={(text) =>
                      setProfile((prev) => ({
                        ...prev,
                        emergencyContact: text,
                      }))
                    }
                    className="h-8 mt-1 border border-gray-300 rounded-md px-2 bg-white"
                  />
                ) : (
                  <Text className="text-sm text-gray-900">
                    {profile.emergencyContact}
                  </Text>
                )}
              </View>
            </CardContent>
          </Card>

          {/* Notification Settings */}
          <Card className="border-purple-100 bg-white/60">
            <CardHeader className="pb-3">
              <View className="flex-row items-center gap-2">
                <Bell size={16} className="text-blue-500" />
                <Text className="text-sm font-medium text-gray-700">
                  Notification Settings
                </Text>
              </View>
            </CardHeader>
            <CardContent className="pt-0 gap-4">
              <View className="gap-3">
                <View className="flex-row items-center justify-between">
                  <View>
                    <Text className="text-sm font-medium text-gray-900">
                      Vital Alerts
                    </Text>
                    <Text className="text-xs text-gray-500">
                      Get notified about abnormal readings
                    </Text>
                  </View>
                  <Switch
                    checked={notifications.vitals}
                    onCheckedChange={(checked: any) =>
                      setNotifications((prev) => ({ ...prev, vitals: checked }))
                    }
                  />
                </View>

                <View className="flex-row items-center justify-between">
                  <View>
                    <Text className="text-sm font-medium text-gray-900">
                      Appointment Reminders
                    </Text>
                    <Text className="text-xs text-gray-500">
                      Reminders for upcoming appointments
                    </Text>
                  </View>
                  <Switch
                    checked={notifications.appointments}
                    onCheckedChange={(checked) =>
                      setNotifications((prev) => ({
                        ...prev,
                        appointments: checked,
                      }))
                    }
                  />
                </View>

                <View className="flex-row items-center justify-between">
                  <View>
                    <Text className="text-sm font-medium text-gray-900">
                      Medication Reminders
                    </Text>
                    <Text className="text-xs text-gray-500">
                      Daily medication and vitamin reminders
                    </Text>
                  </View>
                  <Switch
                    checked={notifications.medications}
                    onCheckedChange={(checked) =>
                      setNotifications((prev) => ({
                        ...prev,
                        medications: checked,
                      }))
                    }
                  />
                </View>

                <View className="flex-row items-center justify-between">
                  <View>
                    <Text className="text-sm font-medium text-gray-900">
                      Emergency Alerts
                    </Text>
                    <Text className="text-xs text-gray-500">
                      Critical health alerts
                    </Text>
                  </View>
                  <Switch
                    checked={notifications.emergency}
                    onCheckedChange={(checked) =>
                      setNotifications((prev) => ({
                        ...prev,
                        emergency: checked,
                      }))
                    }
                  />
                </View>
              </View>
            </CardContent>
          </Card>

          {/* App Settings */}
          <Card className="border-purple-100 bg-white/60 mb-5">
            <CardHeader className="pb-3">
              <View className="flex-row items-center gap-2">
                <Settings size={16} className="text-gray-500" />
                <Text className="text-sm font-medium text-gray-700">
                  App Settings
                </Text>
              </View>
            </CardHeader>
            <CardContent className="pt-0 gap-3">
              <View className="flex-row items-center justify-between p-3 bg-white/60 rounded-lg border border-purple-100">
                <View className="flex-row items-center gap-3">
                  <View className="w-8 h-8 bg-purple-100 rounded-full items-center justify-center">
                    <Settings size={16} className="text-purple-600" />
                  </View>
                  <View>
                    <Text className="text-sm font-medium text-gray-900">
                      Theme
                    </Text>
                    <Text className="text-xs text-gray-500">
                      Switch between light and dark mode
                    </Text>
                  </View>
                </View>
                <ThemeToggle />
              </View>

              <TouchableOpacity className="flex-row items-center p-3 border border-gray-300 rounded-lg bg-white">
                <Shield size={16} className="text-gray-600" />
                <Text className="ml-3 text-sm text-gray-700">
                  Privacy & Security
                </Text>
              </TouchableOpacity>

              <TouchableOpacity className="flex-row items-center p-3 border border-gray-300 rounded-lg bg-white">
                <Heart size={16} className="text-gray-600" />
                <Text className="ml-3 text-sm text-gray-700">
                  Health Data Export
                </Text>
              </TouchableOpacity>

              <TouchableOpacity className="flex-row items-center p-3 border border-gray-300 rounded-lg bg-white">
                <Calendar size={16} className="text-gray-600" />
                <Text className="ml-3 text-sm text-gray-700">
                  Sync with Calendar
                </Text>
              </TouchableOpacity>

              <TouchableOpacity className="flex-row items-center p-3 border border-gray-300 rounded-lg bg-white">
                <Text className="text-sm text-red-600">Sign Out</Text>
              </TouchableOpacity>
            </CardContent>
          </Card>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}
