import {TouchableOpacity, Text, StyleProp, ViewStyle} from "react-native";

const buttonStyle = {
  primary: {
    backgroundColor: "230, 0, 118",
    disabledBackgroundColor: "54, 65, 83",
  },
  success: {
    backgroundColor: "88, 158, 89",
    disabledBackgroundColor: "140, 140, 140",
  },
  close: {
    backgroundColor: "100, 100, 100",
    disabledBackgroundColor: "140, 140, 140",
  }
}

export default function Button({title, onPress, styleName, style, disabled = false}: {
  title: string,
  onPress: () => void,
  styleName: keyof typeof buttonStyle,
  style?: StyleProp<ViewStyle>
  disabled?: boolean
}) {

  const bgColor = disabled ? buttonStyle[styleName].disabledBackgroundColor : buttonStyle[styleName].backgroundColor;

  return (
      <TouchableOpacity onPress={onPress} disabled={disabled} style={[{
        paddingHorizontal: 15,
        paddingVertical: 10,
        backgroundColor: `rgba(${bgColor}, .1)`,
        borderWidth: 1,
        borderColor: `rgba(${bgColor}, 1)`,
        borderRadius: 10
      }, style]}>
        <Text
            style={{color: `rgba(${bgColor}, 1)`, fontSize: 16, fontWeight: "700", textAlign: "center"}}>{title}</Text>
      </TouchableOpacity>
  );
}