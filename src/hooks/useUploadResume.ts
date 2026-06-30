import * as DocumentPicker from "expo-document-picker";

export const useUploadResume = () => {
  const pickResume = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "application/pdf",
        copyToCacheDirectory: true,
      });

      if (result.canceled) {
        return null;
      }

      const file = result.assets[0];

      const fileSizeMB = (file.size || 0) / 1024 / 1024;

      if (fileSizeMB > 5) {
        throw new Error("Resume must be less than 5MB");
      }

      return file;
    } catch (error) {
      console.error(error);
      return null;
    }
  };

  return {
    pickResume,
  };
};