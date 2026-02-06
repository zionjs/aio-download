case "aio": {
  if (!text) return reply(`Contoh:\n${cmd} https://vt.tiktok.com/xxxx`)

  try {
    reply("⏳ Downloading media...")

    const axios = require("axios")
    const api = `https://kyzoymd-downloader.vercel.app/api/download?url=${encodeURIComponent(text)}`
    const { data } = await axios.get(api)

    if (!data.success) return reply("❌ Gagal download!")
    if (!data.results || !data.results.length) return reply("❌ Media tidak ditemukan")

    for (let r of data.results) {
      let videoUrl = r.hd_url || r.download_url
      let audioUrl = r.music
      let thumb = r.thumbnail

      let caption = `📥 *AIO Downloader*\n\n`
      caption += `🌐 Platform: ${data.platform}\n`
      caption += `📌 Title: ${r.title || "-"}\n`
      caption += `⏱ Duration: ${r.duration || "-"} sec\n`
      caption += `🔗 Source: ${data.original_url}`

      if (videoUrl) {
        await sock.sendMessage(m.chat, {
          video: { url: videoUrl },
          mimetype: "video/mp4",
          caption
        }, { quoted: m })
      }

      if (audioUrl) {
        await sock.sendMessage(m.chat, {
          audio: { url: audioUrl },
          mimetype: "audio/mpeg",
          fileName: "aio.mp3"
        }, { quoted: m })
      }

      if (thumb) {
        await sock.sendMessage(m.chat, {
          image: { url: thumb },
          caption: "🖼 Thumbnail"
        }, { quoted: m })
      }
    }

  } catch (e) {
    console.error(e)
    reply("❌ Error AIO Downloader")
  }
}
break