🌐 AIO Downloader - All-in-One Media Downloader

https://img.shields.io/badge/AIO-Downloader-blueviolet
https://img.shields.io/badge/Version-1.0.0-success
https://img.shields.io/badge/License-MIT-green
https://img.shields.io/badge/Platform-All-in-One-orange

A powerful and versatile media downloader that supports multiple platforms including TikTok, Instagram, YouTube, Twitter, Facebook, and many more. Download videos, images, and audio with ease!

🚀 Live Demo

🔗 Live API: https://kyzoymd-downloader.vercel.app

✨ Features

· 📱 Multi-Platform Support: TikTok, Instagram, YouTube, Twitter, Facebook, etc.
· ⚡ Fast & Efficient: Quick download processing
· 🔧 Easy Integration: Simple REST API endpoints
· 📦 Multiple Formats: Video, Audio, Images
· 🛡️ Secure: Built with security in mind
· 🌐 Cross-Platform: Works on any device

📋 API Documentation

Base URL

```
https://kyzoymd-downloader.vercel.app
```

GET Request

```http
GET /api/download?url={video_url}
```

Example:

```bash
curl -X GET "https://kyzoymd-downloader.vercel.app/api/download?url=https://tiktok.com/@user/video/123456789"
```

POST Request

```http
POST /api/download
Content-Type: application/json
```

Request Body:

```json
{
  "url": "https://tiktok.com/@user/video/123456789",
  "platform": "tiktok" // optional parameter
}
```

Example:

```bash
curl -X POST "https://kyzoymd-downloader.vercel.app/api/download" \
  -H "Content-Type: application/json" \
  -d '{"url": "https://tiktok.com/@user/video/123456789"}'
```

🔌 Plugin Integration

ESM Module

```javascript
import aioDownload from 'https://raw.githubusercontent.com/zionjs/aio-download/refs/heads/main/Aio%20Download%20PLUGIN(ESM).js'
```

CommonJS Module

```javascript
const aioDownload = require('https://raw.githubusercontent.com/zionjs/aio-download/refs/heads/main/Aio%20Download%20PLUGIN(CJS).js')
```

Usage Example

```javascript
// Using the plugin
const result = await aioDownload({
  url: 'https://tiktok.com/@user/video/123456789',
  platform: 'tiktok'
});

console.log(result);
```

📁 Raw Files

Plugin Modules

· ESM Plugin: Aio Download PLUGIN(ESM).js
· CJS Plugin: Aio Download PLUGIN(CJS).js

Additional Resources

· Case Handler: Aio Download CASE.js
· Scraper Module: Aio Download (SCRAPE).js

🛠️ Installation & Setup

For Developers

1. Clone or include the plugin:

```javascript
// Direct import from CDN
import aioDownload from 'https://raw.githubusercontent.com/zionjs/aio-download/main/Aio%20Download%20PLUGIN(ESM).js'
```

1. Basic implementation:

```javascript
async function downloadMedia(url) {
  try {
    const media = await aioDownload({ url });
    return {
      success: true,
      data: media
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
}
```

📊 Supported Platforms

Platform Status Features
TikTok ✅ Video, Audio, Watermark-free
Instagram ✅ Reels, Posts, Stories
YouTube ✅ Video, Shorts, Audio
Twitter/X ✅ Videos, GIFs
Facebook ✅ Videos, Reels
Pinterest ✅ Videos, Images
More... 🔄 Continuously adding

🔒 Response Format

Success Response

```json
{
  "success": true,
  "data": {
    "url": "direct_download_link",
    "title": "Video Title",
    "thumbnail": "thumbnail_url",
    "duration": "00:30",
    "size": "10.5 MB",
    "quality": "HD",
    "platform": "tiktok"
  }
}
```

Error Response

```json
{
  "success": false,
  "error": "Invalid URL or unsupported platform",
  "code": 400
}
```

🤝 Contributing

We welcome contributions! Here's how you can help:

1. Fork the repository
2. Create a feature branch (git checkout -b feature/AmazingFeature)
3. Commit your changes (git commit -m 'Add some AmazingFeature')
4. Push to the branch (git push origin feature/AmazingFeature)
5. Open a Pull Request

📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

⚠️ Disclaimer

This tool is for educational purposes only. Users are responsible for complying with the terms of service of each platform and copyright laws in their jurisdiction.

🆘 Support

For support, questions, or feature requests:

· Open an issue on GitHub
· Check the documentation above

📈 Stats

https://img.shields.io/github/stars/zionjs/aio-download?style=social
https://img.shields.io/github/forks/zionjs/aio-download?style=social
https://img.shields.io/github/issues/zionjs/aio-download

---

Made with ❤️ by the AIO Downloader Team

⭐ Star this project if you find it useful! ⭐