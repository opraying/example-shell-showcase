// The settings scene: every file and folder in this group is a settings
// node. Hosts with the `settings` cap draw it natively (iOS list, macOS
// sidebar + Form); others draw it in the app (a dialog, or `container:
// "route"` to replace the page).
export const options = { scene: "settings", title: "Settings" };

export default function SettingsRoot() {
  return null;
}
