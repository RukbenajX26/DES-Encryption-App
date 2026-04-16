/**
 * DES (Data Encryption Standard) implementation with step-by-step tracking.
 * Pure logic — no UI dependencies.
 */

// ─── Permutation Tables ───

const IP: number[] = [
  58,50,42,34,26,18,10,2, 60,52,44,36,28,20,12,4,
  62,54,46,38,30,22,14,6, 64,56,48,40,32,24,16,8,
  57,49,41,33,25,17,9,1,  59,51,43,35,27,19,11,3,
  61,53,45,37,29,21,13,5, 63,55,47,39,31,23,15,7
];

const FP: number[] = [
  40,8,48,16,56,24,64,32, 39,7,47,15,55,23,63,31,
  38,6,46,14,54,22,62,30, 37,5,45,13,53,21,61,29,
  36,4,44,12,52,20,60,28, 35,3,43,11,51,19,59,27,
  34,2,42,10,50,18,58,26, 33,1,41,9,49,17,57,25
];

const E: number[] = [
  32,1,2,3,4,5, 4,5,6,7,8,9, 8,9,10,11,12,13,
  12,13,14,15,16,17, 16,17,18,19,20,21, 20,21,22,23,24,25,
  24,25,26,27,28,29, 28,29,30,31,32,1
];

const P: number[] = [
  16,7,20,21,29,12,28,17, 1,15,23,26,5,18,31,10,
  2,8,24,14,32,27,3,9, 19,13,30,6,22,11,4,25
];

const S_BOXES: number[][][] = [
  [[14,4,13,1,2,15,11,8,3,10,6,12,5,9,0,7],[0,15,7,4,14,2,13,1,10,6,12,11,9,5,3,8],[4,1,14,8,13,6,2,11,15,12,9,7,3,10,5,0],[15,12,8,2,4,9,1,7,5,11,3,14,10,0,6,13]],
  [[15,1,8,14,6,11,3,4,9,7,2,13,12,0,5,10],[3,13,4,7,15,2,8,14,12,0,1,10,6,9,11,5],[0,14,7,11,10,4,13,1,5,8,12,6,9,3,2,15],[13,8,10,1,3,15,4,2,11,6,7,12,0,5,14,9]],
  [[10,0,9,14,6,3,15,5,1,13,12,7,11,4,2,8],[13,7,0,9,3,4,6,10,2,8,5,14,12,11,15,1],[13,6,4,9,8,15,3,0,11,1,2,12,5,10,14,7],[1,10,13,0,6,9,8,7,4,15,14,3,11,5,2,12]],
  [[7,13,14,3,0,6,9,10,1,2,8,5,11,12,4,15],[13,8,11,5,6,15,0,3,4,7,2,12,1,10,14,9],[10,6,9,0,12,11,7,13,15,1,3,14,5,2,8,4],[3,15,0,6,10,1,13,8,9,4,5,11,12,7,2,14]],
  [[2,12,4,1,7,10,11,6,8,5,3,15,13,0,14,9],[14,11,2,12,4,7,13,1,5,0,15,10,3,9,8,6],[4,2,1,11,10,13,7,8,15,9,12,5,6,3,0,14],[11,8,12,7,1,14,2,13,6,15,0,9,10,4,5,3]],
  [[12,1,10,15,9,2,6,8,0,13,3,4,14,7,5,11],[10,15,4,2,7,12,9,5,6,1,13,14,0,11,3,8],[9,14,15,5,2,8,12,3,7,0,4,10,1,13,11,6],[4,3,2,12,9,5,15,10,11,14,1,7,6,0,8,13]],
  [[4,11,2,14,15,0,8,13,3,12,9,7,5,10,6,1],[13,0,11,7,4,9,1,10,14,3,5,12,2,15,8,6],[1,4,11,13,12,3,7,14,10,15,6,8,0,5,9,2],[6,11,13,8,1,4,10,7,9,5,0,15,14,2,3,12]],
  [[13,2,8,4,6,15,11,1,10,9,3,14,5,0,12,7],[1,15,13,8,10,3,7,4,12,5,6,2,0,14,9,11],[7,11,4,1,9,12,14,2,0,6,10,13,15,3,5,8],[2,1,14,7,4,10,8,13,15,12,9,0,3,5,6,11]]
];

const PC1: number[] = [
  57,49,41,33,25,17,9, 1,58,50,42,34,26,18,
  10,2,59,51,43,35,27, 19,11,3,60,52,44,36,
  63,55,47,39,31,23,15, 7,62,54,46,38,30,22,
  14,6,61,53,45,37,29, 21,13,5,28,20,12,4
];

const PC2: number[] = [
  14,17,11,24,1,5, 3,28,15,6,21,10,
  23,19,12,4,26,8, 16,7,27,20,13,2,
  41,52,31,37,47,55, 30,40,51,45,33,48,
  44,49,39,56,34,53, 46,42,50,36,29,32
];

const SHIFTS: number[] = [1,1,2,2,2,2,2,2,1,2,2,2,2,2,2,1];

// ─── Helper Functions ───

function textToBinary(text: string): string {
  // Use String.charCodeAt instead of TextEncoder (which isn't available in React Native)
  const bits = text.split('').map(ch => ch.charCodeAt(0).toString(2).padStart(8, '0')).join('');
  return bits.padEnd(64, '0').slice(0, 64);
}

function hexToBinary(hex: string): string {
  return hex.split('').map(c => parseInt(c, 16).toString(2).padStart(4, '0')).join('');
}

function binaryToHex(bin: string): string {
  let hex = '';
  for (let i = 0; i < bin.length; i += 4) {
    hex += parseInt(bin.slice(i, i + 4), 2).toString(16).toUpperCase();
  }
  return hex;
}

function permute(input: string, table: number[]): string {
  return table.map(pos => input[pos - 1]).join('');
}

function xor(a: string, b: string): string {
  return a.split('').map((bit, i) => (parseInt(bit) ^ parseInt(b[i])).toString()).join('');
}

function leftShift(bits: string, n: number): string {
  return bits.slice(n) + bits.slice(0, n);
}

// ─── Types ───

export interface RoundStep {
  round: number;
  leftBefore: string;
  rightBefore: string;
  expanded: string;
  roundKey: string;
  xorResult: string;
  sBoxOutput: string;
  permuted: string;
  xorWithLeft: string;
  leftAfter: string;
  rightAfter: string;
}

export interface DESSteps {
  plainTextBinary: string;
  keyBinary: string;
  afterIP: string;
  initialLeft: string;
  initialRight: string;
  rounds: RoundStep[];
  preOutputLeft: string;
  preOutputRight: string;
  combined: string;
  cipherTextBinary: string;
  cipherTextHex: string;
}

// ─── Key Schedule ───

function generateSubKeys(keyBin: string): string[] {
  const key56 = permute(keyBin, PC1);
  let c = key56.slice(0, 28);
  let d = key56.slice(28, 56);
  const subKeys: string[] = [];
  for (let i = 0; i < 16; i++) {
    c = leftShift(c, SHIFTS[i]);
    d = leftShift(d, SHIFTS[i]);
    subKeys.push(permute(c + d, PC2));
  }
  return subKeys;
}

// ─── Feistel Function ───

function feistel(right: string, subKey: string): { expanded: string; xorResult: string; sBoxOutput: string; permuted: string } {
  const expanded = permute(right, E);
  const xorResult = xor(expanded, subKey);

  // S-box substitution
  let sBoxOutput = '';
  for (let i = 0; i < 8; i++) {
    const block = xorResult.slice(i * 6, i * 6 + 6);
    const row = parseInt(block[0] + block[5], 2);
    const col = parseInt(block.slice(1, 5), 2);
    sBoxOutput += S_BOXES[i][row][col].toString(2).padStart(4, '0');
  }

  const permuted = permute(sBoxOutput, P);
  return { expanded, xorResult, sBoxOutput, permuted };
}

// ─── Main DES Encrypt ───

export function desEncrypt(plainText: string, keyHex: string): DESSteps {
  const plainTextBinary = textToBinary(plainText);
  const keyBinary = hexToBinary(keyHex.padEnd(16, '0').slice(0, 16));
  return desProcess(plainTextBinary, keyBinary, false);
}

export function desDecrypt(cipherHex: string, keyHex: string): DESSteps {
  const cipherBinary = hexToBinary(cipherHex.padEnd(16, '0').slice(0, 16));
  const keyBinary = hexToBinary(keyHex.padEnd(16, '0').slice(0, 16));
  return desProcess(cipherBinary, keyBinary, true);
}

function desProcess(inputBinary: string, keyBinary: string, decrypt: boolean): DESSteps {
  const subKeys = generateSubKeys(keyBinary);
  const orderedKeys = decrypt ? [...subKeys].reverse() : subKeys;

  // Initial Permutation
  const afterIP = permute(inputBinary, IP);
  let left = afterIP.slice(0, 32);
  let right = afterIP.slice(32, 64);
  const initialLeft = left;
  const initialRight = right;

  // 16 Rounds
  const rounds: RoundStep[] = [];
  for (let i = 0; i < 16; i++) {
    const leftBefore = left;
    const rightBefore = right;
    const { expanded, xorResult, sBoxOutput, permuted } = feistel(right, orderedKeys[i]);
    const xorWithLeft = xor(left, permuted);
    const newLeft = right;
    const newRight = xorWithLeft;

    rounds.push({
      round: i + 1,
      leftBefore, rightBefore,
      expanded, roundKey: orderedKeys[i],
      xorResult, sBoxOutput, permuted, xorWithLeft,
      leftAfter: newLeft, rightAfter: newRight,
    });

    left = newLeft;
    right = newRight;
  }

  // Final swap and permutation
  const combined = right + left;
  const cipherTextBinary = permute(combined, FP);
  const cipherTextHex = binaryToHex(cipherTextBinary);

  return {
    plainTextBinary: inputBinary, keyBinary, afterIP,
    initialLeft, initialRight,
    rounds,
    preOutputLeft: left, preOutputRight: right,
    combined, cipherTextBinary, cipherTextHex,
  };
}

function binaryToText(bin: string): string {
  let text = '';
  for (let i = 0; i < bin.length; i += 8) {
    const byte = bin.slice(i, i + 8);
    if (byte.length === 8) {
      const charCode = parseInt(byte, 2);
      if (charCode !== 0) {
        text += String.fromCharCode(charCode);
      }
    }
  }
  return text;
}

export function isValidHexKey(key: string): boolean {
  return /^[0-9A-Fa-f]{16}$/.test(key);
}

export function isValidHex(hex: string): boolean {
  return /^[0-9A-Fa-f]{16}$/.test(hex);
}

export function getDecryptedText(resultBinary: string): string {
  return binaryToText(resultBinary);
}
