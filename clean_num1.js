const fs = require('fs');
const path = require('path');

function walkDir(dir, callback) {
    fs.readdirSync(dir).forEach(f => {
        let dirPath = path.join(dir, f);
        let isDirectory = fs.statSync(dirPath).isDirectory();
        isDirectory ? walkDir(dirPath, callback) : callback(path.join(dir, f));
    });
}

const targetDir = path.join(__dirname, 'app');

walkDir(targetDir, (filePath) => {
    if (filePath.endsWith('.js')) {
        let content = fs.readFileSync(filePath, 'utf8');
        let original = content;
        
        // India's #1
        content = content.replace(/India's #1 ranked/g, "an officially ranked");
        content = content.replace(/India's #1 PW Campus Ambassador/gi, "an Official PW Campus Ambassador");
        content = content.replace(/India's #1 PW Ambassador/gi, "an Official PW Ambassador");
        content = content.replace(/India's #1 campus ambassador/gi, "an Official PW campus ambassador");
        content = content.replace(/India\\'s #1/gi, "an Official");
        content = content.replace(/India's #1/gi, "an Official");
        
        // Just #1
        content = content.replace(/#1 ranked/gi, "officially ranked");
        content = content.replace(/the #1 PW/gi, "an official PW");
        content = content.replace(/#1 PW Campus Ambassador/gi, "Official PW Campus Ambassador");
        content = content.replace(/#1 PW Ambassador/gi, "Official PW Ambassador");
        content = content.replace(/#1 /g, "Official ");
        
        // Emojis specifically in icon properties
        content = content.replace(/icon: "⚠️"/g, 'icon: ""');
        content = content.replace(/icon: "🎓"/g, 'icon: ""');
        content = content.replace(/icon: "📊"/g, 'icon: ""');
        content = content.replace(/icon: "📅"/g, 'icon: ""');
        content = content.replace(/icon: "⚡"/g, 'icon: ""');
        content = content.replace(/icon: "💳"/g, 'icon: ""');
        content = content.replace(/icon: "📱"/g, 'icon: ""');
        content = content.replace(/icon: "🔁"/g, 'icon: ""');
        content = content.replace(/icon: "🧬"/g, 'icon: ""');
        content = content.replace(/icon: "📆"/g, 'icon: ""');
        content = content.replace(/icon: "🔬"/g, 'icon: ""');
        content = content.replace(/icon: "💡"/g, 'icon: ""');
        content = content.replace(/icon: "🔐"/g, 'icon: ""');
        content = content.replace(/icon: "✅"/g, 'icon: ""');
        content = content.replace(/icon: "📋"/g, 'icon: ""');
        content = content.replace(/icon: "🗓️"/g, 'icon: ""');
        content = content.replace(/icon: "🏛️"/g, 'icon: ""');
        content = content.replace(/icon: "💼"/g, 'icon: ""');
        content = content.replace(/icon: "📝"/g, 'icon: ""');
        content = content.replace(/icon: "🎯"/g, 'icon: ""');
        content = content.replace(/icon: "🔍"/g, 'icon: ""');
        
        if (content !== original) {
            fs.writeFileSync(filePath, content, 'utf8');
            console.log("Updated: " + filePath);
        }
    }
});
