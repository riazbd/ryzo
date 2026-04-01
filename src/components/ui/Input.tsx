import React, { useState } from 'react';
import { View, TextInput, Text, StyleSheet, TextInputProps, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../lib/constants';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  icon?: string;
  secureToggle?: boolean;
}

export default function Input({ label, error, icon, secureToggle, style, ...rest }: InputProps) {
  const [secure, setSecure] = useState(!!rest.secureTextEntry);

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}
      <View style={[styles.inputRow, error ? styles.inputError : null]}>
        {icon && <Ionicons name={icon as any} size={18} color={COLORS.textMuted} style={styles.icon} />}
        <TextInput
          style={[styles.input, style]}
          placeholderTextColor={COLORS.textMuted}
          selectionColor={COLORS.primary}
          secureTextEntry={secure}
          {...rest}
        />
        {secureToggle && (
          <TouchableOpacity onPress={() => setSecure(s => !s)} hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}>
            <Ionicons name={secure ? 'eye-outline' : 'eye-off-outline'} size={18} color={COLORS.textMuted} />
          </TouchableOpacity>
        )}
      </View>
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: 6 },
  label: { color: COLORS.textSecondary, fontSize: 13, fontWeight: '500' },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.card,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: COLORS.muted,
    paddingHorizontal: 14,
    height: 52,
    gap: 10,
  },
  inputError: { borderColor: COLORS.rose },
  icon: {},
  input: { flex: 1, color: COLORS.textPrimary, fontSize: 15 },
  errorText: { color: COLORS.rose, fontSize: 12 },
});
