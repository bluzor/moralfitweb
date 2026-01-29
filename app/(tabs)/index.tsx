import React, { useState, useContext } from 'react';
import { StyleSheet, Text, View, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useRouter, useFocusEffect } from 'expo-router';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthContext } from '@/context/auth-context';

export default function BerandaScreen() {
  const { user, logout } = useContext(AuthContext);
  const router = useRouter();

  const [step, setStep] = useState('dashboard');
  const [dailyReport, setDailyReport] = useState<any>(null);

  useFocusEffect(
    React.useCallback(() => {
      loadDailyReport();
    }, [])
  );

  const loadDailyReport = async () => {
    try {
      const habitsData = await AsyncStorage.getItem('daily_habits');
      if (habitsData) {
        const habits = JSON.parse(habitsData);
        if (habits.length > 0) {
          setDailyReport(habits[0]); // Ambil laporan terakhir (hari ini)
        }
      }
    } catch (error) {
      console.log('Error loading daily report:', error);
    }
  };

  const handleProfilePress = () => {
    router.push('/(tabs)/profil');
  };

  return (
    <View style={styles.mainContainer}>
      {/* HEADER */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.title}>MoralFit</Text>
            <Text style={styles.userTag}>Halo, {user?.name || 'User'}!</Text>
          </View>
          <TouchableOpacity style={styles.profileIconBtn} onPress={handleProfilePress}>
            <Text style={styles.profileIcon}>👤</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        
        {step === 'dashboard' && (
          <View>
            {/* Health Score Card */}
            <View style={styles.scoreCard}>
              <View style={styles.scoreHeader}>
                <Text style={styles.scoreLabel}>LAPORAN HARI INI</Text>
              </View>
              
              {dailyReport ? (
                <View style={styles.reportSummary}>
                  {/* Sleep */}
                  <View style={styles.reportItem}>
                    <Text style={styles.reportIcon}>😴</Text>
                    <View style={styles.reportItemText}>
                      <Text style={styles.reportLabel}>Tidur</Text>
                      <Text style={styles.reportValue}>{dailyReport.sleepHours} jam</Text>
                    </View>
                  </View>

                  {/* Exercise */}
                  <View style={styles.reportItem}>
                    <Text style={styles.reportIcon}>🏃</Text>
                    <View style={styles.reportItemText}>
                      <Text style={styles.reportLabel}>Olahraga</Text>
                      <Text style={styles.reportValue}>{dailyReport.exerciseMinutes} menit</Text>
                    </View>
                  </View>

                  {/* Score */}
                  <View style={styles.scoreDisplay}>
                    <Text style={styles.scoreDisplayLabel}>Skor Harian</Text>
                    <Text style={styles.scoreDisplayValue}>
                      {Math.round(((dailyReport.sleepHours / 8) * 50 + (Math.min(dailyReport.exerciseMinutes, 120) / 120) * 50))}%
                    </Text>
                  </View>
                </View>
              ) : (
                <View style={styles.emptyReport}>
                  <Text style={styles.emptyReportText}>📝 Belum ada laporan hari ini</Text>
                  <Text style={styles.emptyReportSubtext}>Buka halaman Kebiasaan untuk mencatat laporan harian Anda</Text>
                </View>
              )}
            </View>

            {/* CTA Button to Kebiasaan */}
            <TouchableOpacity 
              style={styles.ctaButton}
              onPress={() => router.push('/(tabs)/explore')}
            >
              <Text style={styles.ctaButtonText}>📊 Lihat Laporan Lengkap</Text>
            </TouchableOpacity>

            {/* Menu Section */}
            <Text style={styles.sectionTitle}>Menu</Text>
            <TouchableOpacity style={[styles.menuBtn, {backgroundColor: '#555'}]} onPress={() => setStep('report')}>
              <Text style={styles.btnText}>📈 Ringkasan Kesehatan</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* RINGKASAN KESEHATAN */}
        {step === 'report' && (
          <View style={styles.formContainer}>
            <TouchableOpacity onPress={() => setStep('dashboard')} style={styles.backButton}>
              <Text style={styles.backButtonText}>← Kembali</Text>
            </TouchableOpacity>

            <Text style={styles.subTitle}>Ringkasan Kesehatan</Text>
            <View style={styles.reportBox}>
              {dailyReport ? (
                <>
                  <Text style={styles.reportTxt}>• Tidur: {dailyReport.sleepHours} jam</Text>
                  <Text style={styles.reportTxt}>• Olahraga: {dailyReport.exerciseMinutes} menit</Text>
                  <Text style={styles.reportTxt}>• Skor: {Math.round(((dailyReport.sleepHours / 8) * 50 + (Math.min(dailyReport.exerciseMinutes, 120) / 120) * 50))}%</Text>
                  <Text style={styles.reportTxt}>• Status: Terus jaga konsistensi! 💪</Text>
                </>
              ) : (
                <Text style={styles.reportTxt}>Belum ada laporan untuk ditampilkan</Text>
              )}
            </View>
            <TouchableOpacity style={styles.actionButton} onPress={() => setStep('dashboard')}>
              <Text style={styles.actionButtonText}>TUTUP & TERAPKAN</Text>
            </TouchableOpacity>
          </View>
        )}

      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: { flex: 1, backgroundColor: '#0A0A0A' },
  scrollContent: { padding: 20, paddingBottom: 40 },
  header: { paddingTop: 60, paddingHorizontal: 20, marginBottom: 20 },
  headerTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  title: { fontSize: 28, fontWeight: 'bold', color: '#00FF41' },
  userTag: { color: '#aaa', fontSize: 16 },
  logoutBtn: { backgroundColor: '#ff4444', paddingHorizontal: 12, paddingVertical: 8, borderRadius: 8 },
  logoutBtnText: { color: '#fff', fontWeight: '600', fontSize: 14 },

  profileIconBtn: { width: 50, height: 50, borderRadius: 25, backgroundColor: '#00FF41', justifyContent: 'center', alignItems: 'center' },
  profileIcon: { fontSize: 28 },

  scoreCard: { 
    backgroundColor: '#161616', 
    padding: 20, 
    borderRadius: 15, 
    borderWidth: 2,
    borderColor: '#00FF41',
    marginBottom: 25
  },
  scoreHeader: { marginBottom: 12 },
  scoreLabel: { color: '#aaa', fontSize: 12, fontWeight: 'bold' },

  reportSummary: { gap: 12 },
  reportItem: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 10, paddingHorizontal: 12, backgroundColor: '#1E1E1E', borderRadius: 10 },
  reportIcon: { fontSize: 28 },
  reportItemText: { flex: 1 },
  reportLabel: { color: '#888', fontSize: 11, fontWeight: '600', marginBottom: 2 },
  reportValue: { color: '#00FF41', fontSize: 16, fontWeight: 'bold' },

  scoreDisplay: { marginTop: 12, paddingVertical: 12, paddingHorizontal: 14, backgroundColor: '#1E1E1E', borderRadius: 10, borderLeftWidth: 3, borderLeftColor: '#00E0FF', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  scoreDisplayLabel: { color: '#aaa', fontSize: 12, fontWeight: '600' },
  scoreDisplayValue: { fontSize: 20, fontWeight: 'bold', color: '#00FF41' },

  emptyReport: { paddingVertical: 30, alignItems: 'center' },
  emptyReportText: { color: '#fff', fontSize: 16, fontWeight: '600', marginBottom: 8 },
  emptyReportSubtext: { color: '#888', fontSize: 12, textAlign: 'center' },

  ctaButton: { backgroundColor: '#00FF41', paddingVertical: 14, borderRadius: 12, marginBottom: 25, alignItems: 'center' },
  ctaButtonText: { color: '#000', fontWeight: 'bold', fontSize: 15 },

  sectionTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 15, marginTop: 10 },
  menuBtn: { backgroundColor: '#00FF41', padding: 20, borderRadius: 15, marginBottom: 12 },
  btnText: { fontWeight: 'bold', textAlign: 'center', color: '#000' },

  formContainer: { padding: 10 },
  backButton: { marginBottom: 20 },
  backButtonText: { color: '#00FF41', fontSize: 16, fontWeight: '600' },
  formTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginBottom: 8 },
  formSubtitle: { color: '#aaa', fontSize: 14, marginBottom: 25 },

  inputWrapper: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  input: {
    flex: 1,
    backgroundColor: '#1E1E1E',
    color: '#fff',
    padding: 15,
    borderRadius: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#00FF41',
  },
  inputUnit: { color: '#00FF41', fontSize: 16, fontWeight: 'bold', marginLeft: 10 },

  loadingContainer: { alignItems: 'center', paddingVertical: 40 },
  loadingText: { color: '#aaa', fontSize: 14, marginTop: 10 },

  submitButton: { backgroundColor: '#00FF41', padding: 18, borderRadius: 12, alignItems: 'center' },
  submitButtonText: { fontWeight: 'bold', fontSize: 16, color: '#000' },

  resultCard: {
    backgroundColor: '#1E1E1E',
    borderWidth: 2,
    borderColor: '#00FF41',
    padding: 30,
    borderRadius: 15,
    alignItems: 'center',
    marginBottom: 25,
  },
  resultDistance: { color: '#00FF41', fontSize: 48, fontWeight: 'bold' },
  resultLabel: { color: '#aaa', fontSize: 14, marginTop: 10 },

  suggestionBox: {
    backgroundColor: '#161616',
    borderLeftWidth: 4,
    borderLeftColor: '#00E0FF',
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
  },
  suggestionTitle: { color: '#00E0FF', fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  suggestionText: { color: '#ddd', fontSize: 14, lineHeight: 22 },

  recommendationsBox: { marginBottom: 25 },
  recommendationTitle: { color: '#fff', fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
  recommendationSubtitle: { color: '#888', fontSize: 12, marginBottom: 15 },

  foodGrid: { gap: 12 },
  foodCard: {
    backgroundColor: '#1E1E1E',
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#00FF41',
  },
  foodName: { color: '#00FF41', fontSize: 16, fontWeight: 'bold', marginBottom: 5 },
  foodScore: { color: '#00E0FF', fontSize: 12, marginBottom: 8 },
  foodBenefit: { color: '#ddd', fontSize: 13, lineHeight: 19 },
  noFoodText: { color: '#666', fontSize: 14, textAlign: 'center', padding: 20 },

  actionButton: {
    backgroundColor: '#00FF41',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 20,
  },
  actionButtonText: { fontWeight: 'bold', fontSize: 16, color: '#000' },

  subTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold', marginBottom: 20 },
  reportBox: { backgroundColor: '#161616', padding: 20, borderRadius: 15, marginBottom: 20 },
  reportTxt: { color: '#fff', fontSize: 16, marginBottom: 10 }
});