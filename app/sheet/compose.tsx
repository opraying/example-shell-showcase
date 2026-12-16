import { Text, View } from "verx";

export const options = { title: "Compose", header: "hidden" };

export default function Compose() {
  return (
    <View class="w-full h-full flex-col px-4 py-6 gap-2 bg-slate-800">
      <Text class="text-base text-slate-100">Compose sheet</Text>
      <Text class="text-sm text-slate-400">Swipe down to dismiss (sends pop).</Text>
    </View>
  );
}
