import React from 'react';
import { Text, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { confetti, passwordUpdated } from '../../../assets/vectors/passwordUpdated';
import FormScreen from '../../../components/layout/FormScreen';
import AppButton from '../../../components/ui/AppButton';
import type { RootStackParamList } from '../../../navigation/types';
import { styles } from './style';

type Props = NativeStackScreenProps<RootStackParamList, 'PasswordUpdated'>;

export default function PasswordUpdated({ navigation }: Props) {
  function backToLogin() {
    if (navigation.isFocused()) {
      navigation.popTo('Login');
    }
  }

  return (
    <FormScreen
      action={
        <View style={styles.action}>
          <AppButton label="Back to Login" onPress={backToLogin} />
        </View>
      }>
      <View pointerEvents="none" style={styles.confetti}>
        {confetti}
      </View>
      <View style={styles.content}>
        <View style={styles.illustration}>{passwordUpdated}</View>
        <Text accessibilityRole="header" style={styles.heading}>
          Password updated!
        </Text>
        <Text style={styles.subtitle}>
          Your password has been changed successfully. Login with your new password
          to continue.
        </Text>
      </View>
    </FormScreen>
  );
}
