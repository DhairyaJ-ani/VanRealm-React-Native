// @ts-ignore
import * as FileSystem from "expo-file-system";

export const saveImageLocally = async (uri: string): Promise<string> => {
  const filename = `plant_${Date.now()}.jpg`;

  const dir = (FileSystem as any).documentDirectory;

  const newPath = dir + filename;

  await FileSystem.copyAsync({
    from: uri,
    to: newPath,
  });

  return newPath;
};
