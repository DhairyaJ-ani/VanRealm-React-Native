import { View, ViewProps } from 'react-native';
import { theme } from '../constants/theme';

export function ThemedView(props: ViewProps) {
  const backgroundColor = theme.colors.background;

  return <View {...props} style={[{ backgroundColor }, props.style]} />;
}
