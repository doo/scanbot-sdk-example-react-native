import {DefaultTheme, Theme} from '@react-navigation/native';

export const COLORS = {
  SCANBOT_RED: '#c8193c',
  NEAR_WHITE: '#fafafa',
  LIGHT_GRAY: '#f5f5f5',
};

export const ScanbotTheme: Theme = {
  ...DefaultTheme,
  dark: false,
  colors: {
    primary: COLORS.NEAR_WHITE,
    background: COLORS.NEAR_WHITE,
    card: COLORS.SCANBOT_RED,
    text: COLORS.NEAR_WHITE,
    border: COLORS.NEAR_WHITE,
    notification: COLORS.NEAR_WHITE,
  },
};
