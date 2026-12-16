import { Text, View } from "verx";

export const options = { title: "Account", icon: "person.crop.circle", order: 3 };

export default function Account() {
  return (
    <View class="flex-col p-4">
      <Text class="text-sm text-slate-200">Account</Text>
    </View>
  );
}
