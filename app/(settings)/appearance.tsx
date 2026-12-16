import { Text, View } from "verx";

export const options = { title: "Appearance", icon: "paintbrush", order: 1 };

export default function Appearance() {
  return (
    <View class="flex-col p-4">
      <Text class="text-sm text-slate-200">Appearance</Text>
    </View>
  );
}
