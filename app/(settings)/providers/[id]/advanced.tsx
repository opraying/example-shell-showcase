import { Text, View } from "verx";

// Opens in a new window where the host has windows; a push elsewhere.
export const options = { title: "Advanced", present: "window" };

export default function Advanced() {
  return (
    <View class="flex-col p-4">
      <Text class="text-sm text-slate-200">Advanced</Text>
    </View>
  );
}
