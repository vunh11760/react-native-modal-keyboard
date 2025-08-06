import { Platform } from "react-native";
import DeviceInfo from "react-native-device-info";
import { useKeyboardHandler } from "react-native-keyboard-controller";
import { useAnimatedKeyboard, useSharedValue } from "react-native-reanimated";
import { useAnimatedKeyboardHeightFallback } from "./useAnimatedKeyboardHeightFallback";

let DEFAULT_HEIGHT_KEY_BOARD = 200;
const useGradualAnimation = () => {
  const height = useSharedValue(0);
  if (Platform.OS === "android") {
    useKeyboardHandler(
      {
        onMove: (event) => {
          "worklet";
          if (event.height > DEFAULT_HEIGHT_KEY_BOARD) {
            height.value = Math.max(event.height, 0);
          } else {
            height.value = DEFAULT_HEIGHT_KEY_BOARD;
          }
        },
      },
      []
    );
  }
  return height;
};

export function useCrossPlatformKeyboardSharedValue(duration = 150) {
  const isXiaomi =
    DeviceInfo.getBrand().toLowerCase().includes("xiaomi") ||
    DeviceInfo.getBrand().toLowerCase().includes("redmi");
  const fallbackHeight = useAnimatedKeyboardHeightFallback(duration);
  const fallbackHeightXiaomi = useGradualAnimation();
  // const keyboardHeight =
  //     Platform.OS === "android" ? (isXiaomi ? fallbackHeightXiaomi : fallbackHeight) : animatedKeyboard.height;
  const keyboardHeight =
    Platform.OS === "android"
      ? fallbackHeightXiaomi
      : useAnimatedKeyboard().height;

  return keyboardHeight; // this is a shared value
}
