
export const fileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const result = reader.result as string;
        // The result is a data URL like "data:image/jpeg;base64,....". We only want the base64 part.
        resolve(result.split(',')[1]);
      };
      reader.onerror = (error) => reject(error);
    });
};
