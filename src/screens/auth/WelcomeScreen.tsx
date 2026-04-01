import React from 'react';
import { View, Text, StyleSheet, Dimensions } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AuthStackParamList } from '../../types/navigation';
import Button from '../../components/ui/Button';
import { COLORS } from '../../lib/constants';
import { LinearGradient } from 'expo-linear-gradient';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Props = NativeStackScreenProps<AuthStackParamList, 'Welcome'>;

const { height } = Dimensions.get('window');

export default function WelcomeScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom + 24 }]}>
      <LinearGradient
        colors={['#1e1b4b', COLORS.bg]}
        style={StyleSheet.absoluteFill}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 0.6 }}
      />

      <View style={styles.hero}>
        <View style={styles.logoCircle}>
          <Text style={styles.logoText}>R</Text>
        </View>
        <Text style={styles.appName}>Ryzo</Text>
        <Text style={styles.tagline}>Build habits that last.{'\n'}Break the ones that don't.</Text>
      </View>

      <View style={styles.features}>
        {[
          { icon: '🔥', text: 'Track streaks & good habits' },
          { icon: '🛡️', text: 'Quit bad habits with compassion' },
          { icon: '📈', text: 'Visualize your progress' },
        ].map(f => (
          <View key={f.text} style={styles.featureRow}>
            <Text style={styles.featureIcon}>{f.icon}</Text>
            <Text style={styles.featureText}>{f.text}</Text>
          </View>
        ))}
      </View>

      <View style={styles.buttons}>
        <Button title="Get Started" onPress={() => navigation.navigate('SignUp')} />
        <Button
          title="I already have an account"
          onPress={() => navigation.navigate('SignIn')}
          variant="ghost"
          style={{ marginTop: 12 }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg, paddingHorizontal: 24 },
  hero: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12 },
  logoCircle: {
    width: 80,
    height: 80,
    borderRadius: 24,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  logoText: { color: '#fff', fontSize: 36, fontWeight: '800' },
  appName: { color: COLORS.textPrimary, fontSize: 36, fontWeight: '800', letterSpacing: -1 },
  tagline: { color: COLORS.textSecondary, fontSize: 17, textAlign: 'center', lineHeight: 26, marginTop: 4 },
  features: { gap: 12, marginBottom: 40 },
  featureRow: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  featureIcon: { fontSize: 22 },
  featureText: { color: COLORS.textSecondary, fontSize: 15 },
  buttons: { gap: 0 },
});
