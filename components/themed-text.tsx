import { Text, TextProps, TextStyle } from 'react-native';
import { theme } from '../constants/theme';

export function ThemedText(props: TextProps & { type?: 'default' | 'defaultSemiBold' | 'title' | 'subtitle' }) {
  let color = theme.colors.text;
  let fontSize = theme.typography.size.md;
  let fontWeight: TextStyle['fontWeight'] = theme.typography.weight.regular;
  
  if (props.type === 'defaultSemiBold') {
    fontWeight = theme.typography.weight.semibold;
  } else if (props.type === 'title') {
    fontSize = theme.typography.size.xxl;
    fontWeight = theme.typography.weight.bold;
  } else if (props.type === 'subtitle') {
    fontSize = theme.typography.size.sm;
    color = theme.colors.textSecondary;
  }

  return <Text {...props} style={[{ color, fontSize, fontWeight }, props.style]} />;
}
