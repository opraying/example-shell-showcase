import { Text, View } from "verx";

export const options = { title: "Installed", order: 0 };

export default function Installed() {
  return (
    <View class="flex-col p-4">
      <Text class="text-sm text-slate-200">Installed</Text>
    </View>
  );
}
