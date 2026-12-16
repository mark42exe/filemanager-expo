import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, TextInput, Modal, Pressable, Image } from 'react-native';
import LinearGradient from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import * as Haptics from 'expo-haptics';
import { Colors, Typography, Spacing, BorderRadius, GlassStyle, Motion, Feel } from '../theme';

interface GlassCircleProps {
  children: React.ReactNode;
  onPress: () => void;
  tint?: string;
  size?: number;
}

export const GlassCircle = ({ children, onPress, tint, size = 44 }: GlassCircleProps) => {
  const handlePress = () => {
    Haptics.impactAsync(Feel.Tap);
    onPress();
  };

  return (
    <Pressable
      onPress={handlePress}
      style={[
        styles.glassCircle,
        { width: size, height: size },
        tint && { backgroundColor: tint },
      ]}
    >
      {children}
    </Pressable>
  );
};

interface GlassPillProps {
  children: React.ReactNode;
  onPress: () => void;
  tint?: string;
  enabled?: boolean;
  style?: any;
}

export const GlassPill = ({ children, onPress, tint, enabled = true, style }: GlassPillProps) => {
  const handlePress = () => {
    if (enabled) {
      Haptics.impactAsync(Feel.Tap);
      onPress();
    }
  };

  const backgroundColor = tint
    ? tint + 'E6'
    : Colors.light.glassFrost;

  const textColor = tint
    ? (tint === Colors.Lemon ? '#000000' : '#FFFFFF')
    : Colors.light.ink;

  return (
    <Pressable
      onPress={handlePress}
      disabled={!enabled}
      style={[
        styles.glassPill,
        { backgroundColor },
        style,
      ]}
    >
      <Text style={[Typography.BodyStrong, { color: textColor }]}>{children}</Text>
    </Pressable>
  );
};

interface GlassChipProps {
  children: React.ReactNode;
  onPress: () => void;
  selected?: boolean;
  tint?: string;
}

export const GlassChip = ({ children, onPress, selected = false, tint }: GlassChipProps) => {
  const handlePress = () => {
    Haptics.impactAsync(Feel.Tick);
    onPress();
  };

  const backgroundColor = selected
    ? (tint || Colors.Candy.Sky) + 'E6'
    : Colors.light.glass;

  const textColor = selected
    ? '#FFFFFF'
    : Colors.light.ink;

  return (
    <Pressable
      onPress={handlePress}
      style={[
        styles.glassChip,
        { backgroundColor },
      ]}
    >
      <Text style={[Typography.Label, { color: textColor }]}>{children}</Text>
    </Pressable>
  );
};

interface GlassCardProps {
  children: React.ReactNode;
  style?: any;
}

export const GlassCard = ({ children, style }: GlassCardProps) => {
  return (
    <BlurView intensity={80} style={styles.glassCardContainer}>
      <LinearGradient
        colors={['rgba(255,255,255,0.3)', 'rgba(255,255,255,0.1)']}
        style={styles.glassCard}
      >
        {children}
      </LinearGradient>
    </BlurView>
  );
};

interface GlassBackButtonProps {
  onPress: () => void;
}

export const GlassBackButton = ({ onPress }: GlassBackButtonProps) => {
  return (
    <GlassCircle onPress={onPress} size={44}>
      <Text style={{ fontSize: 24, color: Colors.light.ink }}>←</Text>
    </GlassCircle>
  );
};

interface OutlinedFileCardProps {
  name: string;
  size: string;
  date: string;
  icon: React.ReactNode;
  onPress: () => void;
  onLongPress?: () => void;
  selected?: boolean;
}

export const OutlinedFileCard = ({
  name,
  size,
  date,
  icon,
  onPress,
  onLongPress,
  selected = false,
}: OutlinedFileCardProps) => {
  return (
    <Pressable
      onPress={onPress}
      onLongPress={onLongPress}
      style={[
        styles.outlinedFileCard,
        selected && styles.selectedCard,
      ]}
    >
      <View style={styles.fileCardContent}>
        <View style={styles.iconContainer}>{icon}</View>
        <View style={styles.fileInfo}>
          <Text style={Typography.BodyStrong} numberOfLines={1}>{name}</Text>
          <View style={styles.metaRow}>
            <Text style={[Typography.Caption, { color: Colors.light.inkSoft }]}>{size}</Text>
            <Text style={[Typography.Caption, { color: Colors.light.inkFaint }]}>·</Text>
            <Text style={[Typography.Caption, { color: Colors.light.inkSoft }]}>{date}</Text>
          </View>
        </View>
        <Text style={[Typography.Body, { color: Colors.light.inkFaint }]}>→</Text>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  glassCircle: {
    borderRadius: BorderRadius.pill,
    backgroundColor: Colors.light.glass,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  glassPill: {
    borderRadius: BorderRadius.pill,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 44,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  glassChip: {
    borderRadius: BorderRadius.pill,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.xs,
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: 32,
  },
  glassCardContainer: {
    borderRadius: BorderRadius.xl,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },
  glassCard: {
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
  },
  outlinedFileCard: {
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.light.glass,
    borderWidth: 1,
    borderColor: Colors.light.separator,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  selectedCard: {
    borderColor: Colors.Candy.Sky,
    borderWidth: 2,
    backgroundColor: Colors.Candy.Sky + '1A',
  },
  fileCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  iconContainer: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.lg,
  },
  fileInfo: {
    flex: 1,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
});

export const washPanel = (style: any = {}) => ({
  ...style,
  backgroundColor: Colors.light.glassFrost,
  borderRadius: BorderRadius.lg,
  shadowColor: '#000',
  shadowOffset: { width: 0, height: 2 },
  shadowOpacity: 0.1,
  shadowRadius: 8,
  elevation: 4,
});