import * as SecureStore from 'expo-secure-store';

export default async function Test() {
    let BASE_LINK = "https://8f18560c-787e-4ad0-bebe-77d2d0bc4012-00-1dvb4yxqypse.spock.replit.dev:8000/api/document-types"

    const response = await fetch(BASE_LINK, {method:"GET"})
    const data = await response.json()
    return data;
}

export async function saveToken(token) {
  await SecureStore.setItemAsync('bearer_token', token);
}

export async function getToken() {
  return await SecureStore.getItemAsync('bearer_token');
}

export async function deleteToken() {
  await SecureStore.deleteItemAsync('bearer_token');
}