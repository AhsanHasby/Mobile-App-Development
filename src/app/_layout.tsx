import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ title: "Meal App" }}
      />

      <Stack.Screen
        name="Meals"
        options={{ title: "Meals" }}
      />

      <Stack.Screen
        name="MealDetails"
        options={{ title: "Meal Details" }}
      />
    </Stack>
  );
}