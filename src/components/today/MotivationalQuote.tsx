import React, { useMemo } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { FALLBACK_QUOTES } from '../../config/quotes';
import { COLORS } from '../../lib/constants';
import { getDay } from 'date-fns';

export default function MotivationalQuote() {
  const quote = useMemo(() => {
    const idx = getDay(new Date()) % FALLBACK_QUOTES.length;
    return FALLBACK_QUOTES[idx];
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.quote}>"{quote.text}"</Text>
      <Text style={styles.author}>— {quote.author}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.primary + '15',
    borderRadius: 12,
    padding: 14,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.primary,
    gap: 6,
  },
  quote: { color: COLORS.textPrimary, fontSize: 13, lineHeight: 20, fontStyle: 'italic' },
  author: { color: COLORS.textMuted, fontSize: 11 },
});
