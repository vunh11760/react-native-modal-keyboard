import React from "react";
import {
  Pressable,
  StyleProp,
  StyleSheet,
  Text,
  TextStyle,
} from "react-native";
import { formatPointLoyalty } from "./utils/CommonFunction";
import { useModal } from "react-native-modalfy";

type InputKeyboardCustomProps = {
  value: string;
  placeholder?: string;
  onChangeText: (value: string) => void;
  title?: string;
  style?: StyleProp<TextStyle>;
  disable?: boolean;
  placeholderTextColor?: string;
  maxLength?: number;
  multiline?: boolean;
  isNumber?: boolean;
  fontSize?: number;
  numberOfLines?: number | undefined;
};
export const InputKeyboardCustom = ({
  value,
  placeholder,
  onChangeText,
  title,
  style,
  disable = false,
  placeholderTextColor = "#C4C4C4",
  maxLength = 256,
  multiline = false,
  isNumber = false,
  fontSize = 14,
  numberOfLines,
}: InputKeyboardCustomProps) => {
  const { openModal } = useModal();
  const onOpen = () => {
    openModal("ModalKeyboard", {
      param: {
        value: value,
        placeholder: placeholder || "",
        onChangeText: onChangeText,
        title: title || "",
        maxLength: maxLength,
        multiline: multiline,
        isNumber: isNumber,
      },
    });
  };

  return (
    <Pressable
      style={[style]}
      disabled={disable}
      onPress={() => {
        onOpen();
      }}
    >
      <Text
        numberOfLines={numberOfLines}
        style={[
          styles.input,
          {
            color: value?.length > 0 ? "#3E4559" : placeholderTextColor,
            alignItems: "center",
            fontSize: fontSize,
          },
        ]}
      >
        {(isNumber ? formatPointLoyalty(value) : value) || placeholder}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  input: {
    color: "#3E4559",
    padding: 0,
    fontFamily: "HelveticaNeue",
    fontSize: 14,
  },
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    backgroundColor: "grey",
  },
  contentContainer: {
    flex: 1,
    alignItems: "center",
  },
});
