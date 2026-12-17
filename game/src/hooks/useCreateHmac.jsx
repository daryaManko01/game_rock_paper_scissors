const useCreateHmac = () => {

    function generateSecretKey() {
        const bytes = new Uint8Array(32);
        crypto.getRandomValues(bytes);

        return Array.from(bytes)
            .map(byte => byte.toString(16).padStart(2, "0"))
            .join("");
    }

    async function createHmac(step, key) {
        const keyBytes = new Uint8Array(
            key.match(/.{2}/g).map(byte => parseInt(byte, 16))
        );

        const cryptoKey = await crypto.subtle.importKey(
            "raw",
            keyBytes,
            { name: "HMAC", hash: "SHA-256" },
            false,
            ["sign"]
        );

        const signature = await crypto.subtle.sign(
            "HMAC",
            cryptoKey,
            new TextEncoder().encode(step)
        );

        return Array.from(new Uint8Array(signature))
            .map(byte => byte.toString(16).padStart(2, "0"))
            .join("");
    }
    return {
        generateSecretKey,
        createHmac,
    }

}

export default useCreateHmac;