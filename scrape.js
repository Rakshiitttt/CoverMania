const https = require('https');
const fs = require('fs');

https.get('https://www.brars.com/', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    fs.writeFileSync('brars_homepage.html', data);
    console.log('Homepage saved to brars_homepage.html');
    
    // Extact meta, title, stylesheets, scripts
    const headMatch = data.match(/<head>(.*?)<\/head>/is);
    if(headMatch) {
      console.log('--- HEAD ASSETS ---');
      const css = headMatch[1].match(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"/g);
      console.log(css);
    }
  });
});
