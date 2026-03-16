import { CameraView, useCameraPermissions } from "expo-camera";
import { Text, View, StyleSheet, Button } from "react-native";
import { useEffect, useRef } from "react";
import { createPoseDetector } from "../../services/poseDetector";

export default function Index() {

  const [permission, requestPermission] = useCameraPermissions();
  const poseRef = useRef<any>(null);

  useEffect(() => {

    const initPose = async () => {

      poseRef.current = await createPoseDetector();

      poseRef.current.onResults((results: any) => {

        if (results.poseLandmarks) {
          console.log("Landmarks detectados:");
          console.log(results.poseLandmarks);
        }

      });

    };

    initPose();

  }, []);

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text>Necesitamos permiso para usar la cámara</Text>
        <Button title="Permitir cámara" onPress={requestPermission} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView
        style={styles.camera}
        facing="front"
      />

      <Text style={styles.text}>
        Cámara activa - Detector de postura
      </Text>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },

  camera: {
    flex: 1
  },

  text: {
    position: "absolute",
    bottom: 60,
    alignSelf: "center",
    color: "white",
    fontSize: 20
  }
});