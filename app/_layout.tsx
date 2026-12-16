import { View } from "verx";
import { NavToolbar, Tabs } from "verx/navigation";

export const options = { title: "Shell Showcase", titlebar: "hidden", subtitle: "navigation" };

export default function Layout() {
  return (
    <View class="w-full h-full flex-col bg-slate-950">
      <NavToolbar />
      <View class="flex-1 w-full flex-col">
        <Tabs />
      </View>
    </View>
  );
}
