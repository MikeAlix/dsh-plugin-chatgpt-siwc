import test from 'node:test'
import assert from 'node:assert/strict'
import { getLocale, resolveLocale, setPreference, subscribeLanguage, tr } from '../src/i18n.js'
import { quotaDuration } from '../src/client/quota-indicator.js'
import { localizeError } from '../src/client/errors.js'

test('locale detection handles region, script and unsupported languages', () => {
  assert.equal(resolveLocale('ru-RU'), 'ru')
  assert.equal(resolveLocale('RU_kz'), 'ru')
  assert.equal(resolveLocale('zh-Hant-TW'), 'zh')
  assert.equal(resolveLocale('en-US'), 'en')
  assert.equal(resolveLocale('fr'), 'en')
})

test('changing the preference updates quota labels and existing errors without reloading', () => {
  const changes: string[] = []
  const unsubscribe = subscribeLanguage(() => changes.push(getLocale()))
  try {
    setPreference('ru')
    assert.equal(tr('一', 'One', 'Один'), 'Один')
    assert.equal(quotaDuration(300), '5 ч')
    assert.equal(localizeError('登录操作已取消。'), 'Вход отменён.')
    assert.equal(localizeError('ChatGPT 请求失败（bad_request，字段 model）。'), 'Ошибка запроса ChatGPT (bad_request, поле model).')
    setPreference('en')
    assert.equal(quotaDuration(300), '5 h')
    assert.equal(localizeError('登录操作已取消。'), 'Sign-in cancelled.')
    assert.equal(localizeError('toString'), 'toString')
    assert.equal(localizeError('unknown: 示例'), 'unknown: 示例')
    setPreference('zh')
    assert.equal(quotaDuration(300), '5 小时')
    assert.equal(localizeError('登录操作已取消。'), '登录操作已取消。')
  } finally {
    unsubscribe()
    setPreference('auto')
  }
  assert.deepEqual(changes, ['ru', 'en', 'zh'])
})

test('browser preference survives reload and overrides the page language', async () => {
  const values = new Map<string, string>()
  const localStorage = {getItem: (key: string) => values.get(key), setItem: (key: string, value: string) => values.set(key, value)}
  Object.assign(globalThis, {window: {localStorage}, document: {documentElement: {lang: 'ru-RU'}}})
  try {
    assert.equal(getLocale(), 'ru')
    setPreference('en')
    const url = new URL('../src/i18n.ts?reload', import.meta.url)
    const fresh = await import(url.href)
    assert.equal(fresh.getLocale(), 'en')
    fresh.setPreference('auto')
    assert.equal(fresh.getLocale(), 'ru')
  } finally {
    Reflect.deleteProperty(globalThis, 'window')
    Reflect.deleteProperty(globalThis, 'document')
    setPreference('auto')
  }
})
