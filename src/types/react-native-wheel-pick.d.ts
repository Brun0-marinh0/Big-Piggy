declare module "react-native-wheel-pick" {
  import { Component } from "react";
  import { StyleProp, ViewStyle } from "react-native";

  interface PickerProps {
    style?: StyleProp<ViewStyle>;
    selectedValue?: any;
    pickerData: (string | { value: any; label: string })[];
    onValueChange: (value: any) => void;
    textColor?: string;
    textSize?: number;
    selectTextColor?: string;
    isShowSelectBackground?: boolean;
    selectBackgroundColor?: string;
    isShowSelectLine?: boolean;
    selectLineColor?: string;
    selectLineSize?: number;
    isCyclic?: boolean;
  }

  export class Picker extends Component<PickerProps> {
    getValue(): any;
  }

  interface DatePickerProps {
    style?: StyleProp<ViewStyle>;
    date?: Date;
    onDateChange: (date: Date) => void;
    minimumDate?: Date;
    maximumDate?: Date;
    mode?: "date" | "time" | "datetime";
    order?: "M-D-Y" | "D-M-Y" | "Y-M-D";
    textColor?: string;
    textSize?: number;
    isShowSelectBackground?: boolean;
    selectBackgroundColor?: string;
    isShowSelectLine?: boolean;
    selectLineColor?: string;
    selectLineSize?: number;
  }

  export class DatePicker extends Component<DatePickerProps> {}

  export function registerCustomDatePickerIOS(
    CustomDatePickerIOS: any
  ): any;
}
