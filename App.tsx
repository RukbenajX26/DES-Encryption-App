/**
 * DES Encryption Visualizer Mobile App
 * Data Encryption Standard with step-by-step visualization
 *
 * @format
 */

import React, { useEffect, useState } from 'react';
import { StatusBar, StyleSheet, View, Text, ActivityIndicator } from 'react-native';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import DESEncryptor from './src/components/DESEncryptor';

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const splashDuration = 2700; // ~2.7 seconds

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, splashDuration);

    return () => clearTimeout(timer);
  }, []);

  if (showSplash) {
    return (
      <SafeAreaProvider>
        <StatusBar barStyle="light-content" backgroundColor="#0e1725" />
        <View style={styles.splashContainer}>
          <View style={styles.brandCard}>
            <View style={styles.logoWrap}>
              <View style={styles.logoOuter}>
                <View style={styles.logoInner}>
                  <Text style={styles.logoGlyph}>🔐</Text>
                </View>
              </View>
            </View>
            <Text style={styles.splashTitle}>DES Cipher</Text>
            <Text style={styles.splashSubtitle}>Secure your text · Encrypt / Decrypt</Text>
            <ActivityIndicator size="large" color="#45aaf2" style={{ marginTop: 16 }} />
          </View>
        </View>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar barStyle="dark-content" backgroundColor="#f0f0f0" />
      <DESEncryptor />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  splashContainer: {
    flex: 1,
    backgroundColor: '#0e1725',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandCard: {
    width: '84%',
    paddingVertical: 28,
    paddingHorizontal: 20,
    borderRadius: 18,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1.2,
    borderColor: 'rgba(255,255,255,0.22)',
    alignItems: 'center',
    shadowColor: '#84a9ff',
    shadowOffset: { width: 0, height: 14 },
    shadowOpacity: 0.26,
    shadowRadius: 28,
    elevation: 10,
  },
  logoWrap: {
    marginBottom: 14,
  },
  logoOuter: {
    width: 86,
    height: 86,
    borderRadius: 43,
    backgroundColor: 'rgba(255,255,255,0.14)',
    borderWidth: 1.4,
    borderColor: 'rgba(255,255,255,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#45aaf2',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.35,
    shadowRadius: 20,
  },
  logoInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: 'rgba(69,170,242,0.16)',
    borderWidth: 1.6,
    borderColor: 'rgba(69,170,242,0.45)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoGlyph: {
    fontSize: 30,
  },
  splashTitle: {
    color: '#f1f5f9',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 6,
  },
  splashSubtitle: {
    color: '#cbd5e1',
    fontSize: 14,
    textAlign: 'center',
  },
});

export default App;



