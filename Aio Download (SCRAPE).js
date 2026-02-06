/**
 * AIO Downloader Scraper
 * API: https://kyzoymd-downloader.vercel.app
 * Creator: Kyzo Dev
 */

const axios = require("axios")

async function aio(url, platform = null) {
  if (!url) throw new Error("URL required")

  try {
    let endpoint = "https://kyzoymd-downloader.vercel.app/api/download"

    let res
    if (platform) {

      res = await axios.post(endpoint, { url, platform })
    } else {

      res = await axios.get(`${endpoint}?url=${encodeURIComponent(url)}`)
    }

    const data = res.data
    if (!data.success) throw new Error("Download failed")

    let result = data.results?.[0] || {}

    return {
      status: true,
      platform: data.platform,
      original_url: data.original_url,
      title: result.title || null,
      thumbnail: result.thumbnail || null,
      duration: result.duration || null,
      author: result.author || null,

      download: {
        video: result.hd_url || result.download_url || null,
        audio: result.music || null,
        image: result.thumbnail || null,
        raw: result
      },

      raw: data
    }

  } catch (e) {
    return {
      status: false,
      error: e.message
    }
  }
}

module.exports = { aio }