#!/usr/bin/env node
/**
 * Takes the link preview and the home-screen icon from the running site. Run
 * it after changing the drawing or the logo:
 *   pnpm build && pnpm start   then, in another terminal,   pnpm pictures
 */
import { readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright-core';

const at = process.env.SITE ?? 'http://localhost:3000';
const browser = await chromium.launch({ channel: 'chrome' });
const open = async (w, h) => (await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce', bypassCSP: true })).newPage();

const preview = await open(1200, 630);
await preview.goto(at);
await preview.addStyleTag({ content: ':root{--bar:0px}.head nav,.act .actions,.act p,.play{display:none!important}.head{position:absolute!important;top:28px;left:0;right:0;background:none!important}.sheet{height:630px}.act-first{min-height:630px!important;justify-content:end;padding-bottom:52px}h1{font-size:76px!important}' });
await preview.waitForTimeout(900);
await writeFile('public/og.png', await preview.screenshot());

const icon = await open(180, 180);
await icon.setContent(`<style>body{margin:0}svg{display:block;width:180px;height:180px}</style>${await readFile('src/app/icon.svg', 'utf8')}`);
await writeFile('src/app/apple-icon.png', await icon.screenshot());
await browser.close();
