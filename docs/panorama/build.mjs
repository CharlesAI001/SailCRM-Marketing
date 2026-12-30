import {readFileSync,writeFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import ts from 'typescript'
import vm from 'node:vm'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const source=readFileSync('../../src/components/marketing/CapabilityPanoramaMatrix.astro','utf8')
const data=source.slice(source.indexOf('const domains:'),source.indexOf('\n---',4))
const domains=vm.runInNewContext(ts.transpile(data+'\ndomains;', {target:ts.ScriptTarget.ES2022}),Object.create(null),{timeout:500})
if(domains.length!==6)throw Error('检查功能分组')
let html=readFileSync('preview.tpl','utf8').replace('__DATA__',JSON.stringify(domains))
html=html.replace(/ASSET:([\w./-]+)/g,(_,file)=>'data:image/'+(file.endsWith('.png')?'png':'jpeg')+';base64,'+readFileSync('../../public/images/'+file).toString('base64'))
writeFileSync('index.html',html)
