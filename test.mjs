import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'

const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8')
const script = html.split('<script>')[1].split('</script>')[0]
new vm.Script(script)
const analyze = vm.runInNewContext(script.split('const fields =')[0] + '\nanalyze', { TextEncoder })
const cases = [
  [
    [
      "src/cart/\n!src/cart/generated/\ntests/cart.ts\ndocs/",
      "src/cart/tax.ts\nsrc/cart/generated/types.ts\npackage.json\ntests/cart.ts"
    ],
    "OK  src/cart/tax.ts\nEXCLUDED  src/cart/generated/types.ts\nOUTSIDE  package.json\nOK  tests/cart.ts\nUNUSED  docs/"
  ],
  [
    [
      "a/",
      "ab/x"
    ],
    "OUTSIDE"
  ],
  [
    [
      "a/\n!a/x\na/x",
      "a/x"
    ],
    "OK"
  ],
  [
    [
      "a/",
      "a/../x"
    ],
    "throws:Invalid"
  ]
]
for (const [inputs, expected] of cases) {
  test(expected.slice(0, 55), () => {
    if (expected.startsWith('throws:')) {
      assert.throws(() => analyze(...inputs), new RegExp(expected.slice(7)))
    } else {
      assert.ok(analyze(...inputs).includes(expected))
    }
  })
}
