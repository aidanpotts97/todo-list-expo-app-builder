import * as Haptics from 'expo-haptics';

function onIos(run: () => Promise<unknown>) {
  if (process.env.EXPO_OS !== 'ios') return;
  void run();
}

export function hapticSelect() {
  onIos(() => Haptics.selectionAsync());
}

export function hapticSuccess() {
  onIos(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success));
}

export function hapticWarning() {
  onIos(() => Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning));
}
