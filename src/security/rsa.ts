// import * as SecureStore from "expo-secure-store";
// import RSA from "react-native-rsa-native";

// const PRIVATE_KEY = "rsa_private_key";
// const PUBLIC_KEY = "rsa_public_key";

// /**
//  * Generates an RSA key pair if one does not already exist.
//  */
// export async function initializeRSA(): Promise<void> {
//   const privateKey = await SecureStore.getItemAsync(PRIVATE_KEY);
//   const publicKey = await SecureStore.getItemAsync(PUBLIC_KEY);

//   if (privateKey && publicKey) {
//     console.log("[RSA] Existing key pair found.");
//     return;
//   }

//   console.log("[RSA] Generating new RSA-2048 key pair...");

//   const keys = await RSA.generateKeys(2048);

//   await SecureStore.setItemAsync(PRIVATE_KEY, keys.private);
//   await SecureStore.setItemAsync(PUBLIC_KEY, keys.public);

//   console.log("[RSA] Key pair generated.");
// }

// /**
//  * Returns true if both keys exist.
//  */
// export async function hasRSAKeys(): Promise<boolean> {
//   const privateKey = await SecureStore.getItemAsync(PRIVATE_KEY);
//   const publicKey = await SecureStore.getItemAsync(PUBLIC_KEY);

//   return !!privateKey && !!publicKey;
// }

// /**
//  * Returns the stored public key.
//  */
// export async function getPublicKey(): Promise<string | null> {
//   return SecureStore.getItemAsync(PUBLIC_KEY);
// }

// /**
//  * Returns the stored private key.
//  */
// export async function getPrivateKey(): Promise<string | null> {
//   return SecureStore.getItemAsync(PRIVATE_KEY);
// }

// /**
//  * Deletes the RSA key pair.
//  *
//  * Normally you DO NOT call this during logout.
//  * Only use it for:
//  * - Reset App
//  * - Device Unregister
//  * - Development
//  */
// export async function deleteRSAKeys(): Promise<void> {
//   await SecureStore.deleteItemAsync(PRIVATE_KEY);
//   await SecureStore.deleteItemAsync(PUBLIC_KEY);

//   console.log("[RSA] Key pair deleted.");
// }
