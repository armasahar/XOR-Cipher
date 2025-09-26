function xorDecrypt(hexInput, key) {
    let decryptedString = '';

    // Step 1: Convert hexInput string into an array
    const bytes = [];
    // Iterate through the hex string two characters at a time
    for (let i = 0; i < hexInput.length; i += 2) {
        // Take a two-character hex substring (e.g., "AB")
        const hexByte = hexInput.slice(i, i + 2);
        // Convert hex substring to an integer (e.g., "AB" -> 171)
        bytes.push(parseInt(hexByte, 16));
    }

    // Step 2: XOR each byte with the key and convert back to character
    for (let i = 0; i < bytes.length; i++) {
        const byteValue = bytes[i];
        const keyChar = key.charCodeAt(i % key.length);

        const xorResult = byteValue ^ keyChar; // Perform XOR operation

        // Convert the XOR result back to a character
        decryptedString += String.fromCharCode(xorResult);
    }

    return decryptedString;
}