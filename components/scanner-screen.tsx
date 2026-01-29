import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Image,
  ActivityIndicator,
  Alert,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { FruitVegetable, fruitVegetableDatabase, getRandomProduct } from '@/constants/fruit-database';

interface ScannerScreenProps {
  onBack: () => void;
  onResultFound: (result: FruitVegetable) => void;
}

export const ScannerScreen: React.FC<ScannerScreenProps> = ({ onBack, onResultFound }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<FruitVegetable | null>(null);

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 1,
      });

      if (!result.canceled) {
        setSelectedImage(result.assets[0].uri);
        setScanResult(null);
      }
    } catch (error) {
      Alert.alert('Error', 'Gagal memilih gambar');
    }
  };

  const startScanning = async () => {
    if (!selectedImage) {
      Alert.alert('Error', 'Pilih gambar terlebih dahulu');
      return;
    }

    setIsScanning(true);
    // Simulasi scanning process
    setTimeout(() => {
      setIsScanning(false);
      // Pilih produk random dari database
      const result = getRandomProduct();
      setScanResult(result);
    }, 2000);
  };

  const handleUseResult = () => {
    if (scanResult) {
      onResultFound(scanResult);
    }
  };

  if (scanResult) {
    return (
      <ScrollView style={styles.container} contentContainerStyle={styles.resultContainer}>
        <View style={styles.resultBox}>
          <View style={styles.resultImageContainer}>
            {selectedImage && <Image source={{ uri: selectedImage }} style={styles.resultImage} />}
          </View>

          <Text style={styles.productName}>{scanResult.name}</Text>

          <View style={styles.infoSection}>
            <Text style={styles.sectionTitle}>📊 Skor Kesehatan</Text>
            <View style={styles.scoreBar}>
              <View style={[styles.scoreBarFill, { width: `${scanResult.skor}%` }]} />
            </View>
            <Text style={styles.scoreText}>{scanResult.skor}/100 - Sangat Bagus!</Text>
          </View>

          <View style={styles.infoSection}>
            <Text style={styles.sectionTitle}>🌱 Kandungan Gizi</Text>
            <View style={styles.kandunganContainer}>
              {scanResult.kandungan.map((item, index) => (
                <View key={index} style={styles.kandunganBadge}>
                  <Text style={styles.kandunganText}>{item}</Text>
                </View>
              ))}
            </View>
          </View>

          <View style={styles.infoSection}>
            <Text style={styles.sectionTitle}>💪 Manfaat</Text>
            {scanResult.manfaat.map((manfaat, index) => (
              <Text key={index} style={styles.manfaatText}>
                • {manfaat}
              </Text>
            ))}
          </View>

          <View style={styles.infoSection}>
            <Text style={styles.sectionTitle}>✅ Keterangan</Text>
            <Text style={styles.keteranganText}>{scanResult.bagusUntuk}</Text>
          </View>

          <View style={styles.infoSection}>
            <Text style={styles.sectionTitle}>🌍 Lingkungan</Text>
            <Text style={styles.ecoText}>Status: {scanResult.ekoBudaya}</Text>
            <Text style={styles.ecoText}>Emisi: {scanResult.emisiKarbon}</Text>
          </View>

          <TouchableOpacity style={styles.useButton} onPress={handleUseResult}>
            <Text style={styles.useButtonText}>Gunakan Hasil & Lanjutkan</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.scanAgainButton} onPress={() => setScanResult(null)}>
            <Text style={styles.scanAgainButtonText}>Scan Lagi</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Text style={styles.backButtonText}>Kembali</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Ethical Nutri-Scanner</Text>
      <Text style={styles.subtitle}>Scan buah/sayuran untuk info gizi & manfaat</Text>

      <View style={styles.imagePickerContainer}>
        {selectedImage ? (
          <Image source={{ uri: selectedImage }} style={styles.previewImage} />
        ) : (
          <View style={styles.placeholderBox}>
            <Text style={styles.placeholderText}>📸</Text>
            <Text style={styles.placeholderLabel}>Belum ada gambar</Text>
          </View>
        )}
      </View>

      <TouchableOpacity style={styles.pickButton} onPress={pickImage}>
        <Text style={styles.pickButtonText}>📱 Pilih Gambar dari Gallery</Text>
      </TouchableOpacity>

      {selectedImage && (
        <TouchableOpacity
          style={[styles.scanButton, isScanning && styles.scanButtonDisabled]}
          onPress={startScanning}
          disabled={isScanning}
        >
          {isScanning ? (
            <ActivityIndicator color="#fff" size="large" />
          ) : (
            <Text style={styles.scanButtonText}>🔍 Mulai Scanning</Text>
          )}
        </TouchableOpacity>
      )}

      <View style={styles.suggestionsContainer}>
        <Text style={styles.suggestionsTitle}>💡 Coba Produk Ini:</Text>
        <View style={styles.suggestionsGrid}>
          {fruitVegetableDatabase.slice(0, 4).map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.suggestionItem}
              onPress={() => {
                setScanResult(item);
                setSelectedImage(null);
              }}
            >
              <Text style={styles.suggestionItemText}>{item.name}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <TouchableOpacity style={styles.backButton} onPress={onBack}>
        <Text style={styles.backButtonText}>Batal</Text>
      </TouchableOpacity>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
  resultContainer: {
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#00E0FF',
    marginBottom: 8,
  },
  subtitle: {
    color: '#aaa',
    fontSize: 14,
    marginBottom: 24,
  },
  imagePickerContainer: {
    marginBottom: 20,
    borderRadius: 12,
    overflow: 'hidden',
  },
  previewImage: {
    width: '100%',
    height: 250,
    borderRadius: 12,
  },
  placeholderBox: {
    width: '100%',
    height: 250,
    backgroundColor: '#1E1E1E',
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    borderStyle: 'dashed',
    borderWidth: 2,
    borderColor: '#00E0FF',
  },
  placeholderText: {
    fontSize: 50,
    marginBottom: 8,
  },
  placeholderLabel: {
    color: '#888',
    fontSize: 14,
  },
  pickButton: {
    backgroundColor: '#00E0FF',
    borderRadius: 10,
    paddingVertical: 14,
    marginBottom: 12,
    alignItems: 'center',
  },
  pickButtonText: {
    color: '#000',
    fontWeight: '600',
    fontSize: 15,
  },
  scanButton: {
    backgroundColor: '#00FF41',
    borderRadius: 10,
    paddingVertical: 16,
    marginBottom: 20,
    alignItems: 'center',
  },
  scanButtonDisabled: {
    opacity: 0.6,
  },
  scanButtonText: {
    color: '#000',
    fontWeight: '700',
    fontSize: 16,
  },
  suggestionsContainer: {
    marginBottom: 20,
  },
  suggestionsTitle: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
    marginBottom: 12,
  },
  suggestionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 8,
  },
  suggestionItem: {
    width: '48%',
    backgroundColor: '#1E1E1E',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#00E0FF',
  },
  suggestionItemText: {
    color: '#00E0FF',
    fontWeight: '600',
  },
  resultBox: {
    backgroundColor: '#0A0A0A',
  },
  resultImageContainer: {
    marginBottom: 20,
    borderRadius: 12,
    overflow: 'hidden',
  },
  resultImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
  },
  productName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#00FF41',
    marginBottom: 20,
    textAlign: 'center',
  },
  infoSection: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#00E0FF',
    marginBottom: 12,
  },
  scoreBar: {
    width: '100%',
    height: 12,
    backgroundColor: '#1E1E1E',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 8,
  },
  scoreBarFill: {
    height: '100%',
    backgroundColor: '#00FF41',
  },
  scoreText: {
    color: '#aaa',
    fontSize: 13,
  },
  kandunganContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  kandunganBadge: {
    backgroundColor: '#1E1E1E',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#00E0FF',
  },
  kandunganText: {
    color: '#00E0FF',
    fontSize: 12,
    fontWeight: '600',
  },
  manfaatText: {
    color: '#ddd',
    fontSize: 14,
    marginBottom: 8,
    lineHeight: 20,
  },
  keteranganText: {
    color: '#aaa',
    fontSize: 14,
    lineHeight: 22,
    backgroundColor: '#1E1E1E',
    padding: 12,
    borderRadius: 8,
  },
  ecoText: {
    color: '#00FF41',
    fontSize: 14,
    marginBottom: 6,
    fontWeight: '600',
  },
  useButton: {
    backgroundColor: '#00FF41',
    borderRadius: 10,
    paddingVertical: 14,
    marginBottom: 12,
    alignItems: 'center',
  },
  useButtonText: {
    color: '#000',
    fontWeight: '700',
    fontSize: 16,
  },
  scanAgainButton: {
    backgroundColor: '#00E0FF',
    borderRadius: 10,
    paddingVertical: 12,
    marginBottom: 12,
    alignItems: 'center',
  },
  scanAgainButtonText: {
    color: '#000',
    fontWeight: '600',
    fontSize: 15,
  },
  backButton: {
    backgroundColor: '#333',
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: 'center',
  },
  backButtonText: {
    color: '#aaa',
    fontWeight: '600',
    fontSize: 15,
  },
});
