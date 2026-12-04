
// scripts/pigLatin.js — yours to write.
//
// The markers below name requirements from README.md, so the brief, your
// Issues, the agent and this file all use the same words. Nothing reads them.

// FR006 — English to Pig Latin translator.
// Read a phrase from process.argv and translate it word by word:

//   - starts with a consonant then a vowel: move the first letter to the end, add "ay"
//   - starts with two consonants: move both to the end, add "ay"
//   - starts with a vowel: add "way" to the end
// Print the translated phrase.
//
// node scripts/pigLatin.js "Pig Latin is hard to speak"
// # Igpay Atinlay isway ardhay otay eakspay

const args = process.argv.slice(2);
const phrase = args.join(" ");

if (!phrase.trim()) {
    console.error('Usage: node scripts/pigLatin.js "your phrase"');
    process.exit(1);
}

const vowels = ["a", "e", "i", "o", "u"];

const words = phrase.split(/(\s+)/);

const translatedWords = words.map((word) => {
    if (!/[a-z]/i.test(word) || /\d/.test(word)) {
        return word;
    }

    const match = word.match(/^([^a-z]*)([a-z]+)([^a-z]*)$/i);

    if (!match) {
        return word;
    }

    const leading = match[1];
    const originalWord = match[2];
    const trailing = match[3];

    // Keep internal punctuation unchanged
    if (/[^a-z]/i.test(originalWord)) {
        return word;
    }

    const lowerWord = originalWord.toLowerCase();
    let translated;

    if (vowels.includes(lowerWord[0])) {
        translated = lowerWord + "way";
    } else if (
        lowerWord.length > 1 &&
        !vowels.includes(lowerWord[0]) &&
        !vowels.includes(lowerWord[1])
    ) {
        translated = lowerWord.slice(2) + lowerWord.slice(0, 2) + "ay";
    } else {
        translated = lowerWord.slice(1) + lowerWord[0] + "ay";
    }

    if (originalWord === originalWord.toUpperCase() && originalWord.length > 1) {
        translated = translated.toUpperCase();
    } else if (originalWord[0] === originalWord[0].toUpperCase()) {
        translated = translated[0].toUpperCase() + translated.slice(1);
    }

    return leading + translated + trailing;
});

const result = translatedWords.join("");
console.log(result);

// FR009 — Reject a missing phrase.
// If no phrase is given, print a usage message instead of letting the program
// crash.

// FR012 — Pass non-letter characters through unchanged.
// Punctuation and numbers in the input should appear in the output exactly as
// given, not translated or dropped.
