import React, { forwardRef, useState } from 'react';
import { Pressable, Text, TextInput, View, type TextInputProps } from 'react-native';
import { Eye, EyeOff, type LucideIcon } from 'lucide-react-native';
import { colors } from '../../../theme/colors';
import { styles } from './style';

type Props = Omit<TextInputProps, 'style' | 'secureTextEntry'> & {
  label: string;
  icon?: LucideIcon;
  prefix?: string;
  error?: string;
  password?: boolean;
};

const AppTextField = forwardRef<TextInput, Props>(function AppTextField(
  { label, icon: Icon, prefix, error, password, onFocus, onBlur, ...input },
  ref,
) {
  const [focused, setFocused] = useState(false);
  const [visible, setVisible] = useState(false);

  const VisibilityIcon = visible ? EyeOff : Eye;
  const highlightLock = password && focused && !error;

  return (
    <View style={styles.group}>
      <Text style={styles.label}>{label}</Text>
      <View
        style={[
          styles.field,
          !!prefix && styles.prefixed,
          focused && styles.focused,
          highlightLock && styles.passwordFocus,
          !!error && styles.invalid,
        ]}>
        {Icon && (
          <Icon
            accessible={false}
            size={24}
            color={highlightLock ? colors.primary : colors.secondaryText}
          />
        )}
        {!!prefix && (
          <View style={styles.prefix}>
            <Text style={styles.label}>{prefix}</Text>
          </View>
        )}
        <TextInput
          ref={ref}
          accessibilityLabel={prefix ? [label, prefix].join(', ') : label}
          accessibilityHint={error}
          placeholderTextColor={colors.secondaryText}
          autoCorrect={false}
          autoCapitalize="none"
          underlineColorAndroid="transparent"
          {...input}
          secureTextEntry={!!password && !visible}
          style={styles.input}
          onFocus={event => {
            setFocused(true);
            onFocus?.(event);
          }}
          onBlur={event => {
            setFocused(false);
            onBlur?.(event);
          }}
        />
        {password && (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={visible ? 'Hide password' : 'Show password'}
            accessibilityHint={label}
            onPress={() => setVisible(previous => !previous)}
            style={styles.toggle}>
            <VisibilityIcon accessible={false} size={24} color={colors.secondaryText} />
          </Pressable>
        )}
      </View>
      {!!error && (
        <Text accessibilityRole="alert" accessibilityLiveRegion="polite" style={styles.error}>
          {error}
        </Text>
      )}
    </View>
  );
});

export default AppTextField;
