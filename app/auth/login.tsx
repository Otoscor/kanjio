/**
 * Login Screen
 * OAuth authentication with Google and Apple
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Platform,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { LogIn, Mail } from 'lucide-react-native';
import { useAuthStore } from '@/stores/authStore';
import { typography, spacing, borderRadius } from '@/lib/theme';
import { useThemeColors } from '@/lib/useThemeColors';
import { isCloudEnabled } from '@/lib/config';

export default function LoginScreen() {
  const router = useRouter();
  const colors = useThemeColors();
  const { signInWithGoogle, signInWithApple, isLoading } = useAuthStore();
  const [localLoading, setLocalLoading] = useState(false);

  // Check if cloud features are configured
  if (!isCloudEnabled()) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <View style={styles.content}>
          <View style={[styles.iconContainer, { backgroundColor: colors.accentLight }]}>
            <LogIn size={48} color={colors.accent} strokeWidth={1.5} />
          </View>

          <Text style={[styles.title, { color: colors.text }]}>클라우드 기능 미설정</Text>
          <Text style={[styles.description, { color: colors.textSub }]}>
            Supabase 설정이 필요합니다.{'\n'}
            .env.local 파일을 확인해주세요.
          </Text>

          <TouchableOpacity
            style={styles.skipButton}
            onPress={() => router.back()}
            activeOpacity={0.8}
          >
            <Text style={[styles.skipButtonText, { color: colors.textSub }]}>돌아가기</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  const handleGoogleSignIn = async () => {
    setLocalLoading(true);
    const success = await signInWithGoogle();
    setLocalLoading(false);

    if (success) {
      // Show success message
      Alert.alert('로그인 성공', 'Google 계정으로 로그인되었습니다.');
      router.back();
    } else {
      Alert.alert('로그인 실패', 'Google 로그인에 실패했습니다. 다시 시도해주세요.');
    }
  };

  const handleAppleSignIn = async () => {
    setLocalLoading(true);
    const success = await signInWithApple();
    setLocalLoading(false);

    if (success) {
      Alert.alert('로그인 성공', 'Apple 계정으로 로그인되었습니다.');
      router.back();
    } else {
      Alert.alert('로그인 실패', 'Apple 로그인에 실패했습니다. 다시 시도해주세요.');
    }
  };

  const handleSkip = () => {
    router.back();
  };

  const loading = isLoading || localLoading;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.content}>
        {/* Icon */}
        <View style={[styles.iconContainer, { backgroundColor: colors.accentLight }]}>
          <LogIn size={48} color={colors.accent} strokeWidth={1.5} />
        </View>

        {/* Title */}
        <Text style={[styles.title, { color: colors.text }]}>Kanjio에 오신 것을 환영합니다</Text>
        <Text style={[styles.description, { color: colors.textSub }]}>
          로그인하여 학습 데이터를 클라우드에 안전하게 동기화하세요.
          {'\n'}
          여러 기기에서 학습 진도를 이어갈 수 있습니다.
        </Text>

        {/* OAuth Buttons */}
        <View style={styles.buttonContainer}>
          {/* Google Sign In */}
          <TouchableOpacity
            style={[styles.oauthButton, styles.googleButton, { backgroundColor: colors.backgroundSecondary, borderColor: colors.divider }]}
            onPress={handleGoogleSignIn}
            disabled={loading}
            activeOpacity={0.8}
          >
            {loading ? (
              <ActivityIndicator color={colors.text} />
            ) : (
              <>
                <Mail size={20} color={colors.text} strokeWidth={2} />
                <Text style={[styles.oauthButtonText, { color: colors.text }]}>Google로 계속하기</Text>
              </>
            )}
          </TouchableOpacity>

          {/* Apple Sign In (iOS only) */}
          {Platform.OS === 'ios' && (
            <TouchableOpacity
              style={[styles.oauthButton, styles.appleButton, { backgroundColor: colors.text, borderColor: colors.text }]}
              onPress={handleAppleSignIn}
              disabled={loading}
              activeOpacity={0.8}
            >
              {loading ? (
                <ActivityIndicator color={colors.white} />
              ) : (
                <>
                  <Mail size={20} color={colors.white} strokeWidth={2} />
                  <Text style={[styles.appleButtonText, { color: colors.white }]}>Apple로 계속하기</Text>
                </>
              )}
            </TouchableOpacity>
          )}
        </View>

        {/* Skip Button */}
        <TouchableOpacity
          style={styles.skipButton}
          onPress={handleSkip}
          disabled={loading}
          activeOpacity={0.8}
        >
          <Text style={[styles.skipButtonText, { color: colors.textSub }]}>나중에 하기</Text>
        </TouchableOpacity>

        {/* Footer */}
        <Text style={[styles.footer, { color: colors.textSub }]}>
          로그인하면{' '}
          <Text style={[styles.footerLink, { color: colors.accent }]}>서비스 약관</Text>과{' '}
          <Text style={[styles.footerLink, { color: colors.accent }]}>개인정보 처리방침</Text>에 동의하는 것으로 간주됩니다.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: spacing.xl,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconContainer: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  title: {
    fontSize: typography.size.body + 8,
    fontWeight: typography.weight.bold,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  description: {
    fontSize: typography.size.body,
    textAlign: 'center',
    lineHeight: typography.size.body * 1.5,
    marginBottom: spacing.xxl,
  },
  buttonContainer: {
    width: '100%',
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  oauthButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    borderRadius: borderRadius.md,
    borderWidth: 1,
  },
  googleButton: {},
  oauthButtonText: {
    fontSize: typography.size.body,
    fontWeight: typography.weight.semibold,
  },
  appleButton: {},
  appleButtonText: {
    fontSize: typography.size.body,
    fontWeight: typography.weight.semibold,
  },
  skipButton: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
  },
  skipButtonText: {
    fontSize: typography.size.body,
    fontWeight: typography.weight.medium,
  },
  footer: {
    fontSize: typography.size.caption,
    textAlign: 'center',
    lineHeight: typography.size.caption * 1.5,
    marginTop: spacing.xxl,
  },
  footerLink: {
    textDecorationLine: 'underline',
  },
});
