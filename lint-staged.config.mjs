export default {
  '*.{js,cjs,mjs,jsx,ts,cts,mts,tsx,vue}': ['eslint --fix', 'prettier --write'],
  '*.{css,scss,html,json,jsonc,md,yaml,yml,webmanifest}':
    'prettier --write --ignore-unknown'
}
