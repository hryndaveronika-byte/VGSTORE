import { spawn } from 'node:child_process'
import process from 'node:process'

const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm'
const api = spawn(process.execPath, ['server/index.js'], { stdio: 'inherit' })
const site = spawn(npm, ['run', 'dev:frontend'], {
  stdio: 'inherit',
  shell: process.platform === 'win32',
})
let stopping = false

function stop(code = 0) {
  if (stopping) return
  stopping = true
  if (api.exitCode === null) api.kill()
  if (site.exitCode === null) site.kill()
  process.exitCode = code
}

process.on('SIGINT', () => stop())
process.on('SIGTERM', () => stop())
api.on('exit', (code) => {
  if (!stopping) {
    console.error('API-сервер зупинився. Перевірте порт 3001.')
    stop(code || 1)
  }
})
site.on('exit', (code) => {
  if (!stopping) stop(code || 0)
})
