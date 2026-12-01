#!/usr/bin/env node
/**
 * Fetches public profile, repositories, language breakdowns, and latest
 * releases (including .apk assets) from the GitHub REST API and writes
 * them to data/repos.json.
 *
 * Zero external dependencies — requires Node.js 18+.
 *
 * Usage:
 *   node scripts/fetch-github.mjs
 *   GITHUB_USERNAME=yairstein2002-afk GITHUB_TOKEN=ghp_... node scripts/fetch-github.mjs
 */

import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.resolve(__dirname, '..');
const OUTPUT_PATH = path.join(ROOT_DIR, 'data', 'repos.json');
const CONFIG_PATH = path.join(ROOT_DIR, 'config.js');

const API_BASE = 'https://api.github.com';

async function resolveUsername() {
  if (process.env.GITHUB_USERNAME) {
    return process.env.GITHUB_USERNAME.trim();
  }
  try {
    const configText = await readFile(CONFIG_PATH, 'utf8');
    const match = configText.match(/githubUsername\s*:\s*['"]([^'"]+)['"]/);
    if (match?.[1]) return match[1].trim();
  } catch {
    // config.js may not exist yet
  }
  return 'yairstein2002-afk';
}

function getHeaders() {
  const headers = {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'portfolio-github-sync',
    'X-GitHub-Api-Version': '2022-11-28',
  };
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }
  return headers;
}

async function fetchJson(endpoint, { allow404 = false } = {}) {
  const url = endpoint.startsWith('http') ? endpoint : `${API_BASE}${endpoint}`;
  const res = await fetch(url, { headers: getHeaders() });

  if (allow404 && res.status === 404) {
    return null;
  }

  if (!res.ok) {
    const body = await res.text().catch(() => '');
    throw new Error(`GitHub API ${res.status} on ${endpoint}: ${body.slice(0, 200)}`);
  }

  return res.json();
}

function formatLanguageBreakdown(rawLanguages) {
  if (!rawLanguages || typeof rawLanguages !== 'object') return [];
  const entries = Object.entries(rawLanguages).filter(([, bytes]) => bytes > 0);
  const totalBytes = entries.reduce((sum, [, bytes]) => sum + bytes, 0);
  if (totalBytes === 0) return [];

  return entries
    .sort((a, b) => b[1] - a[1])
    .map(([name, bytes]) => ({
      name,
      bytes,
      percent: Number(((bytes / totalBytes) * 100).toFixed(1)),
    }));
}

function extractReleaseInfo(release) {
  if (!release) return null;
  const assets = Array.isArray(release.assets) ? release.assets : [];
  const apkAsset = assets.find((asset) =>
    typeof asset.name === 'string' && asset.name.toLowerCase().endsWith('.apk')
  );

  return {
    tag: release.tag_name || '',
    name: release.name || release.tag_name || '',
    publishedAt: release.published_at || null,
    url: release.html_url || null,
    apk: apkAsset
      ? {
          name: apkAsset.name,
          url: apkAsset.browser_download_url,
          size: apkAsset.size,
          downloads: apkAsset.download_count || 0,
        }
      : null,
  };
}

function inferPlatform(repo, languages, release) {
  const topics = (repo.topics || []).map((t) => t.toLowerCase());
  const text = `${repo.name} ${repo.description || ''}`.toLowerCase();
  const langNames = languages.map((l) => l.name.toLowerCase());

  if (
    release?.apk ||
    topics.some((t) => ['android', 'android-app', 'android-studio', 'kotlin-android', 'mobile'].includes(t)) ||
    langNames.includes('kotlin') ||
    (langNames.includes('java') && /android|apk|mobile|phone|recipe/.test(text))
  ) {
    return 'android';
  }
  if (
    repo.homepage ||
    topics.some((t) => ['web', 'website', 'frontend', 'react', 'nextjs', 'html', 'webapp'].includes(t)) ||
    langNames.some((l) => ['html', 'css', 'javascript', 'typescript', 'vue', 'svelte'].includes(l))
  ) {
    return 'web';
  }
  return 'tool';
}

async function fetchAllRepos(username) {
  const repos = [];
  let page = 1;
  while (true) {
    const batch = await fetchJson(
      `/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated&type=owner&page=${page}`
    );
    if (!Array.isArray(batch) || batch.length === 0) break;
    repos.push(...batch);
    if (batch.length < 100) break;
    page += 1;
  }
  return repos;
}

async function run() {
  const username = await resolveUsername();
  console.log(`Fetching GitHub data for "${username}"...`);

  const [profileRaw, reposRaw] = await Promise.all([
    fetchJson(`/users/${encodeURIComponent(username)}`),
    fetchAllRepos(username),
  ]);

  const profile = {
    login: profileRaw.login,
    name: profileRaw.name || profileRaw.login,
    avatarUrl: profileRaw.avatar_url,
    bio: profileRaw.bio || '',
    location: profileRaw.location || '',
    blog: profileRaw.blog || '',
    htmlUrl: profileRaw.html_url,
    publicRepos: profileRaw.public_repos || 0,
    followers: profileRaw.followers || 0,
    following: profileRaw.following || 0,
    createdAt: profileRaw.created_at,
  };

  // Enrich non-fork, non-archived, non-empty repositories with languages + latest release
  const enrichedRepos = [];
  for (const repo of reposRaw) {
    const shouldEnrich = !repo.fork && !repo.archived && (repo.size ?? 0) > 0;

    let languages = [];
    let release = null;

    if (shouldEnrich) {
      try {
        const [rawLangs, rawRelease] = await Promise.all([
          fetchJson(`/repos/${encodeURIComponent(username)}/${encodeURIComponent(repo.name)}/languages`, {
            allow404: true,
          }),
          fetchJson(`/repos/${encodeURIComponent(username)}/${encodeURIComponent(repo.name)}/releases/latest`, {
            allow404: true,
          }),
        ]);
        languages = formatLanguageBreakdown(rawLangs);
        release = extractReleaseInfo(rawRelease);
      } catch (err) {
        console.warn(`Warning: failed to enrich ${repo.name}: ${err.message}`);
        if (repo.language) {
          languages = [{ name: repo.language, bytes: 1, percent: 100 }];
        }
      }
    }

    const homepage = typeof repo.homepage === 'string' ? repo.homepage.trim() : '';
    const normalizedHomepage =
      homepage && !/^https?:\/\//i.test(homepage) ? `https://${homepage}` : homepage;

    enrichedRepos.push({
      id: repo.id,
      name: repo.name,
      fullName: repo.full_name,
      description: repo.description || '',
      htmlUrl: repo.html_url,
      homepage: normalizedHomepage || null,
      language: repo.language || languages[0]?.name || null,
      languages,
      topics: Array.isArray(repo.topics) ? repo.topics : [],
      stars: repo.stargazers_count || 0,
      forks: repo.forks_count || 0,
      size: repo.size || 0,
      fork: Boolean(repo.fork),
      archived: Boolean(repo.archived),
      defaultBranch: repo.default_branch || 'main',
      license: repo.license?.spdx_id && repo.license.spdx_id !== 'NOASSERTION' ? repo.license.spdx_id : null,
      createdAt: repo.created_at,
      updatedAt: repo.updated_at,
      pushedAt: repo.pushed_at,
      ogImageUrl: `https://opengraph.githubassets.com/1/${repo.full_name}`,
      release,
      platform: inferPlatform(repo, languages, release),
    });
  }

  const output = {
    generatedAt: new Date().toISOString(),
    username,
    profile,
    repos: enrichedRepos,
  };

  await mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await writeFile(OUTPUT_PATH, `${JSON.stringify(output, null, 2)}\n`, 'utf8');

  const activeCount = enrichedRepos.filter((r) => !r.fork && !r.archived && r.size > 0).length;
  console.log(
    `Saved ${enrichedRepos.length} repos (${activeCount} active) to ${path.relative(ROOT_DIR, OUTPUT_PATH)}`
  );
}

run().catch((err) => {
  console.error('Failed to sync GitHub data:', err.message);
  process.exit(1);
});
