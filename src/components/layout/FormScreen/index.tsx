import React, { forwardRef, useMemo } from 'react';
import { View } from 'react-native';
import {
  KeyboardAwareScrollView,
  type KeyboardAwareScrollViewRef,
} from 'react-native-keyboard-controller';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { styles } from './style';

type Props = {
  children: React.ReactNode;
  action: React.ReactNode;
  footer?: React.ReactNode;
};

const FormScreen = forwardRef<KeyboardAwareScrollViewRef, Props>(
  function FormScreen({ children, action, footer }, ref) {
    const insets = useSafeAreaInsets();
    const style = useMemo(() => styles(insets), [insets]);

    return (
      <SafeAreaView style={style.root}>
        <KeyboardAwareScrollView
          ref={ref}
          style={style.scroll}
          contentContainerStyle={style.content}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="none"
          automaticallyAdjustKeyboardInsets={false}
          contentInsetAdjustmentBehavior="never"
          disableScrollOnKeyboardHide={false}
          bottomOffset={48}>
          {children}
          {action}
          {footer && <View style={style.footer}>{footer}</View>}
        </KeyboardAwareScrollView>
      </SafeAreaView>
    );
  },
);

export default FormScreen;
