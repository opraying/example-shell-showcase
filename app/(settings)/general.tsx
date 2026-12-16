import { Text, View } from "verx";

export const options = { title: "General", icon: "gearshape", order: 0 };

export default function General() {
  return (
    <View class="flex-col p-4">
      <Text class="text-sm text-slate-200">General</Text>
    </View>
  );
}
