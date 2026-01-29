import React, { useContext } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { AuthContext } from '@/context/auth-context';
import { useRouter } from 'expo-router';

export default function ProfilScreen() {
  const { user, logout } = useContext(AuthContext);
  const router = useRouter();

  const handleLogout = async () => {
    Alert.alert('Logout', 'Apakah Anda yakin ingin logout?', [
      { text: 'Batal', onPress: () => {} },
      {
        text: 'Ya, Logout',
        onPress: async () => {
          try {
            await logout();
            router.push('/login');
          } catch (error) {
            console.log('Error during logout:', error);
          }
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Profil</Text>
          <Text style={styles.headerSubtitle}>Kelola informasi akun Anda</Text>
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{user?.name?.charAt(0).toUpperCase() || 'U'}</Text>
            </View>
          </View>
          
          <Text style={styles.userName}>{user?.name || 'User'}</Text>
          <Text style={styles.userEmail}>{user?.email || 'email@example.com'}</Text>
        </View>

        {/* Stats Section */}
        <View style={styles.statsSection}>
          <Text style={styles.sectionTitle}>Statistik Akun</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statCard}>
              <Text style={styles.statIcon}>📅</Text>
              <Text style={styles.statLabel}>Bergabung</Text>
              <Text style={styles.statValue}>Jan 2026</Text>
            </View>
            <View style={styles.statCard}>
              <Text style={styles.statIcon}>⭐</Text>
              <Text style={styles.statLabel}>Status</Text>
              <Text style={styles.statValue}>Aktif</Text>
            </View>
          </View>
        </View>

        {/* Account Settings */}
        <View style={styles.settingsSection}>
          <Text style={styles.sectionTitle}>Pengaturan Akun</Text>
          
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingIcon}>
              <Text style={styles.settingIconText}>🔒</Text>
            </View>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Ubah Password</Text>
              <Text style={styles.settingSubtitle}>Tingkatkan keamanan akun Anda</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingIcon}>
              <Text style={styles.settingIconText}>🔔</Text>
            </View>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Notifikasi</Text>
              <Text style={styles.settingSubtitle}>Atur preferensi notifikasi</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingIcon}>
              <Text style={styles.settingIconText}>🌙</Text>
            </View>
            <View style={styles.settingContent}>
              <Text style={styles.settingTitle}>Tema</Text>
              <Text style={styles.settingSubtitle}>Mode gelap/terang</Text>
            </View>
            <Text style={styles.settingArrow}>›</Text>
          </TouchableOpacity>
        </View>

        {/* Information */}
        <View style={styles.infoSection}>
          <Text style={styles.sectionTitle}>Informasi</Text>
          
          <TouchableOpacity style={styles.infoItem}>
            <View style={styles.infoIcon}>
              <Text style={styles.infoIconText}>ℹ️</Text>
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>Tentang MoralFit</Text>
              <Text style={styles.infoSubtitle}>v1.0.0</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.infoItem}>
            <View style={styles.infoIcon}>
              <Text style={styles.infoIconText}>📋</Text>
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>Kebijakan Privasi</Text>
              <Text style={styles.infoSubtitle}>Pelajari cara kami menjaga data Anda</Text>
            </View>
          </TouchableOpacity>

          <TouchableOpacity style={styles.infoItem}>
            <View style={styles.infoIcon}>
              <Text style={styles.infoIconText}>⚖️</Text>
            </View>
            <View style={styles.infoContent}>
              <Text style={styles.infoTitle}>Syarat & Ketentuan</Text>
              <Text style={styles.infoSubtitle}>Baca syarat layanan kami</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Danger Zone */}
        <View style={styles.dangerZone}>
          <TouchableOpacity 
            style={styles.logoutButton}
            onPress={handleLogout}
          >
            <Text style={styles.logoutButtonText}>🚪 Logout</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.deleteButton}>
            <Text style={styles.deleteButtonText}>🗑️ Hapus Akun</Text>
          </TouchableOpacity>
        </View>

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

  // Profile Card
  profileCard: {
    backgroundColor: '#161616',
    borderWidth: 2,
    borderColor: '#00FF41',
    borderRadius: 15,
    padding: 25,
    alignItems: 'center',
    marginBottom: 25,
  },
  avatarContainer: { marginBottom: 16 },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#00FF41',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: { fontSize: 36, fontWeight: 'bold', color: '#000' },
  userName: { fontSize: 22, fontWeight: 'bold', color: '#fff', marginBottom: 5 },
  userEmail: { fontSize: 13, color: '#888' },

  // Stats
  statsSection: { marginBottom: 25 },
  statsGrid: { flexDirection: 'row', gap: 12 },
  statCard: {
    flex: 1,
    backgroundColor: '#1E1E1E',
    borderWidth: 1,
    borderColor: '#333',
    borderRadius: 12,
    padding: 15,
    alignItems: 'center',
  },
  statIcon: { fontSize: 28, marginBottom: 8 },
  statLabel: { fontSize: 11, color: '#888', fontWeight: '600', marginBottom: 5 },
  statValue: { fontSize: 14, fontWeight: 'bold', color: '#00FF41' },

  // Settings Section
  settingsSection: { marginBottom: 25 },
  sectionTitle: { fontSize: 16, fontWeight: 'bold', color: '#fff', marginBottom: 12 },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#333',
  },
  settingIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#161616',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingIconText: { fontSize: 20 },
  settingContent: { flex: 1 },
  settingTitle: { fontSize: 14, fontWeight: '600', color: '#fff', marginBottom: 3 },
  settingSubtitle: { fontSize: 12, color: '#888' },
  settingArrow: { fontSize: 18, color: '#00FF41', fontWeight: 'bold' },

  // Info Section
  infoSection: { marginBottom: 25 },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#333',
  },
  infoIcon: {
    width: 44,
    height: 44,
    borderRadius: 10,
    backgroundColor: '#161616',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  infoIconText: { fontSize: 20 },
  infoContent: { flex: 1 },
  infoTitle: { fontSize: 14, fontWeight: '600', color: '#fff', marginBottom: 3 },
  infoSubtitle: { fontSize: 12, color: '#888' },

  // Danger Zone
  dangerZone: { marginBottom: 30 },
  logoutButton: {
    backgroundColor: '#ff4444',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#cc0000',
  },
  logoutButtonText: { fontWeight: 'bold', fontSize: 15, color: '#fff' },
  deleteButton: {
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#ff4444',
  },
  deleteButtonText: { fontWeight: 'bold', fontSize: 15, color: '#ff4444' },
});
