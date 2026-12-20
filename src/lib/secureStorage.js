// src/lib/secureStorage.js
//
// Encrypted storage for the Supabase login session.
//
// This is the pattern documented by Supabase for React Native / Expo:
//   - a fresh random 256-bit key is generated for every value that is saved
//   - the KEY is kept in expo-secure-store (Android Keystore protected)
//   - the VALUE is encrypted with AES-256 (CTR mode, via the "aes-js" library)
//     and kept in AsyncStorage, because SecureStore can't hold large values
//
// The encryption logic below is intentionally unchanged from the documentation.
// Do not "simplify" it: small edits to cryptographic code can quietly make it
// insecure. The only additions are try/catch blocks so a damaged or orphaned
// value (for example after an Android restore, where the key is gone) acts
// like "no session" instead of crashing the app.

import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import * as aesjs from 'aes-js';

// Provides crypto.getRandomValues(). It only needs to be imported once.
import 'react-native-get-random-values';

class LargeSecureStore {
  async _encrypt(key, value) {
    const encryptionKey = crypto.getRandomValues(new Uint8Array(256 / 8));

    const cipher = new aesjs.ModeOfOperation.ctr(encryptionKey, new aesjs.Counter(1));
    const encryptedBytes = cipher.encrypt(aesjs.utils.utf8.toBytes(value));

    // The key goes to the secure place...
    await SecureStore.setItemAsync(key, aesjs.utils.hex.fromBytes(encryptionKey));

    // ...and the encrypted value is returned so it can go in AsyncStorage.
    return aesjs.utils.hex.fromBytes(encryptedBytes);
  }

  async _decrypt(key, value) {
    const encryptionKeyHex = await SecureStore.getItemAsync(key);
    if (!encryptionKeyHex) {
      return encryptionKeyHex;
    }

    const cipher = new aesjs.ModeOfOperation.ctr(
      aesjs.utils.hex.toBytes(encryptionKeyHex),
      new aesjs.Counter(1)
    );
    const decryptedBytes = cipher.decrypt(aesjs.utils.hex.toBytes(value));

    return aesjs.utils.utf8.fromBytes(decryptedBytes);
  }

  async getItem(key) {
    try {
      const encrypted = await AsyncStorage.getItem(key);
      if (!encrypted) {
        return encrypted;
      }

      return await this._decrypt(key, encrypted);
    } catch (err) {
      // Unreadable value (damaged, or its key is gone): behave as "nothing stored".
      console.warn('[secureStorage] Could not read the stored value:', err?.message);
      return null;
    }
  }

  async removeItem(key) {
    await AsyncStorage.removeItem(key);
    await SecureStore.deleteItemAsync(key);
  }

  async setItem(key, value) {
    const encrypted = await this._encrypt(key, value);

    await AsyncStorage.setItem(key, encrypted);
  }
}

// One shared instance for the whole app.
export const secureStorage = new LargeSecureStore();