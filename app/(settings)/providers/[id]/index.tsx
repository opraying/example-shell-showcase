import { Text, View } from "verx";

// A custom page: the app draws it (a native host embeds it as kind 21).
export const options = { style: "custom" };

export default function ProviderPage() {
  return (
    <View class="flex-col p-4">
      <Text class="text-sm text-slate-200">Provider</Text>
    </View>
  );
}
