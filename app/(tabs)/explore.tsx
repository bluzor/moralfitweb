import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert, ActivityIndicator } from 'react-native';
import { fruitVegetableDatabase } from '@/constants/fruit-database';

interface DailyHabit {
  date: string;
  sleepHours: number;
  exerciseMinutes: number;
  timestamp: number;
}

export default function KebiasaanScreen() {
  const [habits, setHabits] = useState<DailyHabit[]>([]);
  const [sleepHours, setSleepHours] = useState('');
  const [exerciseMinutes, setExerciseMinutes] = useState('');
  const [runDistance, setRunDistance] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState('');

  const generateAIAnalysis = (distance: number, minutes: number) => {
    const speed = distance > 0 ? (distance / minutes * 60).toFixed(1) : 0; // km/h
    let analysis = '';
    let recommendation = '';

    if (minutes < 30) {
      analysis = '❌ Waktu olahraga kurang dari minimum (30 menit)';
      recommendation = 'Tingkatkan durasi lari Anda minimal 30 menit untuk hasil optimal';
    } else if (distance <= 2 && minutes >= 30) {
      analysis = '⚠️ Jarak pendek, tapi konsistensi sudah bagus!';
      recommendation = '💪 Cobalah tingkatkan jarak perlahan-lahan. Target: 5km dalam 30 menit';
    } else if (distance >= 3 && distance <= 5 && minutes >= 25) {
      analysis = '✅ Lari Anda sudah cukup bagus!';
      recommendation = '🎯 Pertahankan ritual ini & tingkatkan intensitas. Minum banyak air & istirahat cukup';
    } else if (distance > 5 && distance <= 10) {
      analysis = '🔥 Luar biasa! Lari Anda sangat bagus!';
      recommendation = '⭐ Jangan lupa recovery yang baik. Stretching minimal 10 menit & protein cukup';
    } else if (distance > 10) {
      analysis = '🏆 Wow! Performance luar biasa eksepsional!';
      recommendation = '🌟 Pastikan nutrisi & istirahat optimal. Marathon runner confirmed! 💯';
    }

    return `${analysis}\n\n${recommendation}`;
  };

  const getFoodRecommendations = (minutes: number) => {
    // Pilih rekomendasi berdasarkan durasi olahraga
    const recommendations = [
      { name: '🍌 Pisang', benefit: 'Kaya kalium, mengembalikan energi, mencegah kram otot' },
      { name: '🥤 Air + Elektrolit', benefit: 'Rehidrasi tubuh, ganti cairan yang hilang saat olahraga' },
      { name: '🍎 Apel', benefit: 'Antioksidan tinggi, pemulihan otot, menurunkan detak jantung yang cepat' },
      { name: '🥕 Wortel', benefit: 'Mineral lengkap, pemulihan, anti-inflamasi alami' },
      { name: '🥒 Timun', benefit: 'Hidrasi, mineral, menyegarkan setelah olahraga intens' },
    ];
    
    return recommendations.slice(0, Math.min(3, Math.ceil(minutes / 20)));
  };

  const getDailyQuote = () => {
    const quotes = [
      "💪 Tubuh yang kuat dimulai dengan pikiran yang kuat!",
      "🏃 Setiap langkah kecil adalah progres besar menuju kesehatan!",
      "⚡ Olahraga hari ini adalah investasi kesehatan Anda!",
      "🔥 Jangan berhenti sampai Anda bangga dengan diri sendiri!",
      "🎯 Kesehatan adalah kekayaan terbesar - jaga dengan baik!",
      "💯 Keluar dari zona nyaman adalah cara terbaik berkembang!",
      "🌟 Anda lebih kuat dari yang Anda kira. Buktikan sekarang!",
      "🚀 Konsistensi adalah kunci menuju kesuksesan fitness!",
      "😎 Versi terbaik dirimu menunggu - mulai hari ini!",
      "✨ Tubuh Anda adalah pabrik kesehatan - rawat dengan baik!"
    ];
    
    const today = new Date().getDate();
    return quotes[today % quotes.length];
  };

  const handleAddHabit = () => {
    const sleep = parseFloat(sleepHours);
    const exercise = parseInt(exerciseMinutes);
    const distance = runDistance ? parseFloat(runDistance) : 0;

    if (!sleepHours.trim() || !exerciseMinutes.trim() || isNaN(sleep) || isNaN(exercise)) {
      Alert.alert('Error', 'Masukkan jumlah tidur dan olahraga yang valid');
      return;
    }

    if (sleep < 0 || sleep > 24) {
      Alert.alert('Error', 'Tidur harus antara 0-24 jam');
      return;
    }

    if (exercise < 30) {
      Alert.alert('Error', 'Olahraga minimal 30 menit 💪');
      return;
    }

    if (exercise > 1440) {
      Alert.alert('Error', 'Olahraga maksimal 1440 menit');
      return;
    }

    if (distance && distance < 0) {
      Alert.alert('Error', 'Jarak tidak boleh negatif');
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      const today = new Date().toLocaleDateString('id-ID');
      
      const analysis = distance > 0 ? generateAIAnalysis(distance, exercise) : '';
      
      const newHabit: DailyHabit = {
        date: today,
        sleepHours: sleep,
        exerciseMinutes: exercise,
        timestamp: Date.now()
      };

      setHabits([newHabit, ...habits]);
      setSleepHours('');
      setExerciseMinutes('');
      setRunDistance('');
      
      if (distance > 0) {
        setAiAnalysis(analysis);
        setTimeout(() => {
          setAiAnalysis('');
          setShowForm(false);
        }, 5000);
      } else {
        setShowForm(false);
      }
      
      Alert.alert('Sukses', '✅ Laporan harian Anda berhasil dicatat!');
    }, 800);
  };

  const getSleepStatus = (hours: number) => {
    if (hours >= 8) return { label: 'Istirahat Optimal 😴', color: '#00FF41' };
    if (hours >= 6) return { label: 'Cukup Baik 💤', color: '#00E0FF' };
    if (hours >= 4) return { label: 'Kurang ⚠️', color: '#FFD700' };
    return { label: 'Sangat Kurang 🔴', color: '#ff4444' };
  };

  const getExerciseStatus = (minutes: number) => {
    if (minutes >= 90) return { label: 'Luar Biasa! 🔥', color: '#00FF41' };
    if (minutes >= 60) return { label: 'Sangat Bagus 💪', color: '#00FF41' };
    if (minutes >= 30) return { label: 'Bagus 👍', color: '#00E0FF' };
    return { label: 'Belum Cukup', color: '#ff4444' };
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Laporan Harian</Text>
          <Text style={styles.headerSubtitle}>Catat tidur & olahraga Anda setiap hari</Text>
        </View>

        {/* Daily Stats */}
        {habits.length > 0 && (
          <View style={styles.statsSection}>
            <Text style={styles.statsTitle}>📊 Statistik Hari Ini</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statCard}>
                <Text style={styles.statIcon}>😴</Text>
                <Text style={styles.statValue}>{habits[0]?.sleepHours || 0} jam</Text>
                <Text style={styles.statLabel}>Tidur</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statIcon}>🏃</Text>
                <Text style={styles.statValue}>{habits[0]?.exerciseMinutes || 0} min</Text>
                <Text style={styles.statLabel}>Olahraga</Text>
              </View>
            </View>
          </View>
        )}

        {/* AI Analysis Result */}
        {aiAnalysis && (
          <View style={styles.aiAnalysisCard}>
            <Text style={styles.aiTitle}>🤖 AI Analysis</Text>
            <Text style={styles.aiText}>{aiAnalysis}</Text>
          </View>
        )}

        {/* Input Form */}
        {!showForm ? (
          <TouchableOpacity 
            style={styles.addButton}
            onPress={() => setShowForm(true)}
          >
            <Text style={styles.addButtonText}>➕ Isi Laporan Hari Ini</Text>
          </TouchableOpacity>
        ) : (
          <View style={styles.formCard}>
            <View style={styles.formHeader}>
              <Text style={styles.formTitle}>Laporan Harian Saya</Text>
              <TouchableOpacity onPress={() => setShowForm(false)}>
                <Text style={styles.closeButton}>✕</Text>
              </TouchableOpacity>
            </View>

            {/* Sleep Input */}
            <View style={styles.inputSection}>
              <Text style={styles.inputLabel}>😴 Berapa Jam Anda Tidur?</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  placeholder="Contoh: 7.5"
                  placeholderTextColor="#666"
                  keyboardType="decimal-pad"
                  value={sleepHours}
                  onChangeText={setSleepHours}
                  editable={!isLoading}
                />
                <Text style={styles.inputUnit}>jam</Text>
              </View>
            </View>

            {/* Exercise Input */}
            <View style={styles.inputSection}>
              <Text style={styles.inputLabel}>🏃 Berapa Menit Anda Olahraga?</Text>
              <Text style={styles.minNote}>✓ Minimal 30 menit</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  placeholder="Contoh: 45"
                  placeholderTextColor="#666"
                  keyboardType="number-pad"
                  value={exerciseMinutes}
                  onChangeText={setExerciseMinutes}
                  editable={!isLoading}
                />
                <Text style={styles.inputUnit}>menit</Text>
              </View>
            </View>

            {/* Distance Input (Optional) */}
            <View style={styles.inputSection}>
              <Text style={styles.inputLabel}>🏃‍♂️ Berapa Km Jarak Lari? (Opsional)</Text>
              <Text style={styles.optionalNote}>Opsional - untuk AI analysis</Text>
              <View style={styles.inputWrapper}>
                <TextInput
                  style={styles.input}
                  placeholder="Contoh: 5"
                  placeholderTextColor="#666"
                  keyboardType="decimal-pad"
                  value={runDistance}
                  onChangeText={setRunDistance}
                  editable={!isLoading}
                />
                <Text style={styles.inputUnit}>km</Text>
              </View>
            </View>

            {/* Submit Button */}
            {isLoading ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color="#00FF41" />
                <Text style={styles.loadingText}>Menyimpan laporan...</Text>
              </View>
            ) : (
              <TouchableOpacity 
                style={styles.submitButton}
                onPress={handleAddHabit}
              >
                <Text style={styles.submitButtonText}>✓ SIMPAN LAPORAN</Text>
              </TouchableOpacity>
            )}
          </View>
        )}

        {/* History / Daily Report */}
        {habits.length > 0 && (
          <View style={styles.historySection}>
            <Text style={styles.historyTitle}>📋 Riwayat Laporan Harian</Text>
            {habits.map((habit, index) => {
              const sleepStatus = getSleepStatus(habit.sleepHours);
              const exerciseStatus = getExerciseStatus(habit.exerciseMinutes);

              return (
                <View key={index} style={styles.reportCard}>
                  <View style={styles.reportDate}>
                    <Text style={styles.reportDateText}>{habit.date}</Text>
                  </View>

                  <View style={styles.reportContent}>
                    {/* Sleep Report */}
                    <View style={styles.reportItem}>
                      <View style={styles.reportItemLeft}>
                        <Text style={styles.reportIcon}>😴</Text>
                        <View>
                          <Text style={styles.reportValue}>{habit.sleepHours} jam tidur</Text>
                          <Text style={[styles.reportStatus, { color: sleepStatus.color }]}>
                            {sleepStatus.label}
                          </Text>
                        </View>
                      </View>
                    </View>

                    {/* Exercise Report */}
                    <View style={styles.reportItem}>
                      <View style={styles.reportItemLeft}>
                        <Text style={styles.reportIcon}>🏃</Text>
                        <View>
                          <Text style={styles.reportValue}>{habit.exerciseMinutes} menit olahraga</Text>
                          <Text style={[styles.reportStatus, { color: exerciseStatus.color }]}>
                            {exerciseStatus.label}
                          </Text>
                        </View>
                      </View>
                    </View>

                    {/* Score */}
                    <View style={styles.scoreBox}>
                      <Text style={styles.scoreLabel}>Skor Harian</Text>
                      <Text style={styles.scoreValue}>
                        {Math.round(((habit.sleepHours / 8) * 50 + (Math.min(habit.exerciseMinutes, 120) / 120) * 50))}%
                      </Text>
                    </View>

                    {/* Daily Quote */}
                    <View style={styles.quoteBox}>
                      <Text style={styles.quoteText}>{getDailyQuote()}</Text>
                    </View>

                    {/* Food Recommendations */}
                    <View style={styles.recommendationSection}>
                      <Text style={styles.recommendationTitle}>🍎 Rekomendasi Makanan Setelah Olahraga</Text>
                      <View style={styles.recommendationList}>
                        {getFoodRecommendations(habit.exerciseMinutes).map((food, idx) => (
                          <View key={idx} style={styles.foodItem}>
                            <Text style={styles.foodName}>{food.name}</Text>
                            <Text style={styles.foodBenefit}>{food.benefit}</Text>
                          </View>
                        ))}
                      </View>
                    </View>
                  </View>
                </View>
              );
            })}
          </View>
        )}

        {/* Empty State */}
        {habits.length === 0 && !showForm && (
          <View style={styles.emptyState}>
            <Text style={styles.emptyStateIcon}>📝</Text>
            <Text style={styles.emptyStateTitle}>Belum Ada Laporan</Text>
            <Text style={styles.emptyStateText}>Mulai catat laporan harian Anda sekarang!</Text>
          </View>
        )}

      </ScrollView>
    </View>
  );


}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0A0A0A' },
  scrollContent: { padding: 20, paddingBottom: 100 },
  header: { marginBottom: 25 },
  headerTitle: { fontSize: 26, fontWeight: 'bold', color: '#fff', marginBottom: 5 },
  headerSubtitle: { color: '#888', fontSize: 13 },
  
  statsSection: { marginBottom: 25 },
  statsTitle: { fontSize: 14, fontWeight: 'bold', color: '#fff', marginBottom: 12 },
  statsGrid: { flexDirection: 'row', gap: 12 },
  statCard: {
    flex: 1,
    backgroundColor: '#161616',
    borderWidth: 1,
    borderColor: '#00FF41',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  statIcon: { fontSize: 32, marginBottom: 8 },
  statValue: { fontSize: 18, fontWeight: 'bold', color: '#00FF41', marginBottom: 4 },
  statLabel: { fontSize: 11, color: '#888', fontWeight: '600' },

  addButton: {
    backgroundColor: '#00FF41',
    borderRadius: 12,
    paddingVertical: 16,
    marginBottom: 20,
    alignItems: 'center',
  },
  addButtonText: { fontWeight: 'bold', fontSize: 15, color: '#000' },

  formCard: {
    backgroundColor: '#161616',
    borderWidth: 1,
    borderColor: '#00FF41',
    borderRadius: 15,
    padding: 18,
    marginBottom: 25,
  },
  formHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 18,
  },
  formTitle: { fontSize: 16, fontWeight: 'bold', color: '#fff' },
  closeButton: { fontSize: 20, color: '#888', fontWeight: 'bold' },

  inputSection: { marginBottom: 18 },
  inputLabel: { fontSize: 13, fontWeight: '600', color: '#fff', marginBottom: 6 },
  minNote: { fontSize: 11, color: '#00E0FF', fontWeight: '500', marginBottom: 8 },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  input: {
    flex: 1,
    backgroundColor: '#1E1E1E',
    color: '#fff',
    padding: 12,
    borderRadius: 10,
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#00FF41',
  },
  inputUnit: { color: '#00FF41', fontSize: 13, fontWeight: '600', width: 40 },
  optionalNote: { fontSize: 11, color: '#FFD700', fontWeight: '500', marginBottom: 8 },

  aiAnalysisCard: {
    backgroundColor: '#161616',
    borderWidth: 2,
    borderColor: '#00E0FF',
    borderRadius: 15,
    padding: 16,
    marginBottom: 20,
  },
  aiTitle: { fontSize: 14, fontWeight: 'bold', color: '#00E0FF', marginBottom: 8 },
  aiText: { color: '#fff', fontSize: 13, lineHeight: 20, fontWeight: '500' },

  loadingContainer: { alignItems: 'center', paddingVertical: 30 },
  loadingText: { color: '#aaa', fontSize: 13, marginTop: 10 },

  submitButton: {
    backgroundColor: '#00FF41',
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: 'center',
  },
  submitButtonText: { fontWeight: 'bold', fontSize: 15, color: '#000' },

  historySection: { marginBottom: 25 },
  historyTitle: { fontSize: 16, fontWeight: 'bold', color: '#fff', marginBottom: 12 },
  reportCard: {
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#333',
    overflow: 'hidden',
    marginBottom: 12,
  },
  reportDate: {
    backgroundColor: '#00FF41',
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  reportDateText: { fontSize: 12, fontWeight: 'bold', color: '#000' },
  reportContent: { padding: 14 },
  reportItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  reportItemLeft: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  reportIcon: { fontSize: 24 },
  reportValue: { fontSize: 14, fontWeight: 'bold', color: '#fff' },
  reportStatus: { fontSize: 11, marginTop: 2, fontWeight: '600' },
  
  scoreBox: {
    backgroundColor: '#161616',
    borderLeftWidth: 3,
    borderLeftColor: '#00E0FF',
    padding: 12,
    borderRadius: 8,
    marginTop: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  scoreLabel: { color: '#aaa', fontSize: 12, fontWeight: '600' },
  scoreValue: { fontSize: 18, fontWeight: 'bold', color: '#00FF41' },

  quoteBox: {
    backgroundColor: '#FFD700',
    borderRadius: 10,
    padding: 12,
    marginTop: 12,
  },
  quoteText: { color: '#000', fontSize: 12, fontWeight: '600', textAlign: 'center', lineHeight: 18 },

  recommendationSection: { marginTop: 14 },
  recommendationTitle: { fontSize: 12, fontWeight: 'bold', color: '#00FF41', marginBottom: 8 },
  recommendationList: { gap: 8 },
  foodItem: {
    backgroundColor: '#161616',
    borderLeftWidth: 3,
    borderLeftColor: '#00E0FF',
    padding: 10,
    borderRadius: 8,
  },
  foodName: { fontSize: 12, fontWeight: 'bold', color: '#fff', marginBottom: 3 },
  foodBenefit: { fontSize: 11, color: '#aaa', lineHeight: 16 },

  emptyState: { alignItems: 'center', paddingVertical: 60 },
  emptyStateIcon: { fontSize: 56, marginBottom: 16 },
  emptyStateTitle: { fontSize: 18, fontWeight: 'bold', color: '#fff', marginBottom: 8 },
  emptyStateText: { color: '#888', fontSize: 13, textAlign: 'center', fontStyle: 'italic' },
});
