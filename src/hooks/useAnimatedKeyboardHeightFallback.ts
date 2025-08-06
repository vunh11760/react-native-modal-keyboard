import { useEffect } from "react";
import { Keyboard, KeyboardEvent, Platform } from "react-native";
import { useSharedValue, withTiming } from "react-native-reanimated";
let DEFAULT_HEIGHT_KEY_BOARD = 200;

export function useAnimatedKeyboardHeightFallback(duration = 250) {
  const keyboardHeight = useSharedValue(0);
  useEffect(() => {
    if (Platform.OS !== "android") return;
    const onShow = (event: KeyboardEvent) => {
      let height = event?.endCoordinates?.height ?? 0;
      if (height > DEFAULT_HEIGHT_KEY_BOARD) {
        keyboardHeight.value = withTiming(height, {
          duration,
        });
      } else {
        keyboardHeight.value = withTiming(DEFAULT_HEIGHT_KEY_BOARD, {
          duration,
        });
      }
    };
    const onHide = () => {
      keyboardHeight.value = withTiming(0, { duration });
    };
    const showSub = Keyboard.addListener("keyboardDidShow", onShow);
    const hideSub = Keyboard.addListener("keyboardDidHide", onHide);
    return () => {
      showSub.remove();
      hideSub.remove();
    };
  }, []);

  return keyboardHeight;
}
