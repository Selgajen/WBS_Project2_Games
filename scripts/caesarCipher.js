
 // scripts/caesarCipher.js — yours to write.
//
// The markers below name requirements from README.md, so the brief, your
// Issues, the agent and this file all use the same words. Nothing reads them.

// FR007 — Caesar Cipher.
// Read a phrase and a shift number from process.argv. Shift every letter by
// that amount, case-insensitively; a positive shift moves right through the
// alphabet, a negative one moves left. Print the encrypted phrase.
//
// node scripts/caesarCipher.js "hello world" 3
// # khoor zruog

// FR010 — Reject a missing or non-numeric shift.
// If the shift isn't given, or isn't a number, print a usage message instead
// of letting the program crash or silently treat it as zero.

// FR011 — Pass non-letter characters through unchanged.
// Spaces, punctuation and numbers in the input should appear in the output
// exactly as given, never shifted.

// Get the phrase and shift number from command-line arguments
const phrase = process.argv[2];
const shiftInput = process.argv[3];

// Check if phrase or shift is missing, or shift is not a number
if (!phrase || shiftInput === undefined || shiftInput.trim() === "" || isNaN(Number(shiftInput))) {
    console.log('Usage: node scripts/caesarCipher.js "phrase" shift');
    process.exit(1);
}

// Convert shift to a number and normalize it to 0–25
const shift = Number(shiftInput) % 26;

// Encrypt the phrase
let encrypted = "";

for (const char of phrase) {
    // Check whether the character is an uppercase letter
    if (char >= "A" && char <= "Z") {
        const code = char.charCodeAt(0);
        const shifted = ((code - 65 + shift + 26) % 26) + 65;
        encrypted += String.fromCharCode(shifted);
    }
    // Check whether the character is a lowercase letter
    else if (char >= "a" && char <= "z") {
        const code = char.charCodeAt(0);
        const shifted = ((code - 97 + shift + 26) % 26) + 97;
        encrypted += String.fromCharCode(shifted);
    }
    // Keep spaces, numbers and punctuation unchanged
    else {
        encrypted += char;
    }
}

// Print the encrypted phrase
console.log(encrypted);
