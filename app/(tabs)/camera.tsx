import { useState, useRef } from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Text,
  ActivityIndicator,
  Alert,
  TextInput,
  Keyboard,
  Platform,
} from 'react-native';
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { analyzeFood, NutritionInfo } from '@/services/gemini';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { IconSymbol } from '@/components/ui/icon-symbol';
import { TopBar } from '@/components/top-bar';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { router } from 'expo-router';

export default function CameraScreen() {
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const [showCamera, setShowCamera] = useState(false);
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [nutritionInfo, setNutritionInfo] = useState<NutritionInfo | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [contextText, setContextText] = useState('');
  const cameraRef = useRef<CameraView | null>(null);
  const colorScheme = useColorScheme();
  const isDark = colorScheme === 'dark';

  const openCamera = async () => {
    if (!permission?.granted) {
      const result = await requestPermission();
      if (!result.granted) {
        Alert.alert('Permission Required', 'Camera permission is needed to take photos');
        return;
      }
    }
    setShowCamera(true);
  };

  const takePicture = async () => {
    if (cameraRef.current) {
      try {
        const photo = await cameraRef.current.takePictureAsync();
        if (photo?.uri) {
          setImageUri(photo.uri);
          setShowCamera(false);
          Keyboard.dismiss();
        }
      } catch (error) {
        console.error('Error taking picture:', error);
        Alert.alert('Error', 'Failed to take picture. Please try again.');
      }
    }
  };

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        quality: 1,
      });

      if (!result.canceled && result.assets[0]) {
        setImageUri(result.assets[0].uri);
      }
    } catch (error) {
      console.error('Error picking image:', error);
      Alert.alert('Error', 'Failed to pick image. Please try again.');
    }
  };

  const analyzeImage = async () => {
    if (!imageUri) return;

    setIsAnalyzing(true);
    setNutritionInfo(null);
    try {
      const result = await analyzeFood(imageUri);
      setNutritionInfo(result);
      // Navigate to home with the result (can be implemented later)
      Alert.alert('Success!', `Analyzed: ${result.foodName}`);
      // Reset
      setImageUri(null);
      setContextText('');
    } catch (error) {
      Alert.alert(
        'Analysis Failed',
        error instanceof Error ? error.message : 'Failed to analyze the image'
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetScreen = () => {
    setImageUri(null);
    setNutritionInfo(null);
    setContextText('');
    setShowCamera(false);
  };

  return (
    <ThemedView style={styles.container}>
      <TopBar title="Add Meal" />
      <LinearGradient
        colors={isDark ? ['#1a1a2e', '#16213e'] : ['#e3f2fd', '#bbdefb']}
        style={styles.gradient}
      >
        <View style={styles.content}>

          {/* Context Input */}
          <View style={styles.inputContainer}>
            <ThemedText style={styles.inputLabel}>Add context (optional)</ThemedText>
            <TextInput
              style={[
                styles.textInput,
                {
                  backgroundColor: isDark ? '#2d4059' : '#fff',
                  color: isDark ? '#fff' : '#000',
                }
              ]}
              placeholder="e.g., 'Large portion' or 'Extra cheese'"
              placeholderTextColor={isDark ? '#888' : '#999'}
              value={contextText}
              onChangeText={setContextText}
              multiline
              numberOfLines={3}
            />
          </View>

          {/* Image Preview / Camera Inline */}
          {showCamera ? (
            <View style={styles.cameraInlineContainer}>
              <CameraView
                style={styles.cameraInline}
                facing={facing}
                ref={cameraRef}
              >
                <LinearGradient
                  colors={['rgba(0,0,0,0.4)', 'transparent', 'rgba(0,0,0,0.4)']}
                  style={styles.cameraInlineOverlay}
                >
                  {/* Top Controls */}
                  <View style={styles.inlineTopControls}>
                    <TouchableOpacity
                      style={styles.inlineControlButton}
                      onPress={() => setShowCamera(false)}
                    >
                      <IconSymbol name="xmark" size={20} color="#fff" />
                    </TouchableOpacity>
                    <TouchableOpacity
                      style={styles.inlineControlButton}
                      onPress={() => setFacing(facing === 'back' ? 'front' : 'back')}
                    >
                      <IconSymbol name="arrow.triangle.2.circlepath.camera" size={20} color="#fff" />
                    </TouchableOpacity>
                  </View>

                  {/* Capture Button */}
                  <View style={styles.inlineBottomControls}>
                    <TouchableOpacity style={styles.inlineCaptureButton} onPress={takePicture}>
                      <View style={styles.inlineCaptureButtonInner} />
                    </TouchableOpacity>
                  </View>
                </LinearGradient>
              </CameraView>
            </View>
          ) : imageUri ? (
            <View style={styles.imagePreviewContainer}>
              <Image source={{ uri: imageUri }} style={styles.imagePreview} />
              <TouchableOpacity style={styles.removeImageButton} onPress={resetScreen}>
                <IconSymbol name="xmark.circle.fill" size={32} color="#ff3b30" />
              </TouchableOpacity>
            </View>
          ) : (
            <View style={[styles.placeholderContainer, { backgroundColor: isDark ? '#2d4059' : '#fff' }]}>
              <IconSymbol name="camera.fill" size={64} color={isDark ? '#666' : '#ccc'} />
              <ThemedText style={styles.placeholderText}>No image selected</ThemedText>
            </View>
          )}

          {/* Action Buttons */}
          <View style={styles.buttonContainer}>
            {!imageUri ? (
              <>
                <TouchableOpacity style={styles.actionButton} onPress={openCamera}>
                  <LinearGradient
                    colors={['#667eea', '#764ba2']}
                    style={styles.buttonGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <IconSymbol name="camera.fill" size={24} color="#fff" />
                    <Text style={styles.buttonText}>Take Photo</Text>
                  </LinearGradient>
                </TouchableOpacity>

                <TouchableOpacity style={styles.actionButton} onPress={pickImage}>
                  <LinearGradient
                    colors={['#f093fb', '#f5576c']}
                    style={styles.buttonGradient}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                  >
                    <IconSymbol name="photo.fill" size={24} color="#fff" />
                    <Text style={styles.buttonText}>Choose Photo</Text>
                  </LinearGradient>
                </TouchableOpacity>
              </>
            ) : (
              <TouchableOpacity
                style={styles.actionButton}
                onPress={analyzeImage}
                disabled={isAnalyzing}
              >
                <LinearGradient
                  colors={['#34c759', '#30d158']}
                  style={styles.buttonGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  {isAnalyzing ? (
                    <ActivityIndicator color="#fff" />
                  ) : (
                    <>
                      <IconSymbol name="sparkles" size={24} color="#fff" />
                      <Text style={styles.buttonText}>Analyze Food</Text>
                    </>
                  )}
                </LinearGradient>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </LinearGradient>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
  },
  content: {
    flex: 1,
    padding: 20,
    paddingTop: 120,
    paddingBottom: 100,
  },
  inputContainer: {
    marginBottom: 24,
  },
  inputLabel: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  textInput: {
    borderRadius: 16,
    padding: 16,
    fontSize: 16,
    minHeight: 100,
    textAlignVertical: 'top',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  placeholderContainer: {
    height: 280,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  placeholderText: {
    marginTop: 16,
    fontSize: 16,
    opacity: 0.6,
  },
  imagePreviewContainer: {
    height: 280,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    position: 'relative',
  },
  imagePreview: {
    width: '100%',
    height: '100%',
  },
  removeImageButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 16,
    padding: 4,
  },
  cameraInlineContainer: {
    height: 280,
    borderRadius: 20,
    overflow: 'hidden',
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },
  cameraInline: {
    flex: 1,
  },
  cameraInlineOverlay: {
    flex: 1,
    justifyContent: 'space-between',
  },
  inlineTopControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
  },
  inlineControlButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  inlineBottomControls: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  inlineCaptureButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  inlineCaptureButtonInner: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#fff',
  },
  buttonContainer: {
    gap: 12,
  },
  actionButton: {
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 5,
  },
  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 18,
    gap: 12,
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
});
