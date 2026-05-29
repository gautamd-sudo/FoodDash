import React, { useEffect, useRef } from 'react';
import { Animated, ViewStyle } from 'react-native';
import { Colors } from '../../tokens';

export interface SkeletonNativeProps {
  variant?: 'circle' | 'rect' | 'text';
  width?: number | string;
  height?: number | string;
  style?: ViewStyle;
  darkMode?: boolean;
}

export const Skeleton: React.FC<SkeletonNativeProps> = ({
  variant = 'rect',
  width = '100%',
  height,
  style,
  darkMode = false,
}) => {
  const activeColors = darkMode ? Colors.dark : Colors.light;
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 0.7,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 800,
          useNativeDriver: true,
        }),
      ]),
    ).start();
  }, [opacity]);

  const getBorderRadius = () => {
    if (variant === 'circle') return 9999;
    if (variant === 'text') return 4;
    return 8;
  };

  const getStyle = (): ViewStyle => {
    return {
      width: width as any,
      height: height ? (height as any) : variant === 'text' ? 16 : 100,
      borderRadius: getBorderRadius(),
      backgroundColor: activeColors.surfaceContainerHigh,
      ...style,
    };
  };

  return <Animated.View style={[getStyle(), { opacity }]} />;
};
export default Skeleton;
