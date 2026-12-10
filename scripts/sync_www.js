const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const wwwDir = path.resolve(rootDir, 'www');

if (!fs.existsSync(wwwDir)) {
    fs.mkdirSync(wwwDir, { recursive: true });
}

// Arquivos e pastas permitidos na pasta www
const webFiles = [
    'index.html',
    'style.css',
    'script.js',
    'error_tracker.js',
    'manifest.json',
    'sw.js',
    'version.json'
];

function copyDirRecursive(srcDir, destDir) {
    if (!fs.existsSync(srcDir)) return;
    if (!fs.existsSync(destDir)) {
        fs.mkdirSync(destDir, { recursive: true });
    }
    for (const entry of fs.readdirSync(srcDir, { withFileTypes: true })) {
        const srcPath = path.join(srcDir, entry.name);
        const destPath = path.join(destDir, entry.name);
        if (entry.isDirectory()) {
            copyDirRecursive(srcPath, destPath);
        } else {
            fs.copyFileSync(srcPath, destPath);
        }
    }
}

console.log('🔄 Sincronizando arquivos web para a pasta www...');

webFiles.forEach(file => {
    const src = path.join(rootDir, file);
    const dest = path.join(wwwDir, file);
    if (fs.existsSync(src)) {
        fs.copyFileSync(src, dest);
        console.log(` ✅ Copiado: ${file}`);
    } else {
        console.warn(` ⚠️ Arquivo não encontrado: ${file}`);
    }
});

const vendorSrc = path.join(rootDir, 'vendor');
const vendorDest = path.join(wwwDir, 'vendor');
if (fs.existsSync(vendorSrc)) {
    copyDirRecursive(vendorSrc, vendorDest);
    console.log(' ✅ Copiado: vendor/');
}

console.log('✨ Pasta www sincronizada com sucesso!');
