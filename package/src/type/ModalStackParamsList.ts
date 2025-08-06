export interface ModalKeyboardParams {
  onChangeText: (value: string) => void;
  value: string;
  placeholder: string;
  title: string;
  maxLength?: number;
  multiline?: boolean;
  isNumber?: boolean;
}

export interface ModalStackParams {
  ModalKeyboard: {
    param?: ModalKeyboardParams;
  };
}
