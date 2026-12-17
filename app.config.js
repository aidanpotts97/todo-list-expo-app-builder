// Expo's config only. Exact keeps its own manifest in app.json.
// Custom build steps are in .eas/build/. Do not run expo prebuild.
//
// Real ids are environment variables, never committed:
//   IOS_BUNDLE_ID     reverse-DNS id, default com.todolist.expoappbuilder until rename
//   APPLE_TEAM_ID     10-character Apple team id, only after the user enrolls
//   EAS_PROJECT_ID    from `eas init`, written by the agent into EAS, not git
//   EXPO_OWNER        Expo account name, optional
//   EXPO_SLUG         URL slug on expo.dev, default todo-list-expo-app-builder

const bundleIdentifier = process.env.IOS_BUNDLE_ID || "com.todolist.expoappbuilder";
const slug = process.env.EXPO_SLUG || "todo-list-expo-app-builder";
const projectId = process.env.EAS_PROJECT_ID || "";

module.exports = {
  name: "Todo List – Expo App Builder",
  slug,
  ...(process.env.EXPO_OWNER ? { owner: process.env.EXPO_OWNER } : {}),
  version: "1.0.0",
  orientation: "any",
  icon: "./assets/icon.png",
  userInterfaceStyle: "dark",
  ios: {
    bundleIdentifier,
    supportsTablet: true,
    ...(process.env.APPLE_TEAM_ID ? { appleTeamId: process.env.APPLE_TEAM_ID } : {}),
  },
  ...(projectId
    ? {
        extra: {
          eas: { projectId },
        },
      }
    : {}),
};
