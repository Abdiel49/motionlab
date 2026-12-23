# Motion Lab

Motion Lab is an interactive Spanish-language guide to creating motion graphics with Claude Code, Codex, or Gemini CLI. It includes setup instructions by operating system, a workflow from brief to render, a 15-second demo, and guidance on choosing music and sound effects.

## Run locally

Use Python 3 to start the local server from the repository root.

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Open [the guide](http://127.0.0.1:8000/) or [the standalone demo](http://127.0.0.1:8000/demo/). The site uses HTML, CSS, and JavaScript and serves directly from `dist/` without a build step.

## Demo and video production

- The demo plays [final.mp4](dist/demo/video-motion-lab/out/final.mp4) in 16:9. The MP4 is 15 seconds long and has no audio track. The player generates audio with the Web Audio API by default and lets you choose sound effects or use your own tracks.
- To try your own music or sound effects, place the files in [`dist/assets/audio/`](dist/assets/audio/README.md), set their paths in [`dist/demo/config.js`](dist/demo/config.js), and record the creator, source, and license in [`credits.json`](dist/assets/audio/credits.json).
- To create a new video, start with the [production guide](dist/demo/GUIA-INICIO-VIDEO.md). The workflow uses Node.js 22+, Python 3, FFmpeg, ffprobe, and HyperFrames to turn a storyboard into an HTML/GSAP composition and export it as an MP4. See the sample [storyboard](dist/demo/video-motion-lab/storyboard.md) and [composition](dist/demo/video-motion-lab/proj/index.html).

This repository includes the video skill in `dist/demo/.agents/skills/claude-video-2/`. For upstream documentation, see the [Claude Video 2.0 repository](https://github.com/ItsssssJack/claude-video-2/). You can open the web guide and demo directly from the tracked files.

## Hosting

### GitHub Pages

Under **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source. Then push the deployment workflow at `.github/workflows/pages.yml` to `main`, or run it from **Actions → Motion Lab · GitHub Pages** if the workflow is already on that branch.

The workflow checks the guide, demo, and MP4 files on pull requests. When `main` is updated, it checks the files again and publishes `dist/`. The site is titled **Motion Lab**, and the `motionlab` repository name determines the `/motionlab/` URL path.

For any static hosting provider, use `dist/` as the public root. The former OpenAI hosting configuration in `.openai/hosting.json` associated the site with a project through `project_id` and pointed to `dist/` through `static.directory`.
