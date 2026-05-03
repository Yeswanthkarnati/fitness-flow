import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../utils/constants';

interface Props {
  currentStep: number; // 0-indexed
  totalSteps: number;
}

const ProgressBar: React.FC<Props> = ({ currentStep, totalSteps }) => {
  const animWidth = useRef(new Animated.Value(0)).current;

  const displayStep = currentStep + 1;
  const isSummary = displayStep === totalSteps;

  useEffect(() => {
    const pct = totalSteps > 1 ? currentStep / (totalSteps - 1) : 1;
    Animated.spring(animWidth, {
      toValue: pct,
      useNativeDriver: false,
      bounciness: 4,
    }).start();
  }, [currentStep, totalSteps, animWidth]);

  return (
    <View style={styles.container}>
      <View style={styles.labelRow}>
        <Text style={styles.stepLabel}>
          {isSummary ? 'Summary' : `Step ${displayStep} of ${totalSteps - 1}`}
        </Text>
        <Text style={styles.pctLabel}>
          {Math.round((currentStep / (totalSteps - 1)) * 100)}%
        </Text>
      </View>
      <View style={styles.track}>
        <Animated.View
          style={[
            styles.fill,
            {
              width: animWidth.interpolate({
                inputRange: [0, 1],
                outputRange: ['0%', '100%'],
              }),
            },
          ]}
        />
      </View>
      <View style={styles.dotsRow}>
        {Array.from({ length: totalSteps }).map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              i <= currentStep && styles.dotActive,
              i === currentStep && styles.dotCurrent,
            ]}
          />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 24,
    paddingTop: 12,
    paddingBottom: 8,
    backgroundColor: COLORS.background,
  },
  labelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  stepLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.textSecondary,
  },
  pctLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.primary,
  },
  track: {
    height: 8,
    backgroundColor: COLORS.primaryLight,
    borderRadius: 4,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    backgroundColor: COLORS.primary,
    borderRadius: 4,
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 2,
    marginTop: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.primaryLight,
  },
  dotActive: {
    backgroundColor: COLORS.primaryDark,
  },
  dotCurrent: {
    width: 20,
    backgroundColor: COLORS.primary,
  },
});

export default ProgressBar;
