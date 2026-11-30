# Cost, access, store review and legal (read 2026-11-30)

Official docs and pricing pages; web search where a page would not load.

## Getting the content

| Platform | What is officially allowed | Source |
|---|---|---|
| YouTube captions API | `captions.download` "requires the user to have permission to edit the video": no captions of others' videos | https://developers.google.com/youtube/v3/docs/captions/download |
| YouTube terms | may not "access, reproduce, download…" content, or use "automated means (such as robots… scrapers)" | https://www.youtube.com/static?template=terms |
| YouTube via Gemini | "You can pass YouTube URLs directly to Gemini API"; public videos; preview, "available at no charge"; free tier 8 h of video/day | https://aistudio.google.com/docs/video-understanding |
| TikTok oEmbed | returns title, author_name, thumbnail_url; whether title is the full caption: unknown | https://developers.tiktok.com/docs/en/embed-videos |
| TikTok Display API | `video.list` = the signed-in user's own public videos; description capped at 150 chars | https://developers.tiktok.com/docs/en/tiktok-api-scopes |
| TikTok Research API | non-profit academics only; commercial users not eligible | https://developers.tiktok.com/docs/en/research-api-faq |
| Instagram / Facebook oEmbed | needs App Review + business verification; for "front-end views"; since 2025 no thumbnail or author; live call returned only embed HTML, no caption field, no video URL | https://developers.facebook.com/docs/features-reference/meta-oembed-read ; https://developers.facebook.com/blog/post/2025/04/08/oembed-updates/ |
| Instagram Graph API Business Discovery | other professional accounts' media incl. reel caption; no personal accounts; media_url withheld if downloads off or copyrighted audio | https://developers.facebook.com/documentation/instagram-platform/reference/instagram-media |
| Instagram terms | "You can't… access or collect information in unauthorized ways" | https://help.instagram.com/581066165581870 |

What apps do: none of the big apps publishes it. Open-source tools use yt-dlp + ffmpeg + Whisper (mealie discussion 5448; dev.to/johnrusu article). Pestle uses on-device AI for Reels (TechCrunch 2024-07-08).

## Running cost

Speech-to-text per minute: Groq whisper-large-v3-turbo $0.00067 (free plan) · OpenAI gpt-4o-mini-transcribe $0.003 · Deepgram Nova-3 $0.0043 ($200 credit, no card) · AssemblyAI $0.0035 ($50 credit, no card).

LLM per 1M tokens in/out: Gemini 2.5 Flash-Lite $0.10/$0.40 (free tier; data used to improve products) · Gemini 3.1 Flash-Lite $0.25/$1.50 · Claude Haiku 5.5 $0.10/$0.50 · Claude Sonnet 5 $2/$10 · gpt-5-nano $0.05/$0.40 · Groq gpt-oss-20b $0.075/$0.30.
Sources: aistudio.google.com/docs/pricing · platform.claude.com/docs/en/about-claude/pricing · developers.openai.com/api/docs/pricing · console.groq.com/docs

One 60-second reel (assume ~1,000 input tokens of caption + prompt, ~300 transcript, ~600 output):
- Caption text only: Flash-Lite $0.00034 · Haiku 5.5 $0.0004 · Sonnet 5 $0.008
- Audio + LLM: Groq turbo + Flash-Lite $0.0010 · audio straight to Flash-Lite $0.0009
- Video frames: Flash-Lite (6,000 tokens at 100/s) $0.0009 · Gemini 3.1 Flash-Lite $0.0025 · Haiku 5.5 with 60 frames + Groq $0.0046 · Sonnet 5 with 60 frames $0.078

## Fixed costs
- Apple Developer Program $99/year (developer.apple.com/programs/whats-included/)
- Google Play $25 once, paid by credit or debit card (support.google.com/googleplay/android-developer/answer/6112435)
- RevenueCat free to $2.5K monthly tracked revenue, then 1% (revenuecat.com/pricing)
- Supabase free: 500 MB DB, 1 GB storage, 50K MAU, 500K edge calls, pauses after 1 week idle
- Firebase Spark: no Cloud Functions

## App Store review
- 5.2.3: no "ability to save, convert, or download media from third-party sources (such as… YouTube…) without explicit authorization… Authorization must be provided upon request."
- 5.2.2: third-party content only if "specifically permitted… under the service's terms of use."
- Reported rejections of recipe-import apps: none found. Many such apps are live.
Source: https://developer.apple.com/app-store/review/guidelines/

## Legal
- US Circular 33: "A mere listing of ingredients or contents, or a simple set of directions, is uncopyrightable." Wording, photos and video stay protected. https://www.copyright.gov/circs/circ33.pdf
- EU: no ruling on ingredient lists found (Levola 2018: taste is not a work).
- India: no court ruling found; secondary sources only.

## Accuracy
No published benchmark for recipe extraction from short videos or on-screen ingredient detection. Related papers: arxiv 2503.02650, 2005.00706, 2609.07135 (not read in full).
