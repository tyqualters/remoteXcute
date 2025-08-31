const pairs = [];
const usedKeys = new Set();

for (let x = 32; x < 127; x++) {
    let randKey;

    do {
        const char1 = String.fromCharCode(Math.floor(Math.random() * (126 - 32 + 1)) + 32);
        const char2 = String.fromCharCode(Math.floor(Math.random() * (126 - 32 + 1)) + 32);
        randKey = char1 + char2;
    } while (randKey === ".." || usedKeys.has(randKey));

    usedKeys.add(randKey);
    pairs.push({
        randKey,
        char: String.fromCharCode(x)
    });
}

console.log('-- Client');
for (let p of pairs) {
    // Escape \ first, then ", then '
    let safeKey = p.randKey.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/'/g, "\\'");
    let safeVal = p.char.replace(/\\/g, '\\\\').replace(/"/g, '\\"').replace(/'/g, "\\'");
    console.log(`chars.insert("${safeKey}", '${safeVal}');`);
}

console.log('-- Server');
for (let p of pairs) {
    // Escape \ first, then '
    let safeKey = p.randKey.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    let safeVal = p.char.replace(/\\/g, '\\\\').replace(/'/g, "\\'");
    console.log(`pairs.push({ '${safeKey}': '${safeVal}' });`);
}