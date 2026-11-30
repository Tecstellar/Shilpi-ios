import React from 'react';
import Svg, { Path, G } from 'react-native-svg';

interface ShilpiEditVectorIconProps {
  color?: string;
  size?: number;
  dividerColor?: string;
}

export const ShilpiEditVectorIcon: React.FC<ShilpiEditVectorIconProps> = ({
  color = '#121212',
  size = 16,
  dividerColor = '#ffffff',
}) => {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      {/* Outer Box with 45-degree cutout gap */}
      <Path
        d="M 54,14
           L 26,14
           A 14,14 0 0,0 12,28
           L 12,72
           A 14,14 0 0,0 26,86
           L 72,86
           A 14,14 0 0,0 86,72
           L 86,46
           L 74,58
           L 74,72
           A 2,2 0 0,1 72,74
           L 26,74
           A 2,2 0 0,1 24,72
           L 24,28
           A 2,2 0 0,1 26,26
           L 42,26
           Z"
        fill={color}
      />

      {/* Diagonal Stylized Pencil: centered and angled at 45 degrees */}
      <G transform="translate(53, 47) rotate(45)">
        {/* Tip triangle */}
        <Path d="M -8,12 L 0,26 L 8,12 Z" fill={color} />

        {/* Tip divider curve */}
        <Path
          d="M -8,12 Q 0,17 8,12"
          stroke={dividerColor}
          strokeWidth={2.8}
          fill="none"
        />

        {/* Main Body */}
        <Path d="M -8,-14 L -8,12 L 8,12 L 8,-14 Z" fill={color} />

        {/* Cap divider curve */}
        <Path
          d="M -8,-14 Q 0,-9 8,-14"
          stroke={dividerColor}
          strokeWidth={2.8}
          fill="none"
        />

        {/* Rounded Cap */}
        <Path d="M -8,-14 A 8,8 0 0,1 8,-14 Z" fill={color} />
      </G>
    </Svg>
  );
};
