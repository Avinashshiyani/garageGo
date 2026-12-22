import { createAsyncStorage } from '@react-native-async-storage/async-storage';

const preferences = createAsyncStorage('garagego');
const completedKey = 'onboarding.completed';

export async function hasCompletedOnboarding() {
  try {
    return (await preferences.getItem(completedKey)) === 'yes';
  } catch {
    return false;
  }
}

export async function completeOnboarding() {
  try {
    await preferences.setItem(completedKey, 'yes');
  } catch {
    // A storage failure can replay onboarding next launch, but must not block Login.
  }
}
