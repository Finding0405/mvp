import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { theme } from '@styles/theme';

interface IProps {
  containerStyle?: any;
  indicatorColor?: string;
  // size one of [small, large]
  indicatorSize?: 'small' | 'large';
}

export function LoadingStateComponent(props: IProps) {
  const { containerStyle, indicatorColor, indicatorSize } = props;
  return (
    <View style={containerStyle ? { ...styles.loader, ...containerStyle } : styles.loader}>
      <ActivityIndicator
        size={indicatorSize ? indicatorSize : 'large'}
        color={indicatorColor ? indicatorColor : theme.colors.grayTwo}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    alignContent: 'center',
    justifyContent: 'center',
  },
});
