import { useMemo, useState } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';

export default function HomeScreen() {
  const [principal, setPrincipal] = useState<string>('');
  const [annualRate, setAnnualRate] = useState<string>('');
  const [months, setMonths] = useState<string>('');
  const [touched, setTouched] = useState<boolean>(false);

  const { emi, totalPayment, totalInterest } = useMemo(() => {
    const P = parseFloat(principal);
    const R = parseFloat(annualRate);
    const N = parseInt(months, 10);

    if (!isFinite(P) || P <= 0 || !isFinite(R) || R < 0 || !isFinite(N) || N <= 0) {
      return { emi: 0, totalPayment: 0, totalInterest: 0 };
    }

    const monthlyRate = R / 12 / 100;
    if (monthlyRate === 0) {
      const simpleEmi = P / N;
      return {
        emi: simpleEmi,
        totalPayment: P,
        totalInterest: 0,
      };
    }

    const factor = Math.pow(1 + monthlyRate, N);
    const emiValue = (P * monthlyRate * factor) / (factor - 1);
    const totalPay = emiValue * N;
    const interest = totalPay - P;
    return { emi: emiValue, totalPayment: totalPay, totalInterest: interest };
  }, [principal, annualRate, months]);

  const showErrors = touched;
  const principalError = showErrors && (!principal || parseFloat(principal) <= 0);
  const rateError = showErrors && (annualRate === '' || parseFloat(annualRate) < 0);
  const monthsError = showErrors && (!months || parseInt(months, 10) <= 0);

  const currency = useMemo(
    () => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }),
    []
  );

  const formatted = (value: number) =>
    isFinite(value) && value > 0 ? currency.format(value) : '-';

  return (
    <ThemedView style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 16, gap: 12 }}>
        <ThemedView lightColor="#0a7ea4" darkColor="#0a7ea4" style={styles.headerCard}>
          <ThemedText style={styles.headerTitle}>EMI Calculator</ThemedText>
          <ThemedText style={styles.headerSubtitle}>Plan your loan repayments easily</ThemedText>
          <View style={styles.headerChips}>
            <View style={styles.chip}><ThemedText style={styles.chipText}>INR</ThemedText></View>
            <View style={styles.chip}><ThemedText style={styles.chipText}>Reducing balance</ThemedText></View>
          </View>
        </ThemedView>

        <ThemedView lightColor="#ffffff" darkColor="#111111" style={styles.card}>
          <ThemedText type="subtitle">Loan Details</ThemedText>

          <View style={styles.fieldGroup}>
            <ThemedText style={styles.label}>Principal (₹)</ThemedText>
            <TextInput
              placeholder="e.g. 500000"
              keyboardType="numeric"
              value={principal}
              onChangeText={setPrincipal}
              onBlur={() => setTouched(true)}
              style={[styles.input, principalError ? styles.inputError : undefined]}
            />
            {principalError ? (
              <ThemedText style={styles.errorText}>Enter a valid amount &gt; 0</ThemedText>
            ) : null}
          </View>

          <View style={styles.fieldGroup}>
            <ThemedText style={styles.label}>Annual Interest Rate (%)</ThemedText>
            <TextInput
              placeholder="e.g. 8.5"
              keyboardType="numeric"
              value={annualRate}
              onChangeText={setAnnualRate}
              onBlur={() => setTouched(true)}
              style={[styles.input, rateError ? styles.inputError : undefined]}
            />
            {rateError ? (
              <ThemedText style={styles.errorText}>Enter a valid rate ≥ 0</ThemedText>
            ) : null}
          </View>

          <View style={styles.fieldGroup}>
            <ThemedText style={styles.label}>Tenure (months)</ThemedText>
            <TextInput
              placeholder="e.g. 60"
              keyboardType="numeric"
              value={months}
              onChangeText={setMonths}
              onBlur={() => setTouched(true)}
              style={[styles.input, monthsError ? styles.inputError : undefined]}
            />
            {monthsError ? (
              <ThemedText style={styles.errorText}>Enter months &gt; 0</ThemedText>
            ) : null}
          </View>

          <Pressable
            onPress={() => setTouched(true)}
            style={({ pressed }) => [styles.button, pressed ? styles.buttonPressed : undefined]}
          >
            <ThemedText style={styles.buttonText}>Calculate</ThemedText>
          </Pressable>
        </ThemedView>

        <ThemedView lightColor="#ffffff" darkColor="#111111" style={styles.card}>
          <ThemedText type="subtitle">Results</ThemedText>
          <View style={styles.resultRow}>
            <ThemedText style={styles.resultLabel}>EMI</ThemedText>
            <ThemedText style={styles.resultValue}>{formatted(emi)}</ThemedText>
          </View>
          <View style={styles.resultRow}>
            <ThemedText style={styles.resultLabel}>Total Interest</ThemedText>
            <ThemedText style={styles.resultValue}>{formatted(totalInterest)}</ThemedText>
          </View>
          <View style={styles.resultRow}>
            <ThemedText style={styles.resultLabel}>Total Payment</ThemedText>
            <ThemedText style={styles.resultValue}>{formatted(totalPayment)}</ThemedText>
          </View>
        </ThemedView>
      </ScrollView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  headerCard: {
    borderRadius: 16,
    padding: 16,
    gap: 8,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.12,
        shadowOffset: { width: 0, height: 3 },
        shadowRadius: 10,
      },
      android: {
        elevation: 2,
      },
      default: {},
    }),
  },
  headerTitle: {
    color: '#ffffff',
    fontSize: 28,
    fontWeight: '800',
  },
  headerSubtitle: {
    color: '#e6f5fa',
  },
  headerChips: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  chip: {
    backgroundColor: '#0a6d8c',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 999,
  },
  chipText: {
    color: '#e6f5fa',
    fontSize: 12,
    fontWeight: '600',
  },
  card: {
    gap: 12,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 8,
      },
      android: {
        elevation: 2,
      },
      default: {},
    }),
  },
  fieldGroup: {
    gap: 6,
  },
  label: {
    fontSize: 14,
    opacity: 0.8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cccccc',
    paddingHorizontal: 12,
    paddingVertical: Platform.select({ ios: 12, android: 8, default: 10 }),
    borderRadius: 8,
    fontSize: 16,
    backgroundColor: '#ffffff',
  },
  inputError: {
    borderColor: '#d9534f',
  },
  errorText: {
    color: '#d9534f',
    fontSize: 12,
  },
  button: {
    backgroundColor: '#0a7ea4',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
  },
  buttonPressed: {
    opacity: 0.85,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 6,
  },
  resultLabel: {
    fontSize: 16,
    opacity: 0.9,
  },
  resultValue: {
    fontSize: 16,
    fontWeight: '600',
  },
});
