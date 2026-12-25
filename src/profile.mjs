// SPDX-License-Identifier: GPL-3.0-only
// Copyright (c) 2026 NYY (MCNYY117)
import {readFileSync} from 'node:fs'

export function escapeXml(value) {
  if (typeof value !== 'string' || !value.trim() || /[\x00-\x1F]/.test(value)) {
    throw new TypeError('profile.json 的每项内容都应为非空单行文字')
  }
  return value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
    .replaceAll('"','&quot;').replaceAll("'","&apos;")
}

function cells(value, count, field) {
  if (!Array.isArray(value) || value.length !== count) {
    throw new TypeError('profile.json 的 ' + field + ' 应有 ' + count + ' 项')
  }
  return value
}

export function parseProfile(raw) {
  return {
    name: escapeXml(raw.name),
    role: escapeXml(raw.role),
    stack: cells(raw.stack, 2, 'stack').map(escapeXml),
    intro: cells(raw.intro, 3, 'intro').map((row, i) =>
      cells(row, 2, 'intro[' + i + ']').map(escapeXml)),
    description: escapeXml(raw.description)
  }
}

const raw = readFileSync(new URL('../profile.json', import.meta.url), 'utf8')
export const profile = parseProfile(JSON.parse(raw.replace(/^\uFEFF/, '')))
