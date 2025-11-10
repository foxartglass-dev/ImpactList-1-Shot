
export const readJsonFile = (file: File): Promise<any> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                if (event.target?.result) {
                    const jsonObject = JSON.parse(event.target.result as string);
                    resolve(jsonObject);
                } else {
                    reject(new Error("File content is empty."));
                }
            } catch (error) {
                reject(new Error("Failed to parse JSON file."));
            }
        };
        reader.onerror = () => reject(new Error("Error reading file."));
        reader.readAsText(file);
    });
};
