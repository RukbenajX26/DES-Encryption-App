import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import type { RoundStep } from '../lib/des';

interface BinaryDisplayProps {
  label: string;
  value: string;
  highlight?: boolean;
}

function BinaryDisplay({ label, value, highlight }: BinaryDisplayProps) {
  return (
    <View style={styles.binaryDisplay}>
      <Text style={styles.binaryLabel}>{label}</Text>
      <View
        style={[styles.binaryValue, highlight && styles.binaryValueHighlight]}
      >
        <Text style={[styles.binaryText, highlight && styles.binaryTextHighlight]}>
          {value}
        </Text>
      </View>
    </View>
  );
}

interface RoundCardProps {
  step: RoundStep;
}

export default function RoundCard({ step }: RoundCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <View style={styles.roundCard}>
      <TouchableOpacity
        style={styles.roundHeader}
        onPress={() => setExpanded(!expanded)}
      >
        <View style={styles.roundBadge}>
          <Text style={styles.badgeText}>R{String(step.round).padStart(2, '0')}</Text>
        </View>
        <Text style={styles.roundTitle}>Round {String(step.round).padStart(2, '0')}</Text>
        <Text style={styles.expandIcon}>{expanded ? '▾' : '▸'}</Text>
      </TouchableOpacity>

      {expanded && (
        <View style={styles.roundContent}>
          <View style={styles.twoColumnGrid}>
            <BinaryDisplay label="L (before)" value={step.leftBefore} />
            <BinaryDisplay label="R (before)" value={step.rightBefore} highlight />
          </View>

          <BinaryDisplay label="Expansion (E)" value={step.expanded} />
          <BinaryDisplay label="Round Key (K)" value={step.roundKey} highlight />
          <BinaryDisplay label="E(R) ⊕ K" value={step.xorResult} />
          <BinaryDisplay label="S-Box Output" value={step.sBoxOutput} highlight />
          <BinaryDisplay label="P-Box Permutation" value={step.permuted} />
          <BinaryDisplay label="f(R,K) ⊕ L" value={step.xorWithLeft} highlight />

          <View
            style={[
              styles.twoColumnGrid,
              styles.finalRow,
            ]}
          >
            <BinaryDisplay label="L (after)" value={step.leftAfter} />
            <BinaryDisplay label="R (after)" value={step.rightAfter} highlight />
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  roundCard: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 18,
    marginBottom: 12,
    borderWidth: 1.4,
    borderColor: 'rgba(255,255,255,0.68)',
    overflow: 'hidden',
    shadowColor: '#9bb4ff',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.16,
    shadowRadius: 22,
    elevation: 12,
  },
  roundHeader: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 14,
    backgroundColor: 'rgba(255,255,255,0.22)',
    borderBottomWidth: 1.2,
    borderBottomColor: 'rgba(255,255,255,0.55)',
    gap: 10,
  },
  roundBadge: {
    backgroundColor: '#1cb85e',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 12,
  },
  badgeText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  roundTitle: {
    fontSize: 15,
    fontWeight: '800',
    color: '#1f2937',
    marginRight: 'auto',
  },
  expandIcon: {
    fontSize: 16,
    color: '#2f6bff',
  },
  roundContent: {
    padding: 14,
    gap: 10,
    backgroundColor: 'rgba(255,255,255,0.18)',
  },
  twoColumnGrid: {
    flexDirection: 'row',
    gap: 10,
  },
  finalRow: {
    paddingTop: 10,
    borderTopWidth: 1.2,
    borderTopColor: 'rgba(255,255,255,0.55)',
    marginTop: 10,
  },
  binaryDisplay: {
    flex: 1,
  },
  binaryLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#4b5563',
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  binaryValue: {
    backgroundColor: 'rgba(255,255,255,0.22)',
    borderRadius: 12,
    padding: 10,
    borderWidth: 1.2,
    borderColor: 'rgba(255,255,255,0.6)',
  },
  binaryValueHighlight: {
    backgroundColor: 'rgba(232,255,243,0.7)',
    borderColor: '#b4f0d0',
  },
  binaryText: {
    fontSize: 11,
    fontFamily: 'monospace',
    color: '#1f3d9e',
    fontWeight: '600',
    lineHeight: 16,
  },
  binaryTextHighlight: {
    color: '#0f9f6e',
  },
});
