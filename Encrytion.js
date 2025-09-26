function xorEncrypt(inputString, key) {
    let encryptedHex = '';

    for (let i = 0; i < inputString.length; i++) {
        const plainChar = inputString.charCodeAt(i);
        const keyChar = key.charCodeAt(i % key.length); 

        const xorResult = plainChar ^ keyChar; // Perform XOR operation

        // Convert the XOR result to a two-digit hexadecimal string
        // Pad with '0' if it's a single digit (e.g., 5 -> "05")
        let hex = xorResult.toString(16);
        if (hex.length < 2) {
            hex = '0' + hex;
        }
        encryptedHex += hex;
    }

    return encryptedHex;
}