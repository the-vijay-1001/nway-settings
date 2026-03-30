export const getLocalStorageData = () => {
    try {
        const stored = localStorage.getItem("userdata");
        if (!stored) return null;

        const userData = JSON.parse(stored);
        if (!userData) return null;

        return userData;
    } catch (err) {
        console.error("❌ Error decrypting:", err);
        return null;
    }
};