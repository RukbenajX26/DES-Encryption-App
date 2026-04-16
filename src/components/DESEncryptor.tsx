import React, { useState, useCallback, useMemo, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  Alert,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  Animated,
  Dimensions,
  Easing,
} from 'react-native';
import Clipboard from '@react-native-clipboard/clipboard';

import { desEncrypt, desDecrypt, isValidHexKey, isValidHex, getDecryptedText } from '../lib/des';
import type { DESSteps } from '../lib/des';
import RoundCard from './RoundCard.tsx';

type Mode = 'encrypt' | 'decrypt';
type Theme = 'dark' | 'light';

const themes = {
  dark: {
    background: '#060b16',
    panel: 'rgba(255,255,255,0.06)',
    card: 'rgba(255,255,255,0.10)',
    border: 'rgba(255,255,255,0.22)',
    text: '#e8eefc',
    subtext: '#9fb4d6',
    highlight: '#38bdf8',
    accent: '#c084fc',
  },
  light: {
    background: '#e9f0ff',
    panel: 'rgba(255,255,255,0.22)',
    card: 'rgba(255,255,255,0.28)',
    border: 'rgba(255,255,255,0.45)',
    text: '#1f2937',
    subtext: '#5f6a86',
    highlight: '#3b5bfe',
    accent: '#2f6bff',
  },
};

// Animated Blob Component
function AnimatedBlob({ style, color }: { style: any; color: string }) {
  return (
    <Animated.View
      style={[
        styles.blob,
        { backgroundColor: color },
        style,
      ]}
    />
  );
}

export default function DESEncryptor() {
  const [mode, setMode] = useState<Mode>('encrypt');
  const [theme, setTheme] = useState<Theme>('light');
  const [inputText, setInputText] = useState('');
  const [key, setKey] = useState('');
  const [result, setResult] = useState<DESSteps | null>(null);
  const [loading, setLoading] = useState(false);
  const [showDetails, setShowDetails] = useState(false);
  const [copied, setCopied] = useState(false);
  const [converterText, setConverterText] = useState('');
  const themeColors = themes[theme];
  const blobColors = theme === 'light'
    ? ['#4fd1c5', '#60a5fa', '#a78bfa', '#67e8f9', '#38bdf8']
    : ['#10b981', '#0ea5e9', '#6366f1', '#14b8a6', '#22d3ee'];
  // Animated values for blobs
  const blob1Y = useMemo(() => new Animated.Value(0), []);
  const blob2Y = useMemo(() => new Animated.Value(0), []);
  const blob3Y = useMemo(() => new Animated.Value(0), []);
  const blob4Y = useMemo(() => new Animated.Value(0), []);
  const blob5Y = useMemo(() => new Animated.Value(0), []);
  const lineAnim = useMemo(() => new Animated.Value(0), []);
  const lineAnim2 = useMemo(() => new Animated.Value(0), []);
  const circuitAnim = useMemo(() => new Animated.Value(0), []);
  const codeRain = useMemo(() => new Animated.Value(0), []);
  const codeRain2 = useMemo(() => new Animated.Value(0), []);
  const ringAnim = useMemo(() => new Animated.Value(0), []);
  const shieldPulse = useMemo(() => new Animated.Value(1), []);
  const particles = useMemo(
    () =>
      Array.from({ length: 42 }, () => ({
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        size: Math.random() * 2 + 1,
        opacity: Math.random() * 0.5 + 0.25,
      })),
    []
  );
  const binaryMesh = useMemo(
    () =>
      Array.from({ length: 28 }, () =>
        Array.from({ length: 32 }, () => (Math.random() > 0.5 ? '1' : '0')).join('')
      ),
    []
  );
  const binaryAnim = useMemo(() => new Animated.Value(0), []);
  const codeStreams = useMemo(
    () =>
      Array.from({ length: 6 }, () =>
        Array.from({ length: 28 }, () => (Math.random() > 0.5 ? '1' : '0')).join('')
      ),
    []
  );

  // Animation effect
  useEffect(() => {
    const animateBlob = (animValue: Animated.Value, duration: number, delay: number) => {
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(animValue, {
            toValue: 30,
            duration: duration,
            useNativeDriver: true,
          }),
          Animated.timing(animValue, {
            toValue: -30,
            duration: duration,
            useNativeDriver: true,
          }),
        ])
      ).start();
    };

    animateBlob(blob1Y, 8000, 0);
    animateBlob(blob2Y, 10000, 1000);
    animateBlob(blob3Y, 12000, 2000);
    animateBlob(blob4Y, 9000, 1500);
    animateBlob(blob5Y, 11000, 500);

    const animateLines = (animValue: Animated.Value, delay: number) => {
      const width = Dimensions.get('window').width * 1.4;
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(animValue, {
            toValue: width,
            duration: 6500,
            useNativeDriver: true,
          }),
          Animated.timing(animValue, {
            toValue: -width,
            duration: 0,
            useNativeDriver: true,
          }),
        ])
      ).start();
    };

    animateLines(lineAnim, 0);
    animateLines(lineAnim2, 1200);
    const screenH = Dimensions.get('window').height * 1.2;
    Animated.loop(
      Animated.timing(circuitAnim, {
        toValue: 1,
        duration: 9000,
        useNativeDriver: true,
      })
    ).start();
    const rainDistance = Dimensions.get('window').height * 1.4;
    const startRain = (anim: Animated.Value, delay: number, duration: number) => {
      Animated.loop(
        Animated.sequence([
          Animated.delay(delay),
          Animated.timing(anim, {
            toValue: 1,
            duration,
            useNativeDriver: true,
          }),
          Animated.timing(anim, { toValue: 0, duration: 0, useNativeDriver: true }),
        ])
      ).start();
    };
    startRain(codeRain, 0, 7500);
    startRain(codeRain2, 900, 8200);
    Animated.loop(
      Animated.timing(ringAnim, {
        toValue: 1,
        duration: 14000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();
    Animated.loop(
      Animated.sequence([
        Animated.timing(shieldPulse, {
          toValue: 1.1,
          duration: 1600,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(shieldPulse, {
          toValue: 1,
          duration: 1600,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    ).start();
    Animated.loop(
      Animated.sequence([
        Animated.timing(binaryAnim, {
          toValue: 1,
          duration: 5200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
        Animated.timing(binaryAnim, {
          toValue: 0,
          duration: 5200,
          easing: Easing.inOut(Easing.sin),
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [blob1Y, blob2Y, blob3Y, blob4Y, blob5Y, circuitAnim, lineAnim, lineAnim2, codeRain, codeRain2, ringAnim]);

  // Convert text to hex key
  const textToHex = (text: string) => {
    return text
      .split('')
      .slice(0, 8)
      .map((ch) => ch.charCodeAt(0).toString(16).padStart(2, '0').toUpperCase())
      .join('');
  };

  const converterHex = useMemo(() => {
    if (!converterText) return '';
    return textToHex(converterText).padEnd(16, '0');
  }, [converterText]);

  const handleProcess = useCallback(() => {
    if (!inputText.trim()) {
      Alert.alert(
        'Invalid Input',
        mode === 'encrypt' ? 'Enter plain text' : 'Enter ciphertext hex'
      );
      return;
    }
    if (!isValidHexKey(key)) {
      Alert.alert('Invalid Key', 'Enter a valid 16-char hex key (64-bit)');
      return;
    }
    if (mode === 'decrypt' && !isValidHex(inputText)) {
      Alert.alert('Invalid Ciphertext', 'Enter valid 16-char hex ciphertext');
      return;
    }

    setLoading(true);
    setResult(null);
    setTimeout(() => {
      const steps =
        mode === 'encrypt'
          ? desEncrypt(inputText, key)
          : desDecrypt(inputText, key);
      setResult(steps);
      setLoading(false);
    }, 800);
  }, [inputText, key, mode]);

  const handleClear = useCallback(() => {
    setInputText('');
    setKey('');
    setResult(null);
    setCopied(false);
    setShowDetails(false);
    setConverterText('');
  }, []);

  const handleCopyResult = useCallback(() => {
    if (result) {
      try {
        let valueToCopy = result.cipherTextHex;
        if (mode === 'decrypt') {
          valueToCopy = getDecryptedText(result.cipherTextBinary);
        }
        Clipboard.setString(valueToCopy);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
        Alert.alert('✓ Copied to clipboard!', valueToCopy);
      } catch (error) {
        Alert.alert('Error', 'Failed to copy to clipboard');
      }
    }
  }, [result, mode]);

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={[styles.container, { backgroundColor: themeColors.background }]}
    >
      {/* Animated Background */}
      <View style={[styles.animatedBg, { backgroundColor: themeColors.background }]}>        
        <AnimatedBlob style={{ transform: [{ translateY: blob1Y }], left: '10%', top: '10%' }} color={blobColors[0]} />
        <AnimatedBlob style={{ transform: [{ translateY: blob2Y }], right: '15%', top: '40%' }} color={blobColors[1]} />
        <AnimatedBlob style={{ transform: [{ translateY: blob3Y }], left: '20%', bottom: '20%' }} color={blobColors[2]} />
        <AnimatedBlob style={{ transform: [{ translateY: blob4Y }], right: '10%', bottom: '30%' }} color={blobColors[3]} />
        <AnimatedBlob style={{ transform: [{ translateY: blob5Y }], left: '50%', top: '50%' }} color={blobColors[4]} />
        {particles.map((p, idx) => (
          <View
            key={`p-${idx}`}
            style={[
              styles.particle,
              {
                top: p.top,
                left: p.left,
                width: p.size,
                height: p.size,
                opacity: p.opacity,
                backgroundColor: theme === 'light' ? 'rgba(0,180,255,0.45)' : 'rgba(0,255,220,0.65)',
              },
            ]}
          />
        ))}
        <Animated.View
          style={[
            styles.binaryMesh,
            {
          transform: [
            {
              translateY: binaryAnim.interpolate({
                inputRange: [0, 1],
                outputRange: [-40, 40],
              }),
            },
          ],
        },
      ]}
          pointerEvents="none"
        >
          {binaryMesh.map((row, idx) => (
            <Text
              key={`mesh-${idx}`}
              style={[
                styles.binaryRow,
                {
                  color: theme === 'light' ? 'rgba(0,90,180,0.18)' : 'rgba(0,255,190,0.22)',
                },
              ]}
            >
              {row}
            </Text>
          ))}
        </Animated.View>
        <Animated.View style={[styles.cyberLine, { transform: [{ translateX: lineAnim }] }]} />
        <Animated.View style={[styles.cyberLine, { transform: [{ translateX: lineAnim2 }], top: '30%' }]} />
        <Animated.View
          style={[
            styles.streak,
            {
              backgroundColor: theme === 'light' ? 'rgba(0,180,255,0.28)' : 'rgba(0,255,200,0.35)',
              transform: [{ translateX: lineAnim }, { rotate: '-8deg' }],
            },
          ]}
        />
        <Animated.View
          style={[
            styles.streak,
            {
              backgroundColor: theme === 'light' ? 'rgba(99,102,241,0.25)' : 'rgba(20,184,166,0.32)',
              top: '70%',
              transform: [{ translateX: lineAnim2 }, { rotate: '7deg' }],
            },
          ]}
        />
        <Animated.View
          style={[
            styles.shieldWatermark,
            {
              opacity: theme === 'light' ? 0.12 : 0.18,
              transform: [{ scale: shieldPulse }],
            },
          ]}
        >
          <View
            style={[
              styles.lockEmblem,
              {
                borderColor: theme === 'light' ? 'rgba(0,180,255,0.4)' : 'rgba(0,255,200,0.45)',
                shadowColor: theme === 'light' ? 'rgba(0,180,255,0.35)' : 'rgba(0,255,200,0.4)',
              },
            ]}
          >
            <View
              style={[
                styles.lockShackle,
                { borderColor: theme === 'light' ? '#5fd8ff' : '#4bf3d4' },
              ]}
            />
            <View
              style={[
                styles.lockBody,
                { borderColor: theme === 'light' ? '#5fd8ff' : '#4bf3d4' },
              ]}
            >
              <View
                style={[
                  styles.lockKeyholeCircle,
                  { borderColor: theme === 'light' ? '#5fd8ff' : '#4bf3d4' },
                ]}
              />
              <View
                style={[
                  styles.lockKeyholeStem,
                  { backgroundColor: theme === 'light' ? '#5fd8ff' : '#4bf3d4' },
                ]}
              />
            </View>
          </View>
          <Text style={styles.shieldText}>DES LOCK</Text>
        </Animated.View>
        {/* Rotating cipher rings */}
        <Animated.View
          style={[
            styles.ring,
            {
              borderColor: theme === 'light' ? 'rgba(0,180,255,0.35)' : 'rgba(0,255,170,0.35)',
              transform: [
                { rotate: ringAnim.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] }) },
              ],
            },
          ]}
        />
        <Animated.View
          style={[
            styles.ringInner,
            {
              borderColor: theme === 'light' ? 'rgba(99,102,241,0.35)' : 'rgba(20,184,166,0.38)',
              transform: [
                { rotate: ringAnim.interpolate({ inputRange: [0, 1], outputRange: ['360deg', '0deg'] }) },
              ],
            },
          ]}
        />
        {['5%', '25%', '45%', '65%', '85%'].map((left, idx) => {
          const translateY = circuitAnim.interpolate({
            inputRange: [0, 1],
            outputRange: [-Dimensions.get('window').height * 0.6, Dimensions.get('window').height * 0.6],
          });
          return (
            <Animated.View
              key={left + idx}
              style={[
                styles.circuitLine,
                {
                  left,
                  backgroundColor: theme === 'light' ? 'rgba(0,180,255,0.18)' : 'rgba(0,255,170,0.22)',
                  shadowColor: theme === 'light' ? 'rgba(0,180,255,0.35)' : 'rgba(0,255,170,0.45)',
                  transform: [{ translateY }],
                },
              ]}
            />
          );
        })}
        {[codeRain, codeRain2].map((anim, i) => {
          const translateY = anim.interpolate({
            inputRange: [0, 1],
            outputRange: [-Dimensions.get('window').height * 0.7, Dimensions.get('window').height * 0.7],
          });
          return (
            <Animated.View
              key={`code-${i}`}
              style={[
                styles.codeRainLayer,
                {
                  transform: [{ translateY }],
                  opacity: theme === 'light' ? 0.25 : 0.32,
                },
              ]}
            >
              {codeStreams.map((stream, idx) => (
                <Text
                  key={`stream-${i}-${idx}`}
                  style={[
                    styles.codeStreamText,
                    {
                      color: theme === 'light' ? 'rgba(0,110,200,0.45)' : 'rgba(0,255,170,0.55)',
                    },
                  ]}
                >
                  {stream}
                </Text>
              ))}
            </Animated.View>
          );
        })}
      </View>

      <View style={styles.themeIconContainer}>
        <TouchableOpacity
          style={[
            styles.themeIconButton,
            theme === 'dark'
              ? { backgroundColor: 'rgba(31, 41, 55, 0.8)', borderColor: 'rgba(148,163,184,0.7)' }
              : { backgroundColor: 'rgba(255, 255, 255, 0.88)', borderColor: 'rgba(148,163,184,0.6)' },
          ]}
          onPress={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        >
          <Text style={[styles.themeIconText, { color: theme === 'dark' ? '#f8fafc' : '#1e293b' }]}>
            {theme === 'dark' ? '☀️' : '🌙'}
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={[styles.badge, { backgroundColor: '#e7eeff', color: '#3b5bfe' }]}>DES CIPHER</Text>
          <View style={styles.titleRow}>
            <Text
              style={[
                styles.title,
                {
                  color: '#1f2937',
                  marginLeft: 0,
                  letterSpacing: 0.16,
                },
              ]}
            >
              DES Encryption
            </Text>
          </View>
          <Text style={[styles.subtitle, { color: '#5f6a86' }]}>
            Data Encryption Standard -- 64-bit block cipher
          </Text>
        </View>

        {/* Mode Toggle */}
        <View style={[styles.modeToggleRow, styles.sectionCard]}>
          <View style={styles.modeToggle}>
            <TouchableOpacity
              style={[
                styles.modeButton,
                mode === 'encrypt'
                  ? [styles.modeButtonActive, { backgroundColor: '#1cb85e' }]
                  : { backgroundColor: 'rgba(255,255,255,0.55)' },
              ]}
              onPress={() => {
                setMode('encrypt');
                setResult(null);
                setInputText('');
                setConverterText('');
              }}
            >
              <Text
                style={[
                styles.modeButtonText,
                mode === 'encrypt' && styles.modeButtonTextActive,
              ]}
              >
                🔐 Encrypt
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.modeButton,
                mode === 'decrypt'
                  ? [styles.modeButtonActive, { backgroundColor: '#2f6bff' }]
                  : { backgroundColor: 'rgba(255,255,255,0.55)' },
              ]}
              onPress={() => {
                setMode('decrypt');
                setResult(null);
                setInputText('');
                setConverterText('');
              }}
            >
              <Text
                style={[
                styles.modeButtonText,
                mode === 'decrypt' && styles.modeButtonTextActive,
              ]}
              >
                🛡 Decrypt
              </Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Input Section */}
        <View style={[styles.sectionCard, styles.inputSection, styles.glassPanel, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
          <Text style={[styles.label, { color: themeColors.text }]}>
            {mode === 'encrypt' ? '📄 Plain Text' : '📄 Ciphertext (Hex)'}
          </Text>
          <TextInput
            style={[styles.input, { backgroundColor: themeColors.panel, color: themeColors.text, borderColor: themeColors.border }]}
            value={inputText}
            onChangeText={(text) => {
              if (mode === 'decrypt') {
                setInputText(
                  text.replace(/[^0-9A-Fa-f]/g, '').slice(0, 16)
                );
              } else {
                setInputText(text);
              }
            }}
            placeholder={
              mode === 'encrypt'
                ? 'Enter text to encrypt...'
                : 'Enter 16-char hex ciphertext...'
            }
            maxLength={mode === 'encrypt' ? 8 : 16}
            placeholderTextColor="#a5b2cc"
          />
          <Text style={styles.helperText}>
            {mode === 'encrypt'
              ? 'Max 8 characters (64-bit block)'
              : '16 hex characters (64-bit block)'}
          </Text>
        </View>

        {/* Key Section */}
        <View style={[styles.sectionCard, styles.inputSection, styles.glassPanel, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
          <Text style={[styles.label, { color: themeColors.text }]}>🔑 64-bit Key (Hex)</Text>
          <TextInput
            style={[styles.input, { backgroundColor: themeColors.panel, color: themeColors.text, borderColor: themeColors.border }]}
            value={key}
            onChangeText={(text) =>
              setKey(text.replace(/[^0-9A-Fa-f]/g, '').slice(0, 16))
            }
            placeholder="Enter 16-char hex key..."
            maxLength={16}
            placeholderTextColor="#a5b2cc"
          />
          <Text style={[styles.helperText, { color: themeColors.subtext }] }>
            Must be exactly 16 hexadecimal characters
          </Text>
        </View>

        {/* Text to Hex Converter Section */}
        <View style={[styles.sectionCard, styles.converterSection, styles.glassPanel, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
          <Text style={[styles.converterLabel, { color: themeColors.text }]}>⇄ Text -> 64-bit Key (Hex) Converter</Text>
          <TextInput
            style={[styles.input, { backgroundColor: themeColors.panel, color: themeColors.text, borderColor: themeColors.border }]}
            value={converterText}
            onChangeText={(text) => setConverterText(text.slice(0, 8))}
            placeholder="Type text to convert to hex key..."
            maxLength={8}
            placeholderTextColor="#a5b2cc"
          />
          <Text style={styles.helperText}>
            Each character -> 2 hex digits (ASCII). Max 8 chars = 16 hex = 64 bits.
          </Text>
          {converterHex && (
            <View style={[styles.converterResult, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
              <Text style={styles.converterResultLabel}>Generated Hex Key:</Text>
              <Text style={styles.converterResultValue}>{converterHex}</Text>
              <TouchableOpacity
                style={styles.useKeyButton}
                onPress={() => setKey(converterHex)}
              >
                <Text style={styles.useKeyButtonText}>✓ Use This Key</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Action Buttons */}
        <View style={[styles.sectionCard, styles.glassPanel, styles.buttonGroup]}>
          <TouchableOpacity
            style={[
              styles.processButton,
              mode === 'encrypt'
                ? { backgroundColor: '#1cb85e', shadowColor: '#1cb85e' }
                : { backgroundColor: '#2f6bff', shadowColor: '#2f6bff' },
            ]}
            onPress={handleProcess}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.processButtonText}>
                {mode === 'encrypt' ? '\uD83D\uDD10 Encrypt' : '\uD83D\uDEE1 Decrypt'}
              </Text>
            )}
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.clearButton}
            onPress={handleClear}
            disabled={loading}
          >
            <Text style={styles.clearButtonText}>{'\uD83E\uDDF9'} Clear</Text>
          </TouchableOpacity>
        </View>

        {/* Result Section */}
        {result && (
          <View style={[styles.sectionCard, styles.resultSection, styles.glassPanel, { backgroundColor: themeColors.card, borderColor: themeColors.border }]}>
            <Text style={styles.resultLabel}>
              {mode === 'encrypt' ? 'Encrypted Result (Hex):' : 'Decrypted Result (Text):'}
            </Text>
            <View style={[styles.resultBox, { backgroundColor: themeColors.panel, borderColor: themeColors.border }]}>
              <Text style={styles.resultValue}>
                {mode === 'encrypt' ? result.cipherTextHex : getDecryptedText(result.cipherTextBinary)}
              </Text>
            </View>
            <TouchableOpacity
              style={styles.copyButton}
              onPress={handleCopyResult}
            >
              <Text style={styles.copyButtonText}>
                {copied ? '✅ Copied!' : '📄 Copy to clipboard'}
              </Text>
            </TouchableOpacity>

            {/* Details Toggle */}
            <TouchableOpacity
              style={styles.detailsToggle}
              onPress={() => setShowDetails(!showDetails)}
            >
              <Text
                style={styles.detailsToggleText}
              >
                {showDetails ? '▼ Hide Details' : '▶ Show Details'}
              </Text>
            </TouchableOpacity>

            {/* Details Section */}
            {showDetails && (
              <View style={styles.detailsSection}>
                <View style={styles.detailCard}>
                  <Text style={styles.detailLabel}>
                    {mode === 'encrypt' ? 'Plain Text Binary' : 'Cipher Text Binary'}
                  </Text>
                  <Text style={styles.monospace}>{result.plainTextBinary}</Text>
                </View>

                <View style={styles.detailCard}>
                  <Text style={styles.detailLabel}>Key Binary</Text>
                  <Text style={styles.monospace}>{result.keyBinary}</Text>
                </View>

                <View style={styles.detailCard}>
                  <Text style={styles.detailLabel}>After IP</Text>
                  <Text style={styles.monospace}>{result.afterIP}</Text>
                </View>

                <View style={styles.detailCard}>
                  <Text style={styles.detailLabel}>Initial L</Text>
                  <Text style={styles.monospace}>{result.initialLeft}</Text>
                </View>

                <View style={styles.detailCard}>
                  <Text style={styles.detailLabel}>Initial R</Text>
                  <Text style={styles.monospace}>{result.initialRight}</Text>
                </View>

                {/* Rounds */}
                <Text style={styles.roundsTitle}>16 Rounds:</Text>
                {result.rounds.map((roundStep) => (
                  <RoundCard key={roundStep.round} step={roundStep} />
                ))}

                <View style={styles.detailCard}>
                  <Text style={styles.detailLabel}>Final L</Text>
                  <Text style={styles.monospace}>{result.preOutputLeft}</Text>
                </View>

                <View style={styles.detailCard}>
                  <Text style={styles.detailLabel}>Final R</Text>
                  <Text style={styles.monospace}>{result.preOutputRight}</Text>
                </View>

                <View style={styles.detailCard}>
                  <Text style={styles.detailLabel}>Combined (R+L)</Text>
                  <Text style={styles.monospace}>{result.combined}</Text>
                </View>

                <View style={styles.detailCard}>
                  <Text style={styles.detailLabel}>After FP ({mode === 'encrypt' ? 'Cipher' : 'Plain'})</Text>
                  <Text style={styles.monospace}>{result.cipherTextBinary}</Text>
                </View>
              </View>
            )}
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    position: 'relative',
    backgroundColor: '#e9f0ff',
  },
  animatedBg: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 0,
    overflow: 'hidden',
    backgroundColor: '#e9f0ff',
  },
  glassPanel: {
    borderRadius: 20,
    borderWidth: 1.6,
    borderColor: 'rgba(255,255,255,0.7)',
    backgroundColor: 'rgba(255,255,255,0.2)',
    shadowColor: '#9bb4ff',
    shadowOffset: { width: 0, height: 16 },
    shadowOpacity: 0.18,
    shadowRadius: 30,
    elevation: 14,
    overflow: 'visible',
  },
  blob: {
    position: 'absolute',
    width: 240,
    height: 240,
    borderRadius: 140,
    opacity: 0.26,
    borderWidth: 0,
    borderColor: 'transparent',
    shadowColor: '#00f5a0',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.18,
    shadowRadius: 30,
    elevation: 10,
  },
  cyberLine: {
    position: 'absolute',
    top: '65%',
    left: '-70%',
    width: '140%',
    height: 2,
    backgroundColor: 'rgba(0, 255, 170, 0.25)',
    shadowColor: 'rgba(0,255,170,0.4)',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
  },
  circuitLine: {
    position: 'absolute',
    width: 1.6,
    height: '180%',
    top: '-40%',
    borderRadius: 2,
  },
  streak: {
    position: 'absolute',
    left: '-60%',
    top: '50%',
    width: '200%',
    height: 3,
    borderRadius: 4,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
  },
  codeRainLayer: {
    position: 'absolute',
    top: '-40%',
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
  },
  codeStreamText: {
    fontFamily: 'monospace',
    fontSize: 10,
    lineHeight: 14,
    letterSpacing: 1.2,
  },
  shieldWatermark: {
    position: 'absolute',
    alignSelf: 'center',
    top: '22%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shieldText: {
    marginTop: -12,
    fontSize: 18,
    fontWeight: '800',
    color: 'rgba(255,255,255,0.72)',
    letterSpacing: 1.8,
  },
  particle: {
    position: 'absolute',
    borderRadius: 2,
  },
  binaryMesh: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: '-4%',
    right: '-4%',
    opacity: 0.8,
    justifyContent: 'space-around',
  },
  binaryRow: {
    fontFamily: 'monospace',
    fontSize: 10,
    letterSpacing: 1.5,
    lineHeight: 12,
    textAlign: 'center',
  },
  lockEmblem: {
    width: 170,
    height: 170,
    borderRadius: 85,
    borderWidth: 1.6,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 24,
  },
  lockShackle: {
    position: 'absolute',
    top: 38,
    width: 84,
    height: 52,
    borderRadius: 26,
    borderWidth: 3,
    backgroundColor: 'transparent',
  },
  lockBody: {
    position: 'absolute',
    top: 76,
    width: 96,
    height: 70,
    borderRadius: 18,
    borderWidth: 3,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'transparent',
  },
  lockKeyholeCircle: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2.4,
    marginBottom: 2,
    backgroundColor: 'transparent',
  },
  lockKeyholeStem: {
    width: 4,
    height: 18,
    borderRadius: 2,
  },
  ring: {
    position: 'absolute',
    width: 420,
    height: 420,
    borderRadius: 210,
    borderWidth: 1.4,
    borderStyle: 'dashed',
    opacity: 0.55,
    alignSelf: 'center',
    top: '22%',
  },
  ringInner: {
    position: 'absolute',
    width: 300,
    height: 300,
    borderRadius: 150,
    borderWidth: 1.2,
    borderStyle: 'dashed',
    opacity: 0.65,
    alignSelf: 'center',
    top: '28%',
  },
  sectionCard: {
    width: '100%',
    alignSelf: 'center',
    maxWidth: 760,
  },
  scrollView: {
    flex: 1,
    padding: 16,
    position: 'relative',
    zIndex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
    gap: 12,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
    marginTop: 12,
    gap: 8,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
    width: '100%',
    gap: 6,
    paddingLeft: 10,
    paddingRight: 10,
  },
  badge: {
    backgroundColor: '#e7eeff',
    color: '#3b5bfe',
    fontSize: 13,
    fontWeight: '700',
    paddingHorizontal: 14,
    paddingVertical: 7,
    borderRadius: 16,
    letterSpacing: 0.6,
    marginBottom: 2,
  },
  title: {
    fontSize: 26,
    fontWeight: '800',
    color: '#1f2937',
    marginBottom: 4,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    color: '#5f6a86',
    textAlign: 'center',
  },
  modeToggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    marginBottom: 24,
    paddingHorizontal: 6,
  },
  themeIconContainer: {
    position: 'absolute',
    top: 24,
    left: 16,
    zIndex: 5,
  },
  themeIconButton: {
    width: 38,
    height: 38,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.35)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.45)',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.18,
    shadowRadius: 6,
    elevation: 6,
  },
  themeIconText: {
    fontSize: 18,
    lineHeight: 22,
  },
  modeToggle: {
    flexDirection: 'row',
    gap: 8,
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.22)',
    borderWidth: 1.6,
    borderColor: 'rgba(255,255,255,0.65)',
    borderRadius: 22,
    padding: 5,
    shadowColor: '#9bb4ff',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.16,
    shadowRadius: 22,
  },
  modeButton: {
    flex: 1,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.58)',
  },
  modeButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#6b7280',
    textAlign: 'center',
  },
  modeButtonTextActive: {
    color: '#fff',
  },
  modeButtonActive: {
    backgroundColor: '#3b5bfe',
    shadowColor: '#3b5bfe',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 5,
  },
  themeButton: {
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 1,
    minWidth: 104,
    justifyContent: 'center',
    alignItems: 'center',
  },
  themeButtonLight: {
    backgroundColor: '#e0f2fe',
    borderColor: '#7dd3fc',
  },
  themeButtonDark: {
    backgroundColor: '#1e293b',
    borderColor: '#0284c7',
  },
  themeButtonText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0f172a',
  },
  inputSection: {
    marginBottom: 20,
    backgroundColor: 'rgba(255,255,255,0.22)',
    padding: 18,
    borderRadius: 20,
    borderWidth: 1.6,
    borderColor: 'rgba(255,255,255,0.68)',
    shadowColor: '#9bb4ff',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.17,
    shadowRadius: 26,
    elevation: 13,
  },
  label: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.65)',
    borderRadius: 14,
    paddingVertical: 12,
    paddingHorizontal: 14,
    fontSize: 15,
    color: '#1f2937',
    marginBottom: 8,
    fontFamily: 'monospace',
    backgroundColor: 'rgba(255,255,255,0.60)',
  },
  helperText: {
    fontSize: 12,
    color: '#5f6a86',
  },
  converterSection: {
    marginBottom: 20,
    backgroundColor: 'rgba(255,255,255,0.22)',
    padding: 18,
    borderRadius: 20,
    borderWidth: 1.6,
    borderColor: 'rgba(255,255,255,0.68)',
    shadowColor: '#9bb4ff',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.17,
    shadowRadius: 26,
    elevation: 13,
  },
  converterLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 8,
  },
  converterResult: {
    backgroundColor: 'rgba(255,255,255,0.28)',
    borderRadius: 12,
    padding: 12,
    marginTop: 12,
    borderWidth: 1.2,
    borderColor: 'rgba(255,255,255,0.62)',
    shadowColor: '#9bb4ff',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 20,
  },
  converterResultLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#5f6a86',
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  converterResultValue: {
    fontSize: 14,
    fontFamily: 'monospace',
    color: '#0f3a9d',
    fontWeight: '700',
    marginBottom: 10,
    lineHeight: 18,
  },
  useKeyButton: {
    backgroundColor: '#3b5bfe',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  useKeyButtonText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#fff',
  },
  buttonGroup: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 22,
    marginTop: 4,
    padding: 12,
    backgroundColor: 'rgba(255,255,255,0.28)',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.38)',
  },
  processButton: {
    flex: 1,
    backgroundColor: '#2f6bff',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#2f6bff',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.25,
    shadowRadius: 18,
    elevation: 8,
  },
  processButtonText: {
    fontSize: 17,
    fontWeight: '700',
    color: '#fff',
  },
  clearButton: {
    flex: 1,
    backgroundColor: '#eef2ff',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  clearButtonText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#7b819d',
  },
  resultSection: {
    backgroundColor: 'rgba(255,255,255,0.22)',
    padding: 18,
    borderRadius: 20,
    marginBottom: 20,
    borderWidth: 1.6,
    borderColor: 'rgba(255,255,255,0.7)',
    shadowColor: '#9bb4ff',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.17,
    shadowRadius: 24,
    elevation: 13,
  },
  resultLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 8,
  },
  resultBox: {
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
    borderWidth: 1.3,
    borderColor: 'rgba(255,255,255,0.65)',
  },
  resultValue: {
    fontSize: 15,
    fontFamily: 'monospace',
    color: '#2f6bff',
    fontWeight: '700',
  },
  copyButton: {
    backgroundColor: 'rgba(255,255,255,0.4)',
    paddingVertical: 12,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1.4,
    borderColor: 'rgba(255,255,255,0.65)',
    shadowColor: '#8aa3ff',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.14,
    shadowRadius: 14,
    elevation: 6,
  },
  copyButtonText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#1f3d9e',
  },
  detailsToggle: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    backgroundColor: 'rgba(255,255,255,0.32)',
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1.1,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  detailsToggleText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2f6bff',
  },
  detailsSection: {
    marginTop: 12,
  },
  detailCard: {
    backgroundColor: 'rgba(255,255,255,0.3)',
    padding: 12,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.5)',
  },
  detailLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#5f6a86',
    marginBottom: 6,
    textTransform: 'uppercase',
  },
  monospace: {
    fontSize: 12,
    fontFamily: 'monospace',
    color: '#2f6bff',
    lineHeight: 18,
  },
  roundsTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#1f2937',
    marginTop: 12,
    marginBottom: 8,
  },
});
