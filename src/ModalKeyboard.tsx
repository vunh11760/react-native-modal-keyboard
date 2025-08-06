import React, { useState } from "react";
import {
  Keyboard,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { ModalComponentProp } from "react-native-modalfy";
import Animated, { useAnimatedStyle } from "react-native-reanimated";
import Ionicons from "react-native-vector-icons/Ionicons";
import { useCrossPlatformKeyboardSharedValue } from "./hooks/useCrossPlatformKeyboardSharedValue";
import { ModalStackParams } from "./type/ModalStackParamsList";
import Colors from "./styles/BaseColors";
import { ModalKeyboardTheme } from "./Theme";
type ModalReasonProps = ModalComponentProp<
  ModalStackParams,
  void,
  "ModalKeyboard"
>;

export const ModalKeyboard = ({
  modal: { closeModal, getParam },
}: ModalReasonProps) => {
  const themeConfig = ModalKeyboardTheme.getTheme();

  const keyboardHeight = useCrossPlatformKeyboardSharedValue();
  const animatedStyle = useAnimatedStyle(() => ({
    height: keyboardHeight.value,
  }));
  const {
    onChangeText,
    placeholder = "Nhập thông tin",
    value = "",
    title = "",
    maxLength = 0,
    multiline = false,
    isNumber = false,
  } = getParam("param") || {};
  const [currentValue, setCurrentValue] = useState(value);

  const handleCloseModal = () => {
    Keyboard.dismiss();
    closeModal("ModalKeyboard");
  };

  return (
    <Animated.View style={[styles.container]}>
      <View
        style={{ marginVertical: 4, minHeight: 25, justifyContent: "center" }}
      >
        {title && (
          <Text style={styles.title}>
            {title}
            <Text style={{ fontSize: 12, color: Colors.colors_gray_500 }}>
              {maxLength > 0 ? " (Tối đa " + maxLength + " kí tự)" : ""}
            </Text>
          </Text>
        )}
        <TouchableOpacity
          style={{ position: "absolute", right: 10 }}
          onPress={handleCloseModal}
        >
          <Ionicons name={"close"} size={25} style={styles.iconClose} />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.inputContainer}>
          <TextInput
            maxLength={maxLength || 500}
            removeClippedSubviews={false}
            style={styles.input}
            multiline={multiline}
            value={currentValue}
            autoFocus
            placeholder={placeholder}
            onSubmitEditing={() => {
              onChangeText && onChangeText(currentValue);
              handleCloseModal();
            }}
            onChangeText={(txt) => {
              if (txt !== "")
                if (isNumber) {
                  let reg = /^\d+$/;
                  if (reg?.test(txt)) {
                    setCurrentValue(txt.replace(/[^0-9]/g, ""));
                  }
                } else {
                  setCurrentValue(txt);
                }
              else {
                setCurrentValue("");
              }
            }}
            keyboardType={isNumber ? "number-pad" : "default"}
          />
          {currentValue.length > 0 && (
            <TouchableOpacity
              hitSlop={10}
              onPress={() => {
                setCurrentValue("");
              }}
              style={styles.clearButton}
            >
              <Ionicons
                name={"close-circle-outline"}
                size={20}
                style={{ color: Colors.colors_gray_600 }}
              />
            </TouchableOpacity>
          )}
          <View style={{ flexDirection: "row", justifyContent: "flex-end" }}>
            <Text
              style={[
                {
                  color: Colors.colors_gray_700,
                  fontSize: 12,
                  fontFamily: "HelveticaNeue",
                },
              ]}
            >
              {currentValue?.trim()?.length}/{maxLength}
            </Text>
          </View>
        </View>
        <View style={{ justifyContent: "flex-end" }}>
          <TouchableOpacity
            disabled={currentValue.length <= 0}
            onPress={() => {
              handleCloseModal();
              onChangeText && onChangeText(currentValue);
            }}
            style={styles.buttonSend}
          >
            <Ionicons
              name={"send"}
              size={25}
              style={{
                color:
                  currentValue?.trim().length > 0
                    ? themeConfig.primaryColor
                    : Colors.colors_gray_400,
                marginRight: 3,
              }}
            />
          </TouchableOpacity>
        </View>
      </View>
      <Animated.View
        style={[{ backgroundColor: Colors.colors_base_white }, animatedStyle]}
      ></Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    backgroundColor: "#fff",
  },
  title: {
    paddingHorizontal: 10,
    marginTop: 4,
    fontSize: 16,
    fontFamily: "HelveticaNeue-Medium",
  },
  input: {
    maxHeight: 100,
    color: Colors.colors_base_black,
    padding: 0,
    paddingBottom: 0,
    paddingTop: 0,
    marginRight: 6,
  },
  buttonSend: {
    width: 40,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
  },
  inputContainer: {
    flex: 1,
    marginRight: 10,
    paddingVertical: 10,
    backgroundColor: Colors.colors_gray_100,
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingRight: 16,
  },
  content: {
    flexDirection: "row",
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  clearButton: {
    position: "absolute",
    top: 6,
    right: 4,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  iconClose: {
    color: Colors.colors_gray_600,
  },
});
